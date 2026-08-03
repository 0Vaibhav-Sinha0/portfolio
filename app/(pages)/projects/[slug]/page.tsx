'use client';

import React from 'react';
import { notFound } from 'next/navigation';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Badge } from '@/components/common/Badge';
import { Link } from '@/components/common/Link';
import { Card } from '@/components/common/Card';
import { Grid } from '@/components/common/Grid';
import projectsData from '@/content/projects.json';

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projectsData.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projectsData.filter((p) => p.slug !== params.slug);

  return (
    <>
      {/* Hero Section */}
      <Section className="bg-bg-secondary border-b border-border-default">
        <div className="max-w-content mx-auto">
          <div className="mb-lg">
            <Badge variant="accent">{project.category}</Badge>
          </div>
          <Heading level={1} className="mb-md">
            {project.title}
          </Heading>
          <Text variant="secondary" size="lg" className="max-w-2xl">
            {project.summary}
          </Text>
          <div className="mt-lg flex flex-wrap gap-lg">
            {project.githubUrl && (
              <Link href={project.githubUrl} external arrow>
                GitHub Repository
              </Link>
            )}
            {project.liveUrl && (
              <Link href={project.liveUrl} external arrow>
                Live Demo
              </Link>
            )}
            {project.documentationUrl && (
              <Link href={project.documentationUrl} external arrow>
                Documentation
              </Link>
            )}
          </div>
        </div>
      </Section>

      {/* Problem Statement */}
      <Section title="Problem Statement">
        <Card className="p-lg bg-bg-secondary">
          <Text variant="secondary" className="leading-relaxed">
            [Project problem statement, context, and why this project matters.
            This section explains what problem this system solves and the
            engineering challenges involved.]
          </Text>
        </Card>
      </Section>

      {/* Architecture */}
      <Section title="Architecture">
        <div className="space-y-lg">
          <Card className="p-lg bg-bg-secondary border-2 border-accent/20">
            <Heading level={3} className="mb-md">
              System Design
            </Heading>
            <Text variant="secondary" className="mb-lg">
              [Architecture diagram placeholder. In full implementation, this
              would be an SVG or optimized image showing the system architecture,
              data flow, and component interactions.]
            </Text>
          </Card>

          <Card className="p-lg">
            <Heading level={3} className="mb-md">
              Design Decisions
            </Heading>
            <div className="space-y-md text-text-secondary">
              <p>
                [Explanation of key architectural decisions: Why this approach
                was chosen over alternatives, trade-offs made, scalability
                considerations, and long-term maintainability.]
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Tech Stack */}
      <Section title="Technology Stack">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg max-w-content mx-auto">
          {project.techStack.map((tech) => (
            <Card key={tech} className="p-lg">
              <Heading level={4}>{tech}</Heading>
              <Text variant="secondary" size="sm">
                [Brief explanation of why this technology was chosen and how it
                fits into the system.]
              </Text>
            </Card>
          ))}
        </div>
      </Section>

      {/* Challenges */}
      <Section title="Engineering Challenges" className="bg-bg-secondary">
        <div className="max-w-content mx-auto space-y-lg">
          {project.challenges.map((challenge, i) => (
            <Card key={i} className="p-lg">
              <Heading level={4} className="mb-md">
                {i + 1}. {challenge}
              </Heading>
              <Text variant="secondary">
                [Detailed explanation of the challenge, why it was difficult,
                and how it was solved. Include specific techniques, trade-offs,
                and lessons learned.]
              </Text>
            </Card>
          ))}
        </div>
      </Section>

      {/* Deployment */}
      <Section title="Deployment">
        <Card className="p-lg">
          <Heading level={3} className="mb-md">
            Infrastructure
          </Heading>
          <div className="space-y-md text-text-secondary mb-lg">
            <p>
              <strong>Cloud Platform:</strong> {project.stats?.deployment}
            </p>
            <p>
              [Details about infrastructure setup: Cloud services used,
              containerization strategy (Docker/K8s), CI/CD pipeline (GitHub
              Actions), monitoring and alerting setup, and cost optimization
              strategies.]
            </p>
          </div>

          <Heading level={3} className="mb-md mt-lg">
            Performance Metrics
          </Heading>
          <div className="space-y-sm">
            {Object.entries(project.stats || {}).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <Text variant="secondary">{key}:</Text>
                <Text className="font-medium">{value}</Text>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* Lessons Learned */}
      <Section title="Lessons Learned">
        <div className="max-w-content mx-auto space-y-lg">
          {project.lessonsLearned.map((lesson, i) => (
            <Card key={i} className="p-lg border-l-4 border-accent">
              <Heading level={4} className="mb-md">
                Lesson {i + 1}
              </Heading>
              <Text variant="secondary">
                [Specific lesson learned from this project. What worked well, what
                didn't, and how this influenced approach to subsequent projects.]
              </Text>
            </Card>
          ))}
        </div>
      </Section>

      {/* Related Projects */}
      <Section title="Related Projects" className="bg-bg-secondary">
        <Grid cols={{ mobile: 1, tablet: 1, desktop: 2 }} gap="lg">
          {otherProjects.slice(0, 2).map((related) => (
            <Card key={related.id} className="p-lg hover:shadow-lg">
              <Heading level={3} className="mb-md text-xl">
                {related.title}
              </Heading>
              <Text variant="secondary" size="sm" className="mb-lg">
                {related.summary}
              </Text>
              <Link href={`/projects/${related.slug}`} arrow>
                View Project
              </Link>
            </Card>
          ))}
        </Grid>
      </Section>
    </>
  );
}
