import companies from '../data/companies.json';

export default function sitemap() {
  const baseUrl = 'https://trackrai.in';
  const now = new Date().toISOString();

  // Base public routes
  const routes = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/free-resume-grader', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/companies', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/resources/resume-guide', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/resources/cold-email-templates', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/premium', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/signin', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.4 },
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  // Company SEO routes
  const companyRoutes = companies.map((company) => ({
    url: `${baseUrl}/companies/${company.slug}-interview-process`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Compare SEO routes
  const compareRoutes = ['teal', 'huntr', 'simplify'].map((competitor) => ({
    url: `${baseUrl}/compare/${competitor}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // Role-specific cold email template routes
  const resourceRoutes = [
    'software-engineer',
    'product-manager',
    'data-scientist',
    'marketing-manager',
    'sales-sdr',
  ].map((role) => ({
    url: `${baseUrl}/resources/cold-email-templates/${role}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...routes, ...companyRoutes, ...compareRoutes, ...resourceRoutes];
}
