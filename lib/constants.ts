/* Site Configuration & Constants */

export const SITE_CONFIG = {
  name: 'Vaibhav Sinha',
  title: 'AI Engineer | MLOps | GenAI',
  description: 'Production-grade AI systems, infrastructure, and machine learning.',
  // Reads from NEXT_PUBLIC_SITE_URL when set (e.g. on Vercel, once a real
  // domain is attached) and falls back to the placeholder otherwise.
  // Previously hardcoded here even though next.config.js already
  // documented this env var as the override mechanism — metadataBase,
  // canonical links, and every Open Graph URL would have silently kept
  // emitting portfolio.example even after setting the env var on a real
  // deployment. Caught during a pre-deploy audit, not by inspection.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.example',
  email: 'vaibhav.analyzes@gmail.com',
  github: 'https://github.com/0Vaibhav-Sinha0',
  twitter: null, // Add if available
  linkedin: null, // Add if available
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Resume', href: '/resume' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/0Vaibhav-Sinha0',
    icon: 'github',
  },
];

export const TECH_STACK = {
  frontend: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
  ],
  deployment: ['Vercel'],
  other: ['Lucide React'],
};

export const SKILLS_CATEGORIES = [
  'Programming',
  'AI Orchestration',
  'LLMs & Embeddings',
  'RAG & Retrieval',
  'Guardrails & Gateways',
  'Classical ML',
  'Cloud & Infrastructure',
  'Databases',
  'Backend Frameworks',
  'DevOps & Observability',
  'Data Validation',
];

export const PROJECTS = [
  'production-rag',
  'security-pipeline',
  'clinical-trials',
];
