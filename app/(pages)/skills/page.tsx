import type { Metadata } from 'next';
import { Section } from '@/components/common/Section';
import { Badge } from '@/components/common/Badge';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Card } from '@/components/common/Card';
import { SITE_CONFIG } from '@/lib/constants';
import skillsData from '@/content/skills.json';

export const metadata: Metadata = {
  title: `Skills | ${SITE_CONFIG.name}`,
  description:
    'LangGraph, RAG, GCP, AWS, and more — technical skills sourced directly from shipped projects, not a generic list.',
};

const skillsConfig = [
  { title: 'Programming', key: 'programming', description: 'Core languages' },
  {
    title: 'AI Orchestration',
    key: 'aiOrchestration',
    description: 'Agent frameworks and orchestration',
  },
  {
    title: 'LLMs & Embeddings',
    key: 'llmsAndEmbeddings',
    description: 'Models and embedding providers used',
  },
  {
    title: 'RAG & Retrieval',
    key: 'ragAndRetrieval',
    description: 'Vector search, reranking, and evaluation',
  },
  {
    title: 'Guardrails & Gateways',
    key: 'guardrailsAndGateways',
    description: 'Safety rails and LLM routing',
  },
  {
    title: 'Classical ML',
    key: 'classicalML',
    description: 'Traditional ML and experiment tracking',
  },
  {
    title: 'Cloud & Infrastructure',
    key: 'cloudAndInfra',
    description: 'Cloud platforms and IaC',
  },
  { title: 'Databases', key: 'databases', description: 'Data storage' },
  {
    title: 'Backend Frameworks',
    key: 'backendFrameworks',
    description: 'API and app frameworks',
  },
  {
    title: 'DevOps & Observability',
    key: 'devopsAndObservability',
    description: 'CI/CD, tracing, monitoring',
  },
  {
    title: 'Data Validation',
    key: 'dataValidation',
    description: 'Schema and type validation',
  },
];

export default function SkillsPage() {
  return (
    <Section
      title="Skills"
      subtitle="What I've actually used, sourced from my shipped projects"
      headingLevel={1}
    >
      <div className="max-w-content mx-auto mb-2xl">
        <Text variant="tertiary" size="sm">
          Every skill below appears in the dependencies or documentation of a
          project on this site — nothing here is aspirational.
        </Text>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg max-w-content mx-auto">
        {skillsConfig.map((category) => {
          const categorySkills =
            (skillsData as unknown as Record<string, string[]>)[category.key] || [];

          if (categorySkills.length === 0) return null;

          return (
            <Card key={category.key} className="p-lg">
              <Heading level={3} className="mb-md text-xl">
                {category.title}
              </Heading>
              <p className="text-sm text-text-tertiary mb-lg">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-sm">
                {categorySkills.map((skill: string) => (
                  <Badge key={skill} variant="accent" size="sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
