import { render, screen } from '@testing-library/react';
import { Section } from '@/components/common/Section';

describe('Section', () => {
  // Regression tests for the Phase 6 fix: 7 of 9 page templates had zero
  // h1 anywhere because Section always rendered its title as a hardcoded
  // h2. Fixed with a headingLevel prop defaulting to 2 (preserving every
  // existing correct usage) so pages can opt into rendering their title
  // as the page's real h1.

  it('renders the title as an h2 by default', () => {
    render(<Section title="Skills">content</Section>);
    const heading = screen.getByRole('heading', { level: 2, name: 'Skills' });
    expect(heading).toBeInTheDocument();
  });

  it('renders the title as an h1 when headingLevel={1} is passed', () => {
    render(
      <Section title="Skills" headingLevel={1}>
        content
      </Section>
    );
    const heading = screen.getByRole('heading', { level: 1, name: 'Skills' });
    expect(heading).toBeInTheDocument();
  });

  it('does not render a heading at all when no title is given', () => {
    render(<Section>content</Section>);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('renders the subtitle only when both title and subtitle are given', () => {
    render(
      <Section title="Skills" subtitle="What I actually know">
        content
      </Section>
    );
    expect(screen.getByText('What I actually know')).toBeInTheDocument();
  });

  it('always renders children regardless of title/heading configuration', () => {
    render(
      <Section title="Skills" headingLevel={1}>
        <div data-testid="child">child content</div>
      </Section>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });
});
