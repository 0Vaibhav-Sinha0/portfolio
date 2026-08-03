'use client';

import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG, NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import { Text } from '../common/Text';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-default bg-bg-secondary">
      <div className="max-w-content mx-auto px-lg md:px-3xl py-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3xl mb-3xl">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-md">{SITE_CONFIG.name}</h3>
            <Text variant="secondary" size="sm">
              Building production-grade AI systems for scale. MLOps engineer
              focused on infrastructure and deployment.
            </Text>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-md font-bold mb-md">Navigation</h4>
            <div className="space-y-sm">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-secondary hover:text-accent transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-md font-bold mb-md">Get in Touch</h4>
            <div className="space-y-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-text-secondary hover:text-accent transition-colors text-sm block"
              >
                Email
              </a>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent transition-colors text-sm block"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-2xl border-t border-border-default flex flex-col md:flex-row items-center justify-between gap-md">
          <Text variant="tertiary" size="xs">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </Text>
          <Text variant="tertiary" size="xs">
            Built with Next.js, React & Tailwind CSS
          </Text>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = 'Footer';
