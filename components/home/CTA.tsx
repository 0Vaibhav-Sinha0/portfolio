'use client';

import React from 'react';
import { Button } from '../common/Button';
import { Link } from '../common/Link';
import { Section } from '../common/Section';
import { Heading } from '../common/Heading';
import { Text } from '../common/Text';
import { SITE_CONFIG } from '@/lib/constants';

export const CTA: React.FC = () => {
  return (
    <Section centered className="bg-bg-secondary">
      <div className="max-w-2xl mx-auto space-y-lg">
        <Heading level={2}>Let&apos;s Build Something Together</Heading>
        <Text variant="secondary" size="lg">
          Whether you&apos;re looking for an AI engineer, need MLOps expertise, or
          want to discuss production AI systems, let&apos;s talk.
        </Text>

        <div className="flex flex-col sm:flex-row gap-md justify-center pt-lg">
          <Button>
            <Link href="/contact" variant="default">
              Get in Touch
            </Link>
          </Button>
          <Button variant="secondary">
            <Link href={`mailto:${SITE_CONFIG.email}`} external>
              Email Me
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
};

CTA.displayName = 'CTA';
