import type { Metadata } from 'next';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Card } from '@/components/common/Card';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `About | ${SITE_CONFIG.name}`,
  description:
    'AI Engineering student building production-grade systems: agentic RAG, multi-agent workflows, and ML pipelines.',
};

export default function AboutPage() {
  return (
    <>
      <Section title="About" centered headingLevel={1}>
        <div className="max-w-2xl mx-auto space-y-lg">
          <Card className="p-lg">
            <Heading level={2} className="mb-lg">
              Who I am
            </Heading>
            <div className="space-y-md text-text-secondary">
              <Text>
                I&apos;m a first-year B.Tech student in Computer Science (Data Science
                specialization) at Guru Gobind Singh Educational Society. While still
                in college, I&apos;m building production-grade AI systems on my own —
                the three projects on this site are the proof.
              </Text>
              <Text>
                My focus is on <strong>engineering</strong> rather than research. I
                believe in shipping real systems with proper infrastructure,
                observability, and deployment pipelines — not just notebooks.
              </Text>
            </div>
          </Card>

          <Card className="p-lg">
            <Heading level={2} className="mb-lg">
              What I Build
            </Heading>
            <ul className="space-y-md text-text-secondary list-disc list-inside">
              <li>RAG systems with agentic retrieval</li>
              <li>Multi-agent AI workflows using LangGraph</li>
              <li>ML pipelines with experiment tracking</li>
              <li>Cloud infrastructure with Terraform</li>
              <li>FastAPI backend services</li>
            </ul>
          </Card>

          <Card className="p-lg">
            <Heading level={2} className="mb-lg">
              What I&apos;m Looking For
            </Heading>
            <Text variant="secondary">
              I&apos;m actively seeking internships in AI Engineering, MLOps, or
              Generative AI roles at startups and tech companies. If you&apos;re building
              production AI systems and need someone who understands infrastructure,
              deployment, and system design—let&apos;s talk.
            </Text>
          </Card>
        </div>
      </Section>
    </>
  );
}
