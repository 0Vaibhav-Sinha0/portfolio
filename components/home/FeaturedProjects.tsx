'use client';

import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Link } from '../common/Link';
import { Heading } from '../common/Heading';
import { Text } from '../common/Text';
import { Grid } from '../common/Grid';
import { Section } from '../common/Section';
import projectsData from '@/content/projects.json';

export const FeaturedProjects: React.FC = () => {
  const featured = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <Section title="Featured Projects" centered>
      <Grid cols={{ mobile: 1, tablet: 1, desktop: 3 }} gap="lg">
        {featured.map((project) => (
          <Card key={project.id} className="flex flex-col p-lg hover:shadow-lg">
            {/* Header */}
            <div className="mb-lg">
              <Badge variant="accent" size="sm">
                {project.category}
              </Badge>
            </div>

            {/* Title */}
            <Heading level={4} className="mb-md">
              {project.title}
            </Heading>

            {/* Description */}
            <Text variant="secondary" size="sm" className="mb-lg flex-grow">
              {project.summary}
            </Text>

            {/* Tech Stack */}
            <div className="mb-lg">
              <p className="text-2xs text-text-tertiary font-medium mb-md">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-sm">
                {project.techStack.slice(0, 4).map((tech) => (
                  <Badge key={tech} variant="default" size="sm">
                    {tech}
                  </Badge>
                ))}
                {project.techStack.length > 4 && (
                  <Badge variant="default" size="sm">
                    +{project.techStack.length - 4}
                  </Badge>
                )}
              </div>
            </div>

            {/* CTA */}
            <Link href={`/projects/${project.slug}`} arrow>
              View Project
            </Link>
          </Card>
        ))}
      </Grid>

      {/* View All */}
      <div className="mt-3xl text-center">
        <Link href="/projects" arrow variant="default">
          View All Projects
        </Link>
      </div>
    </Section>
  );
};

FeaturedProjects.displayName = 'FeaturedProjects';
