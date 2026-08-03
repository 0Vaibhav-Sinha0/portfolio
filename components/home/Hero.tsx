'use client';

import React from 'react';
import { Button } from '../common/Button';
import { Link } from '../common/Link';
import { Heading } from '../common/Heading';
import { Text } from '../common/Text';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-lg md:px-3xl pt-20">
      <div className="max-w-content mx-auto w-full">
        <div className="space-y-lg">
          {/* Main Heading */}
          <div>
            <Heading level={1} className="text-5xl md:text-6xl mb-md">
              Vaibhav Sinha
            </Heading>
            <Text variant="secondary" size="xl" className="md:text-2xl">
              AI Engineer | MLOps | GenAI
            </Text>
          </div>

          {/* Tagline */}
          <Text variant="secondary" size="lg" className="max-w-2xl">
            I build production-grade AI systems for scale, not demos. Focused on
            infrastructure, deployment, and making AI actually work in production.
          </Text>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-md pt-lg">
            <Button>
              <Link href="/projects" variant="default">
                View Work
              </Link>
            </Button>
            <Button variant="secondary">
              <Link
                href="https://github.com/0Vaibhav-Sinha0"
                external
                variant="default"
              >
                GitHub
              </Link>
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-2xl animate-pulse">
            <Text variant="tertiary" size="sm">
              ↓ Scroll to explore
            </Text>
          </div>
        </div>
      </div>
    </section>
  );
};

Hero.displayName = 'Hero';
