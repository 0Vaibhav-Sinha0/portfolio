import type { Metadata } from 'next';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Tooltip } from '@/components/common/Tooltip';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Resume | ${SITE_CONFIG.name}`,
  description: `${SITE_CONFIG.name} — education, projects, and core competencies.`,
};

export default function ResumePage() {
  return (
    <>
      <Section title="Resume" centered headingLevel={1}>
        <div className="max-w-3xl mx-auto mb-2xl flex flex-col items-center gap-sm">
          <Tooltip content="PDF download will be available once the resume is finalized">
            <Button variant="primary" size="lg" disabled aria-disabled="true">
              Download PDF
            </Button>
          </Tooltip>
          <Text variant="tertiary" size="xs">
            Coming soon — everything below is up to date
          </Text>
        </div>

        {/* Contact */}
        <Card className="p-lg mb-2xl">
          <div className="text-center space-y-sm">
            <Heading level={2}>{SITE_CONFIG.name}</Heading>
            <Text variant="secondary">{SITE_CONFIG.title}</Text>
            <div className="flex justify-center gap-lg flex-wrap">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-accent hover:text-accent-light transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-light transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </Card>

        {/* Education */}
        <Card className="p-lg mb-2xl">
          <Heading level={3} className="mb-lg">
            Education
          </Heading>
          <div className="space-y-md">
            <div>
              <div className="flex justify-between items-start mb-sm">
                <Heading level={4} className="text-lg">
                  B.Tech Computer Science (Data Science)
                </Heading>
                <Text variant="tertiary" size="sm">
                  2025–2029
                </Text>
              </div>
              <Text variant="secondary">
                Guru Gobind Singh Educational Society&apos;s Technical Campus
              </Text>
            </div>
          </div>
        </Card>

        {/* Experience */}
        <Card className="p-lg mb-2xl">
          <Heading level={3} className="mb-lg">
            Projects & Experience
          </Heading>
          <div className="space-y-lg">
            {[
              {
                title: 'Enterprise Agentic RAG',
                role: 'AI Engineer',
                period: '2026',
                desc: 'LangGraph RAG system with guardrails, semantic caching, and persistent memory, deployed as 4 microservices on GCP Cloud Run via Terraform',
              },
              {
                title: 'Clinexus: Multi-Agent Clinical Trial Intelligence',
                role: 'AI Engineer',
                period: '2026',
                desc: '6 parallel agents detecting research-integrity signals (missing results, outcome switching) across ClinicalTrials.gov and PubMed data',
              },
              {
                title: 'Network Security ML Pipeline',
                role: 'ML Engineer',
                period: '2026',
                desc: 'Modular batch ML pipeline for network intrusion detection: ingestion through deployment, with MLflow tracking and AWS deployment',
              },
            ].map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-start mb-sm">
                  <Heading level={4} className="text-lg">
                    {exp.title}
                  </Heading>
                  <Text variant="tertiary" size="sm">
                    {exp.period}
                  </Text>
                </div>
                <Text variant="secondary" size="sm" className="mb-md">
                  {exp.role}
                </Text>
                <Text variant="secondary">{exp.desc}</Text>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Summary */}
        <Card className="p-lg">
          <Heading level={3} className="mb-lg">
            Core Competencies
          </Heading>
          <div className="space-y-lg">
            {[
              {
                title: 'AI & Orchestration',
                skills:
                  'LangGraph, LangChain, LangMem, Multi-Agent Systems, RAGAS, DeepEval',
              },
              {
                title: 'LLMs, Embeddings & Retrieval',
                skills:
                  'GPT-4o, Groq (Llama 3.3 70B), Vertex AI Embeddings, Qdrant, pgvector, FlashRank',
              },
              {
                title: 'Cloud & Infrastructure',
                skills:
                  'Google Cloud Platform, Cloud Run, Cloud SQL, AWS (S3, ECR, EC2), Terraform, Docker',
              },
              {
                title: 'Backend & Data',
                skills:
                  'FastAPI, PostgreSQL, MongoDB, Redis, Pydantic',
              },
              {
                title: 'MLOps & Observability',
                skills:
                  'MLflow, DagsHub, GitHub Actions, Pydantic Logfire, LangSmith',
              },
              {
                title: 'Programming',
                skills: 'Python, SQL',
              },
            ].map((category, i) => (
              <div key={i}>
                <Heading level={4} className="text-lg mb-md">
                  {category.title}
                </Heading>
                <div className="flex flex-wrap gap-sm">
                  {category.skills.split(', ').map((skill) => (
                    <Badge key={skill} variant="accent" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </>
  );
}
