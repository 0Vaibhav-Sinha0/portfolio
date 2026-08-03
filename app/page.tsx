import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <div className="container mx-auto px-lg md:px-3xl py-4xl">
        <h1 className="text-5xl font-bold mb-md">
          Vaibhav Sinha
        </h1>
        <p className="text-text-secondary text-xl mb-2xl max-w-prose">
          AI Engineer | MLOps | GenAI
        </p>
        <p className="text-text-secondary mb-xl">
          I build production-grade AI systems for scale, not demos.
        </p>
        <div className="flex gap-md">
          <a
            href="/projects"
            className="inline-flex items-center px-lg py-md bg-accent text-bg-primary rounded-md font-medium hover:bg-accent-light transition-colors"
          >
            View Work →
          </a>
          <a
            href="https://github.com/0Vaibhav-Sinha0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-lg py-md border border-border-default rounded-md font-medium hover:bg-bg-secondary transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
