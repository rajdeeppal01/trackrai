import { notFound } from 'next/navigation';
import Link from 'next/link';
import companies from '../../../data/companies.json';
import { Clock, ShieldCheck, CheckCircle2, Layers, Sparkles, ArrowRight } from 'lucide-react';

// Next.js static generation
export async function generateStaticParams() {
  return companies.map((company) => ({
    slug: `${company.slug}-interview-process`,
  }));
}

// Next.js dynamic metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const baseSlug = slug.replace('-interview-process', '');
  const company = companies.find((c) => c.slug === baseSlug);

  if (!company) {
    return { title: 'Company Not Found' };
  }

  const canonicalPath = `/companies/${company.slug}-interview-process`;

  return {
    title: `${company.name} Interview Process & Hiring Timeline (2026) | TrackrAI`,
    description: `${company.name} interview process breakdown (${company.timeline}, ${company.rounds}). See every stage, prep tips, and track your ${company.name} application automatically with TrackrAI.`,
    keywords: [
      `${company.name} interview process`,
      `${company.name} interview timeline`,
      `${company.name} hiring timeline`,
      `${company.name} interview rounds`,
      `track ${company.name} job application`,
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${company.name} Interview Process & Hiring Timeline (2026) | TrackrAI`,
      description: `${company.description} Typical timeline: ${company.timeline} across ${company.rounds}.`,
      url: `https://trackrai.in${canonicalPath}`,
      type: 'article',
    },
  };
}

export default async function CompanySEOPage({ params }) {
  const { slug } = await params;
  const baseSlug = slug.replace('-interview-process', '');
  const company = companies.find((c) => c.slug === baseSlug);

  if (!company) {
    notFound();
  }

  const otherCompanies = companies.filter((c) => c.slug !== company.slug);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (company.faqs || []).map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/companies" className="hover:text-white transition-colors">Companies</Link>
          <span>/</span>
          <span className="text-gray-200">{company.name} Interview Process</span>
        </nav>

        {/* Header Section */}
        <div className="bg-gray-800 rounded-2xl p-8 md:p-12 border border-gray-700 shadow-2xl mb-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>

          <div className="w-20 h-20 bg-white rounded-2xl p-2.5 mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            <img
              src={company.logoUrl}
              alt={`${company.name} logo`}
              className="w-full h-full object-contain"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">{company.name}</span> Interview Process &amp; Timeline
          </h1>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">
            {company.description}
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/80 border border-gray-700 text-sm text-gray-200">
              <Clock size={16} className="text-blue-400" />
              <span>Typical Timeline: <strong>{company.timeline}</strong></span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900/80 border border-gray-700 text-sm text-gray-200">
              <Layers size={16} className="text-purple-400" />
              <span>Interview Rounds: <strong>{company.rounds}</strong></span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signin"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/30"
            >
              <span>Track Your {company.name} Application</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/free-resume-grader"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-gray-100 bg-gray-700/70 border border-gray-600 rounded-full hover:bg-gray-700 transition-colors"
            >
              <Sparkles size={16} className="text-indigo-400" />
              <span>Grade Resume for {company.name}</span>
            </Link>
          </div>
        </div>

        {/* Stage-by-Stage Timeline */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center text-white">
            <Clock className="mr-3 text-blue-400" /> {company.name} Interview Stages &amp; Timeline
          </h2>
          <div className="space-y-4">
            {(company.stages || []).map((stage, idx) => (
              <div
                key={stage.name}
                className="bg-gray-800/60 rounded-xl p-6 border border-gray-700 flex flex-col sm:flex-row sm:items-start gap-4"
              >
                <div className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-500/40 text-blue-300 font-bold flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-lg font-bold text-white">{stage.name}</h3>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-900 border border-gray-700 text-blue-300">
                      {stage.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{stage.details}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Preparation Tips */}
        <section className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 mb-12">
          <h2 className="text-2xl font-bold mb-5 flex items-center text-purple-400">
            <ShieldCheck className="mr-3" /> How to Stand Out in {company.name} Interviews
          </h2>
          <ul className="space-y-4">
            {(company.tips || []).map((tip, i) => (
              <li key={i} className="flex items-start">
                <CheckCircle2 className="text-green-400 mt-0.5 mr-3 flex-shrink-0" size={20} />
                <span className="text-gray-300 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ Section */}
        {company.faqs && company.faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">
              {company.name} Interview Process FAQs
            </h2>
            <div className="space-y-4">
              {company.faqs.map((faq, i) => (
                <div key={i} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-10 text-center border border-gray-700 mb-12">
          <h2 className="text-3xl font-bold mb-4">Track every {company.name} email &amp; round automatically</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Connect Gmail in one click—TrackrAI parses recruiter updates, moves your {company.name} card across your Kanban board, and drafts follow-ups for free.
          </p>
          <Link
            href="/signin"
            className="inline-block px-8 py-3.5 font-semibold text-gray-900 bg-white rounded-full hover:bg-gray-200 transition-colors"
          >
            Create Your Free TrackrAI Account
          </Link>
        </div>

        {/* Related Company Guides (Internal Linking) */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-gray-200">Explore Other Tech Interview Timelines</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {otherCompanies.map((other) => (
              <Link
                key={other.slug}
                href={`/companies/${other.slug}-interview-process`}
                className="bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-blue-500/60 rounded-xl p-3.5 text-sm font-medium text-gray-200 hover:text-white transition-colors flex items-center gap-2.5"
              >
                <img src={other.logoUrl} alt={`${other.name} logo`} className="w-5 h-5 rounded bg-white p-0.5 object-contain" />
                <span>{other.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
