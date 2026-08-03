'use client';

import React from 'react';
import { Section } from '@/components/common/Section';
import { Badge } from '@/components/common/Badge';
import { Heading } from '@/components/common/Heading';
import { Card } from '@/components/common/Card';
import skillsData from '@/content/skills.json';

const skillsConfig = [
  {
    title: 'Programming',
    key: 'programming',
    description: 'Core programming languages',
  },
  {
    title: 'Machine Learning',
    key: 'ml',
    description: 'ML frameworks and libraries',
  },
  {
    title: 'Deep Learning',
    key: 'deepLearning',
    description: 'Neural networks and computer vision',
  },
  {
    title: 'Generative AI',
    key: 'generativeAI',
    description: 'LLMs and generative systems',
  },
  {
    title: 'LLMs',
    key: 'llms',
    description: 'Large language models',
  },
  {
    title: 'Agentic AI',
    key: 'agenticAI',
    description: 'Agent systems and orchestration',
  },
  {
    title: 'Cloud',
    key: 'cloud',
    description: 'Cloud platforms and infrastructure',
  },
  {
    title: 'Databases',
    key: 'databases',
    description: 'Data storage solutions',
  },
  {
    title: 'DevOps',
    key: 'devops',
    description: 'Deployment and operations',
  },
  {
    title: 'MLOps',
    key: 'mlops',
    description: 'ML pipeline and model management',
  },
  {
    title: 'Frameworks',
    key: 'frameworks',
    description: 'Web and ML frameworks',
  },
  {
    title: 'Backend',
    key: 'backend',
    description: 'Backend architecture patterns',
  },
];

export default function SkillsPage() {
  return (
    <Section title="Skills" subtitle="What I work with">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg max-w-content mx-auto">
        {skillsConfig.map((category) => {
          const categorySkills =
            skillsData[category.key as keyof typeof skillsData] || [];

          return (
            <Card key={category.key} className="p-lg">
              <Heading level={3} className="mb-md text-xl">
                {category.title}
              </Heading>
              <p className="text-sm text-text-tertiary mb-lg">
                {category.description}
              </p>
              <div className="flex flex-wrap gap-sm">
                {categorySkills.map((skill: any) => (
                  <Badge key={skill.name || skill} variant="accent" size="sm">
                    {skill.name || skill}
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
