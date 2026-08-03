'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/cn';
import { Copy, Check } from 'lucide-react';
import { Button } from './Button';

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'plaintext',
  showLineNumbers = false,
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="relative rounded-lg border border-border-default bg-bg-tertiary overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-lg py-md border-b border-border-default bg-bg-secondary">
        <span className="text-2xs text-text-tertiary font-mono uppercase">
          {language}
        </span>
        <Button
          variant="ghost"
          size="sm"
          icon={copied ? <Check size={14} /> : <Copy size={14} />}
          onClick={copyToClipboard}
        >
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>

      {/* Code */}
      <pre className="px-lg py-lg overflow-x-auto">
        <code className="text-sm font-mono text-text-primary">
          {lines.map((line, i) => (
            <div key={i} className="leading-relaxed">
              {showLineNumbers && (
                <span className="inline-block w-8 text-text-tertiary text-right mr-lg select-none">
                  {i + 1}
                </span>
              )}
              {line || '\n'}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};

CodeBlock.displayName = 'CodeBlock';

export { CodeBlock };
