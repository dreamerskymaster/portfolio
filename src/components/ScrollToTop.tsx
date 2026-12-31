import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Scroll handling for client-side navigation.
 *
 * - A new page (link click, PUSH or REPLACE to another path) starts at the top.
 * - Back / Forward (POP) returns to where the visitor was on that history
 *   entry, e.g. halfway down the project list after reading a project.
 * - A change that keeps the path (the project filter writing ?group=) leaves
 *   the scroll position alone.
 *
 * Positions are kept per history entry in sessionStorage, so they also
 * survive a reload. The browser's own restoration is switched off: it fires
 * before the lazy page has rendered and lands in the wrong place.
 */

const STORAGE_KEY = 'scroll-positions';
const MAX_ENTRIES = 50;
/** How long a POP waits for the page to render tall enough. */
const RESTORE_TIMEOUT_MS = 4000;
const CANCEL_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;

const positions = new Map<string, number>();
try {
  const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') as Record<string, unknown>;
  Object.entries(saved).forEach(([k, v]) => {
    if (typeof v === 'number') positions.set(k, v);
  });
} catch {
  // Storage blocked or corrupt: start empty.
}

let persistTimer = 0;
const persist = () => {
  window.clearTimeout(persistTimer);
  persistTimer = window.setTimeout(() => {
    while (positions.size > MAX_ENTRIES) {
      const oldest = positions.keys().next().value;
      if (oldest === undefined) break;
      positions.delete(oldest);
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(Object.fromEntries(positions)));
    } catch {
      // Storage full or blocked: positions still work until the next reload.
    }
  }, 250);
};

const isReloadOrHistoryLoad = (): boolean => {
  const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
  return nav?.type === 'reload' || nav?.type === 'back_forward';
};

// 'instant' overrides the stylesheet's `scroll-behavior: smooth`.
const scrollToY = (top: number) => window.scrollTo({ top, left: 0, behavior: 'instant' });

const ScrollToTop = () => {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);
  // The entry the window currently shows. Set before any programmatic scroll,
  // so the scroll that a navigation causes is never saved to the entry being
  // left (its listener may still be attached for a moment).
  const activeEntry = useRef<string | null>(null);

  // The first entry of a tab has the key "default" on every fresh load, so
  // the path is part of the key.
  const entry = `${location.key}|${location.pathname}${location.search}`;

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  // Record this entry's position as the visitor scrolls.
  useEffect(() => {
    let frame = 0;
    const save = () => {
      if (activeEntry.current !== entry) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (activeEntry.current !== entry) return;
        positions.delete(entry);
        positions.set(entry, window.scrollY);
        persist();
      });
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', save);
    };
  }, [entry]);

  // Layout effect: the new page is already in the DOM (or its loading
  // block is), and scrolling here happens before it is painted.
  useLayoutEffect(() => {
    activeEntry.current = entry;
    const firstRun = previousPath.current === null;
    const pathChanged = !firstRun && previousPath.current !== location.pathname;
    previousPath.current = location.pathname;

    // The router reports the first page of a load as a POP. Restore it only
    // when the browser says this load is a reload or a Back/Forward into the
    // site, not when the visitor arrives fresh (typed URL, outside link).
    const restorable = navigationType === 'POP' && (!firstRun || isReloadOrHistoryLoad());
    const target = restorable ? positions.get(entry) : undefined;
    if (target === undefined) {
      if (pathChanged) scrollToY(0);
      return;
    }

    // Back / Forward: wait until the page has finished loading (no loading
    // block in <main>) and is tall enough, then scroll. Any input from the
    // visitor cancels the restore.
    const main = document.getElementById('main-content');
    const started = performance.now();
    let frame = 0;
    let done = false;

    const stop = () => {
      done = true;
      cancelAnimationFrame(frame);
      CANCEL_EVENTS.forEach(t => window.removeEventListener(t, stop));
    };

    const attempt = () => {
      if (done) return;
      const loading = !!main?.querySelector(':scope > [aria-busy="true"]');
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      if (!loading && maxY >= target - 1) {
        scrollToY(target);
        stop();
        return;
      }
      if (performance.now() - started > RESTORE_TIMEOUT_MS) {
        if (!loading) scrollToY(Math.max(0, Math.min(target, maxY)));
        stop();
        return;
      }
      frame = requestAnimationFrame(attempt);
    };

    CANCEL_EVENTS.forEach(t => window.addEventListener(t, stop, { passive: true }));
    attempt();
    return stop;
  }, [entry, location.pathname, navigationType]);

  return null;
};

export default ScrollToTop;
