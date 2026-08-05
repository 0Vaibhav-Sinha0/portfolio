import type { Metadata } from 'next';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Link } from '@/components/common/Link';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Grid } from '@/components/common/Grid';
import { Section } from '@/components/common/Section';
import { SITE_CONFIG } from '@/lib/constants';
import projectsData from '@/content/projects.json';

export const metadata: Metadata = {
  title: `Projects | ${SITE_CONFIG.name}`,
  description:
    'Engineering case studies: an agentic RAG platform, a network security ML pipeline, and a multi-agent clinical trial intelligence system.',
};

export default function ProjectsPage() {
  return (
    <Section title="Projects" subtitle="Engineering case studies" headingLevel={1}>
      <div className="mb-2xl">
        <Text variant="secondary">
          Each project represents a complete engineering journey from problem
          statement to production deployment. Click to explore the architecture,
          challenges, and lessons learned.
        </Text>
      </div>

      <Grid cols={{ mobile: 1, tablet: 1, desktop: 2 }} gap="lg">
        {projectsData.map((project) => (
          <Card
            key={project.id}
            className="p-lg flex flex-col hover:shadow-lg transition-all"
          >
            {/* Header */}
            <div className="mb-lg flex items-start justify-between">
              <div>
                <Badge variant="accent" size="sm">
                  {project.category}
                </Badge>
              </div>
              <Text variant="tertiary" size="xs">
                {project.date}
              </Text>
            </div>

            {/* Title */}
            <Heading level={3} className="mb-md text-2xl">
              {project.title}
            </Heading>

            {/* Description */}
            <Text variant="secondary" size="sm" className="mb-lg flex-grow">
              {project.summary}
            </Text>

            {/* Stats */}
            {project.stats && (
              <div className="mb-lg space-y-sm border-t border-border-default pt-lg">
                {Object.entries(project.stats).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between items-center text-sm"
                  >
                    <Text variant="tertiary" size="xs">
                      {key}:
                    </Text>
                    <Text variant="secondary" size="xs">
                      {value}
                    </Text>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Stack */}
            <div className="mb-lg">
              <p className="text-2xs text-text-tertiary font-medium mb-md">
                TECH STACK
              </p>
              <div className="flex flex-wrap gap-sm">
                {project.techStack.slice(0, 3).map((tech) => (
                  <Badge key={tech} variant="default" size="sm">
                    {tech}
                  </Badge>
                ))}
                {project.techStack.length > 3 && (
                  <Badge variant="default" size="sm">
                    +{project.techStack.length - 3}
                  </Badge>
                )}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-md flex-wrap pt-lg border-t border-border-default">
              <Link href={`/projects/${project.slug}`} arrow>
                View Case Study
              </Link>
              {project.githubUrl && (
                <Link href={project.githubUrl} external variant="default">
                  GitHub
                </Link>
              )}
              {project.liveUrl && (
                <Link href={project.liveUrl} external variant="default">
                  Live Demo
                </Link>
              )}
            </div>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
