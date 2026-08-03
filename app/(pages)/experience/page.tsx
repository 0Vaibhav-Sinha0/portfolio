'use client';

import React from 'react';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';

const experiences = [
  {
    year: 2024,
    title: 'Clinexus: Multi-Agent Clinical Trial Intelligence',
    description:
      'Built a LangGraph-based multi-agent system for clinical trial matching and analysis. Indexed 500k+ trials with < 2s response latency on GCP Cloud Run.',
    tags: ['LangGraph', 'LangMem', 'FastAPI', 'PostgreSQL', 'GCP'],
  },
  {
    year: 2024,
    title: 'Production-Grade Agentic RAG Platform',
    description:
      'Designed and deployed an enterprise RAG system with agentic retrieval. Integrated with Vertex AI, handled 1000+ requests/day with Terraform IaC.',
    tags: [
      'LangGraph',
      'FastAPI',
      'Terraform',
      'GCP',
      'Qdrant',
      'Redis',
      'RAGAS',
    ],
  },
  {
    year: 2024,
    title: 'AI GitHub Code Reviewer',
    description:
      'Created a multi-agent AI system for automated code review using GitHub webhooks. Achieved 95%+ precision on PR analysis.',
    tags: ['LangGraph', 'GitHub Webhooks', 'FastAPI', 'Claude API'],
  },
  {
    year: 2024,
    title: 'Network Security ML Pipeline',
    description:
      'Built end-to-end MLOps pipeline for network anomaly detection. Achieved 98% detection accuracy with < 100ms inference latency using MLflow and GitHub Actions.',
    tags: ['MLflow', 'DagsHub', 'FastAPI', 'MongoDB', 'AWS'],
  },
  {
    year: 2023,
    title: 'Brain & Breast Cancer Detection System',
    description:
      'Developed deep learning system for medical image analysis with interpretability using GradCAM. Deployed on Hugging Face with 96% accuracy.',
    tags: ['TensorFlow', 'CNN', 'GradCAM', 'Streamlit', 'Hugging Face'],
  },
];

export default function ExperiencePage() {
  return (
    <Section title="Learning Journey" subtitle="Projects and milestones">
      <div className="max-w-2xl mx-auto">
        {/* Timeline */}
        <div className="space-y-lg">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="p-lg border-l-4 border-accent relative"
            >
              {/* Year Badge */}
              <div className="inline-block mb-md">
                <Badge variant="accent">{exp.year}</Badge>
              </div>

              {/* Title */}
              <Heading level={3} className="mb-md text-2xl">
                {exp.title}
              </Heading>

              {/* Description */}
              <Text variant="secondary" className="mb-lg">
                {exp.description}
              </Text>

              {/* Tags */}
              <div className="flex flex-wrap gap-sm">
                {exp.tags.map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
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
