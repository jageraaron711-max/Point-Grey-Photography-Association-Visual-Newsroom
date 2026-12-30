const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-hidden') !== 'true' &&
      el.offsetParent !== null,
  );
}

export interface FocusTrapOptions {
  isSuspended?: () => boolean;
  skipInitialFocus?: boolean;
}

/**
 * Traps Tab / Shift+Tab focus inside `container`, moves initial focus inside,
 * and returns a cleanup function that restores focus to the previously active element.
 */
export function attachFocusTrap(
  container: HTMLElement,
  initialFocusEl?: HTMLElement | null,
  options?: FocusTrapOptions,
): () => void {
  const previouslyFocused =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;

  if (!options?.skipInitialFocus) {
    const focusables = getFocusableElements(container);
    const target = initialFocusEl ?? focusables[0] ?? container;
    if (target) {
      if (!target.hasAttribute('tabindex') && target === container) {
        target.setAttribute('tabindex', '-1');
      }
      window.requestAnimationFrame(() => {
        if (!options?.isSuspended?.()) {
          target.focus({ preventScroll: true });
        }
      });
    }
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || options?.isSuspended?.()) return;
    const currentFocusables = getFocusableElements(container);
    if (currentFocusables.length === 0) {
      event.preventDefault();
      container.focus({ preventScroll: true });
      return;
    }

    const first = currentFocusables[0];
    const last = currentFocusables[currentFocusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('keydown', handleKeyDown, true);

  return () => {
    document.removeEventListener('keydown', handleKeyDown, true);
    if (previouslyFocused && document.contains(previouslyFocused)) {
      window.requestAnimationFrame(() => {
        previouslyFocused.focus({ preventScroll: true });
      });
    }
  };
}
