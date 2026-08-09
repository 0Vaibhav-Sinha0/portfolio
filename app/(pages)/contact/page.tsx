import type { Metadata } from 'next';
import { Section } from '@/components/common/Section';
import { Heading } from '@/components/common/Heading';
import { Text } from '@/components/common/Text';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { SITE_CONFIG } from '@/lib/constants';
import { Mail, Code2 } from 'lucide-react';
// lucide-react 1.0 removed all trademarked brand icons (GitHub, Facebook,
// etc.) for licensing reasons — there is no renamed equivalent, it's
// genuinely gone. Code2 is the generic substitute for the "here's my
// code" card below rather than drawing a custom SVG of the GitHub mark,
// which would reintroduce the exact trademark concern Lucide dropped it
// to avoid.

export const metadata: Metadata = {
  title: `Contact | ${SITE_CONFIG.name}`,
  description: `Get in touch with ${SITE_CONFIG.name} about AI engineering roles and opportunities.`,
};

export default function ContactPage() {
  return (
    <Section title="Let's Connect" centered headingLevel={1}>
      <div className="max-w-2xl mx-auto space-y-3xl">
        <div>
          <Text variant="secondary" size="lg">
            Interested in AI engineering opportunities? Have a question about
            production ML systems? Want to discuss infrastructure or MLOps?
            Let&apos;s talk.
          </Text>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {/* Email */}
          <Card className="p-lg hover:shadow-lg flex flex-col">
            <Mail size={32} className="text-accent mb-md" />
            <Heading level={3} className="mb-md">
              Email
            </Heading>
            <Text variant="secondary" className="mb-lg flex-grow">
              For general inquiries and opportunities
            </Text>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-block px-lg py-md bg-accent text-bg-primary rounded-md font-medium hover:bg-accent-light transition-colors"
            >
              Send Email
            </a>
          </Card>

          {/* GitHub */}
          <Card className="p-lg hover:shadow-lg flex flex-col">
            <Code2 size={32} className="text-accent mb-md" />
            <Heading level={3} className="mb-md">
              GitHub
            </Heading>
            <Text variant="secondary" className="mb-lg flex-grow">
              Check out my projects and contributions
            </Text>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-lg py-md bg-accent text-bg-primary rounded-md font-medium hover:bg-accent-light transition-colors"
            >
              Visit Profile
            </a>
          </Card>
        </div>

        {/* About Quick Contact */}
        <Card className="p-lg bg-bg-secondary border-accent/30">
          <Heading level={3} className="mb-md">
            What I&apos;m Looking For
          </Heading>
          <ul className="space-y-sm text-text-secondary mb-lg">
            <li>• <strong>Internships:</strong> AI Engineer, ML Engineer, MLOps roles</li>
            <li>• <strong>Full-time:</strong> Production AI and infrastructure positions</li>
            <li>• <strong>Companies:</strong> Startups and tech companies building real AI products</li>
            <li>• <strong>Focus areas:</strong> Production systems, deployment, infrastructure</li>
          </ul>
          <Text variant="secondary" size="sm">
            I&apos;m interested in roles where engineering quality, system design, and
            production readiness are valued over flashy demos.
          </Text>
        </Card>

        {/* Quick Links */}
        <div className="space-y-md">
          <Text variant="secondary" className="text-center">
            Or directly reach out on any of these:
          </Text>
          <div className="flex flex-wrap justify-center gap-md">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="px-lg py-md border border-border-default rounded-md font-medium hover:bg-bg-secondary transition-colors"
            >
              Email
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-lg py-md border border-border-default rounded-md font-medium hover:bg-bg-secondary transition-colors"
            >
              GitHub
            </a>
            <a
              href="/resume"
              className="px-lg py-md border border-border-default rounded-md font-medium hover:bg-bg-secondary transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
