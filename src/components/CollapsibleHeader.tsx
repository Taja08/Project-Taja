import { useEffect, useState, type ReactNode, type RefObject } from 'react';

export interface CollapsibleHeaderProps {
  /** Primary display title shown centered in the Viewing Area and compactly when collapsed. */
  title: string;
  /** Concise contextual status subtitle displayed under the expanded title. */
  subtitle?: string;
  /** Optional status pill displayed above the expanded title. */
  badge?: ReactNode;
  /** Persistent action buttons shown at top-right in both expanded and collapsed states. */
  actions?: ReactNode;
  /** Optional scrollable container ref; defaults to window scroll when omitted. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  /** Callback invoked with normalized collapse progress [0..1]. */
  onCollapseProgress?: (progress: number) => void;
}

const COLLAPSE_DISTANCE = 148;

export function CollapsibleHeader({
  title,
  subtitle,
  badge,
  actions,
  scrollContainerRef,
  onCollapseProgress,
}: CollapsibleHeaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = scrollContainerRef?.current ?? window;
    let frameId = 0;

    const readScrollTop = () => {
      if (scrollContainerRef?.current) {
        return scrollContainerRef.current.scrollTop;
      }
      return window.scrollY || document.documentElement.scrollTop || 0;
    };

    const update = () => {
      frameId = 0;
      const next = Math.min(1, Math.max(0, readScrollTop() / COLLAPSE_DISTANCE));
      setProgress(next);
      onCollapseProgress?.(next);
    };

    const handleScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    update();
    target.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      target.removeEventListener('scroll', handleScroll);
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [scrollContainerRef, onCollapseProgress]);

  const scrollToTop = () => {
    if (scrollContainerRef?.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Smooth interpolation curves for Viewing Area exit and compact title entrance
  const heroOpacity = Math.max(0, 1 - progress * 1.38);
  const heroTranslateY = -progress * 26;
  const heroScale = 1 - progress * 0.06;
  const compactOpacity = Math.min(1, Math.max(0, (progress - 0.36) / 0.48));
  const compactTranslateY = (1 - compactOpacity) * 8;
  const glassStrength = Math.min(1, Math.max(0, (progress - 0.08) / 0.45));

  return (
    <>
      {/* Sticky Compact Top Bar (Interaction Anchor) */}
      <header
        className="sticky top-0 z-30 h-16 w-full transition-colors duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)]"
        style={{
          backgroundColor:
            glassStrength > 0.02
              ? `color-mix(in srgb, var(--one-glass-header-bg) ${Math.round(glassStrength * 100)}%, transparent)`
              : 'transparent',
          backdropFilter: glassStrength > 0.05 ? `blur(${Math.round(glassStrength * 20)}px) saturate(160%)` : 'none',
          WebkitBackdropFilter:
            glassStrength > 0.05 ? `blur(${Math.round(glassStrength * 20)}px) saturate(160%)` : 'none',
          borderBottom: `1px solid color-mix(in srgb, var(--one-divider) ${Math.round(glassStrength * 100)}%, transparent)`,
        }}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-7">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={`${title} — scroll to top`}
            className="group flex min-w-0 items-center gap-2.5 rounded-full py-1.5 text-left transition-transform duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--one-accent)]"
            style={{
              opacity: compactOpacity,
              transform: `translateY(${compactTranslateY}px)`,
              pointerEvents: compactOpacity > 0.2 ? 'auto' : 'none',
            }}
          >
            <span className="truncate text-[1.125rem] font-bold tracking-[-0.02em] text-[var(--one-text-primary)]">
              {title}
            </span>
          </button>

          <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>
        </div>
      </header>

      {/* Spacious One UI Viewing Area (~32-35% viewport height minus sticky bar) */}
      <div
        aria-hidden={heroOpacity < 0.08}
        className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 text-center select-none"
        style={{
          height: 'calc(clamp(224px, 34vh, 320px) - 64px)',
        }}
      >
        <div
          className="flex max-w-2xl flex-col items-center gap-2.5 will-change-transform"
          style={{
            opacity: heroOpacity,
            transform: `translate3d(0, ${heroTranslateY}px, 0) scale(${heroScale})`,
            pointerEvents: heroOpacity < 0.15 ? 'none' : 'auto',
          }}
        >
          {badge && <div className="mb-0.5">{badge}</div>}
          <h1 className="text-[clamp(2.1rem,4.6vw,2.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[var(--one-text-primary)]">
            {title}
          </h1>
          {subtitle && (
            <p className="max-w-md text-[0.95rem] leading-relaxed font-medium text-[var(--one-text-secondary)] sm:text-[1rem]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
