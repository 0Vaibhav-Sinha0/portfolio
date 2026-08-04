'use client';

import React from 'react';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import projectsData from '@/content/projects.json';

export default function ExperiencePage() {
  return (
    <Section title="Learning Journey" subtitle="Projects and what they taught me">
      <div className="max-w-2xl mx-auto">
        <div className="space-y-lg">
          {projectsData.map((project) => (
            <Card key={project.id} className="p-lg border-l-4 border-accent">
              <div className="inline-block mb-md">
                <Badge variant="accent">{project.date}</Badge>
              </div>

              <Heading level={3} className="mb-md text-2xl">
                {project.title}
              </Heading>

              <Text variant="secondary" className="mb-lg">
                {project.summary}
              </Text>

              <div className="flex flex-wrap gap-sm">
                {project.techStack.slice(0, 6).map((tech) => (
                  <Badge key={tech} variant="default" size="sm">
                    {tech}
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
