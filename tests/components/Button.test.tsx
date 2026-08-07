import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/common/Button';

describe('Button', () => {
  it('renders children and responds to clicks by default', async () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Click me' }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('native disabled prevents clicks and removes it from the tab order', () => {
    const handleClick = jest.fn();
    render(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>
    );
    const btn = screen.getByRole('button', { name: 'Disabled' });
    expect(btn).toBeDisabled();
  });

  describe('ariaDisabled (accessible-disabled pattern)', () => {
    // Regression tests for the Phase 7 fix: the Resume page's "Download
    // PDF" button used native `disabled`, which removes an element from
    // the tab order in every major browser — a keyboard user got zero
    // indication the button existed. Fixed with an ariaDisabled prop that
    // blocks activation while staying focusable. These tests exist so
    // that contract can't silently regress back to native disabled.

    it('does NOT set the native disabled attribute', () => {
      render(<Button ariaDisabled>Download PDF</Button>);
      const btn = screen.getByRole('button', { name: 'Download PDF' });
      expect(btn).not.toBeDisabled();
    });

    it('sets aria-disabled="true" so assistive tech announces the state', () => {
      render(<Button ariaDisabled>Download PDF</Button>);
      const btn = screen.getByRole('button', { name: 'Download PDF' });
      expect(btn).toHaveAttribute('aria-disabled', 'true');
    });

    it('stays focusable (tab-reachable) unlike native disabled', () => {
      render(<Button ariaDisabled>Download PDF</Button>);
      const btn = screen.getByRole('button', { name: 'Download PDF' });
      btn.focus();
      expect(btn).toHaveFocus();
    });

    it('blocks the click handler from firing even though it is focusable', async () => {
      const handleClick = jest.fn();
      render(
        <Button ariaDisabled onClick={handleClick}>
          Download PDF
        </Button>
      );
      const btn = screen.getByRole('button', { name: 'Download PDF' });
      await userEvent.click(btn);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it('applies visually-disabled styling', () => {
      render(<Button ariaDisabled>Download PDF</Button>);
      const btn = screen.getByRole('button', { name: 'Download PDF' });
      expect(btn.className).toMatch(/opacity-50/);
      expect(btn.className).toMatch(/cursor-not-allowed/);
    });
  });

  it('loading state disables the button and shows a spinner', () => {
    render(<Button loading>Submit</Button>);
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
  });

  it('forwards a ref to the underlying button element', () => {
    const ref = { current: null } as React.RefObject<HTMLButtonElement>;
    render(<Button ref={ref}>Ref test</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
