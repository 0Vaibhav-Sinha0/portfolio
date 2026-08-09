import React from 'react';
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Badge } from '@/components/common/Badge';
import { Link } from '@/components/common/Link';
import { Card } from '@/components/common/Card';
import { Grid } from '@/components/common/Grid';
import { MarkdownContent } from '@/components/common/MarkdownContent';
import { SITE_CONFIG } from '@/lib/constants';
import projectsData from '@/content/projects.json';

interface PageProps {
  // Next.js 15 made params a Promise (previously a plain sync object in
  // 14). Both generateMetadata and the page component must await it now.
  // See: https://nextjs.org/docs/app/guides/upgrading/version-15
  params: Promise<{ slug: string }>;
}

function getProjectMarkdown(slug: string): string | null {
  const filePath = path.join(process.cwd(), 'content', 'projects', `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, 'utf-8');

  // Every case-study file starts with a top-level "# Title" heading, which
  // would render as a second <h1> on the page — the hero section above
  // already renders project.title as the page's real h1. Rendering both
  // is a genuine duplicate-h1 accessibility bug (caught by an integration
  // test against the actual build output, not visible from reading the
  // JSX). Strip only the first line if it's a level-1 heading; leave
  // everything else, including the italic source-citation line, intact.
  const lines = raw.split('\n');
  if (lines[0]?.startsWith('# ')) {
    lines.shift();
    // Drop a single following blank line so we don't leave a double gap.
    if (lines[0]?.trim() === '') lines.shift();
  }
  return lines.join('\n');
}

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return { title: `Project Not Found | ${SITE_CONFIG.name}` };
  }

  return {
    title: `${project.title} | ${SITE_CONFIG.name}`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const markdown = getProjectMarkdown(slug);
  const otherProjects = projectsData.filter((p) => p.slug !== slug);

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
                Full README
              </Link>
            )}
          </div>
          <Text variant="tertiary" size="2xs" className="mt-lg">
            Every claim on this page is sourced from the repository linked
            above — open it to verify.
          </Text>
        </div>
      </Section>

      {/* Quick Stats */}
      {project.stats && (
        <Section className="border-b border-border-default">
          <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-3 gap-lg">
            {Object.entries(project.stats).map(([key, value]) => (
              <Card key={key} className="p-lg">
                <Text variant="tertiary" size="2xs" className="uppercase mb-sm">
                  {key}
                </Text>
                <Text variant="primary" size="sm" className="font-medium">
                  {value as string}
                </Text>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* Tech Stack */}
      <Section title="Tech Stack">
        <div className="max-w-content mx-auto flex flex-wrap gap-sm">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="default" size="md">
              {tech}
            </Badge>
          ))}
        </div>
      </Section>

      {/* Real Case Study Content (from content/projects/*.md) */}
      <Section>
        <div className="max-w-content mx-auto">
          {markdown ? (
            <MarkdownContent source={markdown} />
          ) : (
            <Card className="p-lg bg-bg-secondary">
              <Text variant="secondary">
                Full write-up for this project is not published yet. See the
                GitHub repository above for source and documentation.
              </Text>
            </Card>
          )}
        </div>
      </Section>

      {/* Related Projects */}
      {otherProjects.length > 0 && (
        <Section title="Other Projects" className="bg-bg-secondary">
          <Grid cols={{ mobile: 1, tablet: 1, desktop: 2 }} gap="lg">
            {otherProjects.map((related) => (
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
      )}
    </>
  );
}
