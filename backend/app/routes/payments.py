import hashlib
import hmac
import logging
import os
from datetime import datetime, timedelta, timezone

import razorpay
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import SessionLocal, get_db
from app.models import User
from app.routes.auth import get_current_user

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/payments", tags=["payments"])

RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID", "")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET", "")
RAZORPAY_WEBHOOK_SECRET = os.getenv("RAZORPAY_WEBHOOK_SECRET", "")
RAZORPAY_AMOUNT = 49900  # amount in paise (e.g. INR 499.00)


class VerifyPaymentRequest(BaseModel):
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


@router.post("/create-razorpay-order")
async def create_razorpay_order(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not RAZORPAY_KEY_ID or not RAZORPAY_KEY_SECRET:
        raise HTTPException(status_code=503, detail="Payment gateway is not configured")

    try:
        client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

        data = {
            "amount": RAZORPAY_AMOUNT,
            "currency": "INR",
            "receipt": f"receipt_{current_user.id}",
            "notes": {
                "email": current_user.email,
                "user_id": str(current_user.id),
            },
        }

        order = client.order.create(data=data)
        return {
            "id": order["id"],
            "amount": order["amount"],
            "currency": order["currency"],
            "key_id": RAZORPAY_KEY_ID,
        }

    except Exception:
        logger.exception("Razorpay order creation failed")
        raise HTTPException(status_code=500, detail="Failed to create payment order")


@router.post("/verify-payment")
async def verify_payment(
    req: VerifyPaymentRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not RAZORPAY_KEY_SECRET:
        raise HTTPException(status_code=503, detail="Payment verification is not configured")

    try:
        msg = f"{req.razorpay_order_id}|{req.razorpay_payment_id}"
        generated_signature = hmac.new(
            RAZORPAY_KEY_SECRET.encode("utf-8"),
            msg.encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()

        if not hmac.compare_digest(generated_signature, req.razorpay_signature):
            raise HTTPException(status_code=400, detail="Invalid payment signature")

        # Upgrade user
        current_user.is_premium = True
        current_user.premium_expires_at = datetime.now(timezone.utc) + timedelta(days=183)  # 6 months
        current_user.razorpay_order_id = req.razorpay_order_id
        current_user.razorpay_payment_id = req.razorpay_payment_id
        db.commit()

        logger.info("User %s upgraded to Premium via Razorpay", current_user.id)
        return {"status": "success", "message": "Premium activated"}

    except HTTPException:
        raise
    except Exception:
        logger.exception("Razorpay payment verification error")
        raise HTTPException(status_code=500, detail="Payment verification failed")


def process_webhook_event(event: str, payload: dict):
    db = SessionLocal()
    try:
        if event == "order.paid":
            order_entity = payload.get("payload", {}).get("order", {}).get("entity", {})
            order_id = order_entity.get("id")

            notes = order_entity.get("notes", {})
            user_id_str = notes.get("user_id")

            if user_id_str:
                user = db.query(User).filter(User.id == int(user_id_str)).first()
                # Idempotency check: skip if this order was already applied
                if user and user.razorpay_order_id != order_id:
                    user.is_premium = True
                    user.premium_expires_at = datetime.now(timezone.utc) + timedelta(days=183)  # 6 months
                    user.razorpay_order_id = order_id
                    db.commit()
                    logger.info("User %s upgraded to Premium via Razorpay webhook", user.id)
    except Exception:
        logger.exception("Background webhook processing error")
    finally:
        db.close()


@router.post("/webhook")
async def razorpay_webhook(request: Request, background_tasks: BackgroundTasks):
    if not RAZORPAY_KEY_ID or not RAZORPAY_KEY_SECRET or not RAZORPAY_WEBHOOK_SECRET:
        raise HTTPException(status_code=503, detail="Payment webhook is not configured")

    try:
        body = await request.body()
        signature = request.headers.get("x-razorpay-signature")

        if not signature:
            raise HTTPException(status_code=400, detail="Missing signature")

        client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))

        try:
            client.utility.verify_webhook_signature(
                body.decode("utf-8"), signature, RAZORPAY_WEBHOOK_SECRET
            )
        except razorpay.errors.SignatureVerificationError:
            logger.warning("Razorpay webhook signature verification failed")
            raise HTTPException(status_code=400, detail="Invalid signature")

        payload = await request.json()
        event = payload.get("event")

        background_tasks.add_task(process_webhook_event, event, payload)

        return {"status": "ok"}
    except HTTPException:
        raise
    except Exception:
        logger.exception("Razorpay webhook endpoint error")
        raise HTTPException(status_code=500, detail="Webhook processing failed")
