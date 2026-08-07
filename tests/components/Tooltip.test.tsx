import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip } from '@/components/common/Tooltip';

describe('Tooltip', () => {
  // Regression tests for the Phase 7 fix: Tooltip originally only
  // responded to onMouseEnter/onMouseLeave, so a keyboard user tabbing
  // to a wrapped element got no tooltip at all. Fixed to also respond to
  // focus/blur and to wire aria-describedby so screen readers announce
  // the association, not just sighted mouse users seeing a floating box.

  it('shows tooltip content on mouse hover after the delay', async () => {
    render(
      <Tooltip content="Explanation text" delay={0}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    await userEvent.hover(trigger);
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toHaveTextContent('Explanation text');
    });
  });

  it('shows tooltip content on keyboard focus, not just mouse hover', async () => {
    render(
      <Tooltip content="Explanation text" delay={0}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toHaveTextContent('Explanation text');
    });
  });

  it('hides tooltip content on blur', async () => {
    render(
      <Tooltip content="Explanation text" delay={0}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();
    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
    trigger.blur();
    await waitFor(() => {
      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    });
  });

  it('associates the trigger with the tooltip via aria-describedby when visible', async () => {
    render(
      <Tooltip content="Explanation text" delay={0}>
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    trigger.focus();

    await waitFor(() => {
      const tooltip = screen.getByRole('tooltip');
      const describedBy = trigger.getAttribute('aria-describedby');
      expect(describedBy).toBeTruthy();
      expect(tooltip.id).toBe(describedBy);
    });
  });

  it('does not set aria-describedby when the tooltip is not visible', () => {
    render(
      <Tooltip content="Explanation text">
        <button>Trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button', { name: 'Trigger' });
    expect(trigger).not.toHaveAttribute('aria-describedby');
  });
});
