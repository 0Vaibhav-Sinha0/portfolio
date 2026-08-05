import type { Metadata } from 'next';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Blog | ${SITE_CONFIG.name}`,
  description: 'Writing on production RAG, LangGraph, and MLOps — coming soon.',
};

const plannedPosts = [
  {
    title: 'Building Production RAG Systems',
    description:
      'Deep dive into building enterprise-grade RAG with proper retrieval strategies, vector storage, and evaluation.',
    tags: ['RAG', 'LangGraph', 'Production'],
  },
  {
    title: 'Terraform for AI Infrastructure',
    description:
      'How to manage AI infrastructure as code using Terraform. Cloud SQL, Cloud Run, and monitoring setup.',
    tags: ['Terraform', 'Infrastructure', 'GCP'],
  },
  {
    title: 'LangGraph Workflow Design',
    description:
      'Designing robust multi-agent workflows with LangGraph. State management, error handling, and scalability.',
    tags: ['LangGraph', 'Multi-Agent', 'Architecture'],
  },
  {
    title: 'Production MLOps Patterns',
    description:
      'Lessons from shipping ML systems. Experiment tracking, model registry, deployment, and monitoring.',
    tags: ['MLOps', 'ML', 'Production'],
  },
  {
    title: 'GCP Deployment Lessons',
    description:
      'Real-world learnings from deploying AI systems on Google Cloud Platform.',
    tags: ['GCP', 'Cloud', 'Deployment'],
  },
];

export default function BlogPage() {
  return (
    <Section title="Blog" subtitle="Coming soon" headingLevel={1}>
      <div className="max-w-3xl mx-auto mb-3xl">
        <Card className="p-lg bg-bg-secondary border-accent/30">
          <Heading level={3} className="mb-md">
            Coming Soon
          </Heading>
          <Text variant="secondary" className="mb-lg">
            I&apos;m working on detailed articles about production AI systems,
            infrastructure, and lessons learned building these projects.
          </Text>
        </Card>
      </div>

      <div className="max-w-3xl mx-auto">
        <Heading level={3} className="mb-2xl">
          Planned Articles
        </Heading>
        <div className="space-y-lg">
          {plannedPosts.map((post, i) => (
            <Card key={i} className="p-lg hover:shadow-lg">
              <Heading level={4} className="mb-md text-xl">
                {post.title}
              </Heading>
              <Text variant="secondary" className="mb-lg">
                {post.description}
              </Text>
              <div className="flex flex-wrap gap-sm">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="accent" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
