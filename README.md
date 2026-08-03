# Portfolio — Vaibhav Sinha

Production-grade AI Engineer portfolio website built with **Next.js 14**, **React**, **TypeScript**, and **Tailwind CSS**.

## 🎯 Overview

This portfolio showcases:
- **Production-Grade Agentic RAG Platform** — Enterprise RAG on GCP
- **AI GitHub Code Reviewer** — Multi-agent code review system
- **Network Security ML Pipeline** — Anomaly detection with MLOps
- **Brain & Breast Cancer Detection** — Deep learning for medical imaging
- **Clinical Trial Intelligence** — Multi-agent clinical trial matching

## 🛠️ Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- lucide-react (icons)

**Deployment:**
- Vercel

**Development:**
- pnpm (package manager)
- ESLint + Prettier
- Jest + React Testing Library

## 📁 Project Structure

```
portfolio/
├── app/                 # Next.js App Router pages
├── components/          # React components
├── content/             # Static content (JSON, MDX)
├── lib/                 # Utilities and helpers
├── styles/              # Global styles and design tokens
├── public/              # Static assets
└── tests/               # Test files
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ or 20+
- pnpm 8+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Visit `http://localhost:3000` to view the portfolio.

## 📖 Development Roadmap

**Phase 1:** ✅ Project setup, design system, configuration  
**Phase 2:** 🔄 Typography system, component library  
**Phase 3-10:** Pages and content  
**Phase 11-20:** Polish, optimization, deployment  

## 🎨 Design Philosophy

- **Dark mode by default** — Professional, minimal aesthetic
- **No gimmicks** — Focus on content and engineering quality
- **Subtle animations** — Improve usability, not distraction
- **Semantic HTML** — Accessibility and SEO first
- **Responsive design** — Works on all devices

### Color Palette

| Purpose | Color |
|---------|-------|
| Background | #0a0a0a |
| Surface | #121212 |
| Text Primary | #e5e5e5 |
| Text Secondary | #a3a3a3 |
| Accent | #3b82f6 |

## 🌐 Deployment

Deployed on **Vercel** with automatic CI/CD:

```bash
git push origin main → Vercel builds → Live deployment
```

## 📝 Content Management

- **Projects:** `content/projects.json`
- **Skills:** `content/skills.json`
- **Blog posts:** `content/blog/*.mdx` (coming soon)

Add new projects by updating JSON — no code changes needed.

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage report
pnpm test:coverage
```

## 📊 Performance

- **Lighthouse Score:** > 90
- **Core Web Vitals:** Optimized
- **Bundle Size:** < 100KB (gzipped)
- **Image Optimization:** Next.js automatic WebP conversion

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML
- Keyboard navigation
- Screen reader support
- Focus management

## 📚 SEO

- Server-rendered pages
- Meta tags and Open Graph
- Sitemap generation
- Structured data (JSON-LD)
- Fast loading (Core Web Vitals)

## 🔐 Security

- CSP headers
- XSS protection
- Environment variables for secrets
- No external tracking

## 📧 Contact

- **Email:** vaibhav.analyzes@gmail.com
- **GitHub:** [0Vaibhav-Sinha0](https://github.com/0Vaibhav-Sinha0)

## 📄 License

MIT — Feel free to fork and adapt for your own portfolio.

---

**Built with ❤️ by Vaibhav Sinha**
