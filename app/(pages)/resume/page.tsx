'use client';

import React from 'react';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { SITE_CONFIG } from '@/lib/constants';

export default function ResumePage() {
  return (
    <>
      <Section title="Resume" centered>
        <div className="max-w-3xl mx-auto mb-2xl">
          <Button variant="primary" size="lg">
            <a href="/resume.pdf" download className="text-bg-primary">
              Download PDF
            </a>
          </Button>
        </div>

        {/* Contact */}
        <Card className="p-lg mb-2xl">
          <div className="text-center space-y-sm">
            <Heading level={2}>{SITE_CONFIG.name}</Heading>
            <Text variant="secondary">{SITE_CONFIG.title}</Text>
            <div className="flex justify-center gap-lg flex-wrap">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-accent hover:text-accent-light transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-light transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </Card>

        {/* Education */}
        <Card className="p-lg mb-2xl">
          <Heading level={3} className="mb-lg">
            Education
          </Heading>
          <div className="space-y-md">
            <div>
              <div className="flex justify-between items-start mb-sm">
                <Heading level={4} className="text-lg">
                  B.Tech Computer Science (Data Science)
                </Heading>
                <Text variant="tertiary" size="sm">
                  2025–2029
                </Text>
              </div>
              <Text variant="secondary">
                Guru Gobind Singh Educational Society&apos;s Technical Campus
              </Text>
            </div>
          </div>
        </Card>

        {/* Experience */}
        <Card className="p-lg mb-2xl">
          <Heading level={3} className="mb-lg">
            Projects & Experience
          </Heading>
          <div className="space-y-lg">
            {[
              {
                title: 'Production-Grade Agentic RAG Platform',
                role: 'AI Engineer',
                period: '2024',
                desc: 'Designed and deployed enterprise RAG with LangGraph and GCP',
              },
              {
                title: 'Multi-Agent Clinical Trial Intelligence',
                role: 'AI Engineer',
                period: '2024',
                desc: 'Built LangGraph system for trial matching, 500k+ indexed trials',
              },
              {
                title: 'AI GitHub Code Reviewer',
                role: 'AI Engineer',
                period: '2024',
                desc: 'Multi-agent code review with 95%+ precision',
              },
              {
                title: 'Network Security ML Pipeline',
                role: 'ML Engineer',
                period: '2024',
                desc: '98% anomaly detection accuracy with MLOps pipeline',
              },
            ].map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-start mb-sm">
                  <Heading level={4} className="text-lg">
                    {exp.title}
                  </Heading>
                  <Text variant="tertiary" size="sm">
                    {exp.period}
                  </Text>
                </div>
                <Text variant="secondary" size="sm" className="mb-md">
                  {exp.role}
                </Text>
                <Text variant="secondary">{exp.desc}</Text>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Summary */}
        <Card className="p-lg">
          <Heading level={3} className="mb-lg">
            Core Competencies
          </Heading>
          <div className="space-y-lg">
            {[
              {
                title: 'AI & Machine Learning',
                skills:
                  'LangGraph, PyTorch, TensorFlow, RAG Systems, LLMs, Multi-Agent AI',
              },
              {
                title: 'Cloud & Infrastructure',
                skills:
                  'GCP, AWS, Terraform, Docker, Cloud Run, CI/CD, GitHub Actions',
              },
              {
                title: 'Backend & APIs',
                skills:
                  'FastAPI, REST APIs, Event-Driven Architecture, Database Design',
              },
              {
                title: 'MLOps & Deployment',
                skills:
                  'MLflow, DagsHub, Model Serving, Monitoring, Drift Detection',
              },
              {
                title: 'Programming',
                skills: 'Python, TypeScript, SQL, Go, Bash',
              },
            ].map((category, i) => (
              <div key={i}>
                <Heading level={4} className="text-lg mb-md">
                  {category.title}
                </Heading>
                <div className="flex flex-wrap gap-sm">
                  {category.skills.split(', ').map((skill) => (
                    <Badge key={skill} variant="accent" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>
    </>
  );
}
