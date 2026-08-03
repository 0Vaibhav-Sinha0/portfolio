'use client';

import React from 'react';
import { Badge } from '../common/Badge';
import { Section } from '../common/Section';
import { Heading } from '../common/Heading';
import { Grid } from '../common/Grid';
import { TECH_STACK } from '@/lib/constants';

export const TechStack: React.FC = () => {
  const categories = [
    { label: 'Frontend', items: TECH_STACK.frontend },
    { label: 'Deployment', items: TECH_STACK.deployment },
    { label: 'Tools', items: TECH_STACK.other },
  ];

  return (
    <Section title="Tech Stack" centered>
      <Grid cols={{ mobile: 1, tablet: 2, desktop: 3 }} gap="2xl">
        {categories.map((category) => (
          <div key={category.label} className="text-center">
            <Heading level={4} className="mb-lg text-lg">
              {category.label}
            </Heading>
            <div className="flex flex-wrap gap-md justify-center">
              {category.items.map((tech) => (
                <Badge key={tech} variant="accent" size="md">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </Grid>
    </Section>
  );
};

TechStack.displayName = 'TechStack';
