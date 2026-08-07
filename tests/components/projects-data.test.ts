import fs from 'fs';
import path from 'path';
import projectsData from '@/content/projects.json';

describe('content/projects.json — data integrity', () => {
  it('contains exactly the 3 verified real projects, not more', () => {
    // Regression guard for the fabrication incident: an earlier version
    // of this file had 5 projects, 2 of which (an "AI GitHub Code
    // Reviewer" and a "Brain & Breast Cancer Detection" system) did not
    // exist anywhere in the owner's GitHub account. This test pins the
    // known-real project count and slugs so a fabricated entry can't be
    // silently reintroduced without a test failure.
    expect(projectsData).toHaveLength(3);
    const slugs = projectsData.map((p) => p.slug).sort();
    expect(slugs).toEqual([
      'clinical-trials',
      'production-rag',
      'security-pipeline',
    ]);
  });

  it('every project has a githubUrl pointing to the real 0Vaibhav-Sinha0 account', () => {
    for (const project of projectsData) {
      expect(project.githubUrl).toMatch(
        /^https:\/\/github\.com\/0Vaibhav-Sinha0\//
      );
    }
  });

  it('every project has a corresponding case-study markdown file', () => {
    // Regression guard for the "placeholder text was never wired up"
    // bug found in the pre-Phase-4 audit: this fails loudly if a project
    // is ever added to projects.json without real case-study content to
    // back it, instead of silently rendering a fallback or nothing.
    for (const project of projectsData) {
      const filePath = path.join(
        process.cwd(),
        'content',
        'projects',
        `${project.slug}.md`
      );
      expect(fs.existsSync(filePath)).toBe(true);
    }
  });

  it('required fields are non-empty strings for every project', () => {
    for (const project of projectsData) {
      expect(typeof project.title).toBe('string');
      expect(project.title.length).toBeGreaterThan(0);
      expect(typeof project.summary).toBe('string');
      expect(project.summary.length).toBeGreaterThan(0);
      expect(Array.isArray(project.techStack)).toBe(true);
      expect(project.techStack.length).toBeGreaterThan(0);
    }
  });

  it('slugs are unique and URL-safe (lowercase, hyphenated)', () => {
    const slugs = projectsData.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('stats values are short enough to render cleanly in a two-column card layout', () => {
    // Regression guard: earlier stats values were long qualifying
    // sentences that wrapped awkwardly in the projects listing page's
    // flex justify-between row. Values were shortened to fit; this pins
    // a reasonable max length so a long value can't silently sneak back
    // in when stats are edited later.
    for (const project of projectsData) {
      if (!project.stats) continue;
      for (const value of Object.values(project.stats)) {
        expect((value as string).length).toBeLessThanOrEqual(40);
      }
    }
  });

  it('does not contain any of the known-fabricated project names', () => {
    const serialized = JSON.stringify(projectsData).toLowerCase();
    expect(serialized).not.toContain('code reviewer');
    expect(serialized).not.toContain('cancer detection');
    expect(serialized).not.toContain('gradcam');
  });
});
