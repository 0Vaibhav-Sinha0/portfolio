import React from 'react';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import { visit } from 'unist-util-visit';
import type { Heading } from 'mdast';

interface MarkdownContentProps {
  source: string;
}

/**
 * Remark plugin: demotes any level-1 heading in the markdown source to
 * level 2 (and caps every heading at level 6). Every project detail page
 * already renders the project title as the page's one real <h1> in its
 * hero section — a case-study file that also starts with "# Title"
 * would otherwise produce a second <h1> in the DOM, a genuine duplicate-
 * heading accessibility bug. The page-level loader also strips a leading
 * "# Title" line as the primary fix (avoids a redundant heading
 * entirely), but this plugin is defense-in-depth: it guarantees no
 * remark-html output can ever contain more than one h1 regardless of
 * what a future case-study file happens to start with.
 */
function remarkDemoteH1() {
  return (tree: import('mdast').Root) => {
    visit(tree, 'heading', (node: Heading) => {
      if (node.depth === 1) {
        node.depth = 2;
      }
    });
  };
}

/**
 * Server component: converts the real case-study markdown
 * (content/projects/*.md) to HTML at render time and applies styling
 * matched to the site's design tokens. No client-side JS, no MDX
 * server/client boundary issues — these files are static prose, not
 * interactive MDX.
 */
export async function MarkdownContent({ source }: MarkdownContentProps) {
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkDemoteH1)
    .use(remarkHtml, { sanitize: false })
    .process(source);

  const html = processed.toString();

  return (
    <div
      className="
        prose-content max-w-none
        [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-md [&_h2]:mt-2xl [&_h2]:text-text-primary [&_h2:first-child]:mt-0
        [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-md [&_h3]:mt-xl [&_h3]:text-text-primary
        [&_p]:text-text-secondary [&_p]:leading-relaxed [&_p]:mb-md
        [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-sm [&_ul]:mb-lg [&_ul]:text-text-secondary
        [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-sm [&_ol]:mb-lg [&_ol]:text-text-secondary
        [&_li]:leading-relaxed
        [&_strong]:text-text-primary [&_strong]:font-semibold
        [&_em]:text-text-secondary
        [&_a]:text-accent hover:[&_a]:text-accent-light [&_a]:transition-colors
        [&_code]:font-mono [&_code]:text-sm [&_code]:bg-bg-tertiary [&_code]:px-sm [&_code]:py-0.5 [&_code]:rounded-sm [&_code]:text-accent
        [&_pre]:relative [&_pre]:bg-bg-tertiary [&_pre]:border [&_pre]:border-border-default [&_pre]:rounded-md [&_pre]:p-lg [&_pre]:overflow-x-auto [&_pre]:mb-lg [&_pre]:text-xs sm:[&_pre]:text-sm [&_pre]:font-mono [&_pre]:leading-relaxed [&_pre]:whitespace-pre
        [&_pre_code]:bg-transparent [&_pre_code]:px-0 [&_pre_code]:py-0 [&_pre_code]:text-text-secondary
        [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_table]:mb-lg
        [&_th]:border [&_th]:border-border-default [&_th]:bg-bg-tertiary [&_th]:px-md [&_th]:py-sm [&_th]:text-left [&_th]:font-semibold
        [&_td]:border [&_td]:border-border-default [&_td]:px-md [&_td]:py-sm [&_td]:text-text-secondary
        [&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-lg [&_blockquote]:italic [&_blockquote]:text-text-secondary [&_blockquote]:mb-lg
        [&_hr]:border-border-default [&_hr]:my-2xl
      "
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
