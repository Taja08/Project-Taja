import type { ReactNode } from 'react';

export type FocusCardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface FocusCardProps {
  /** Optional One UI section header displayed softly above the card container. */
  title?: string;
  /** Optional right-aligned element in the section header row. */
  headerAction?: ReactNode;
  /** Optional helper caption rendered softly underneath the card. */
  footer?: string;
  /** Inner spacing preset; use 'none' when nesting GroupedListRow items. */
  padding?: FocusCardPadding;
  /** Marks inner wrapper as a grouped list so the final row hides its inset divider. */
  grouped?: boolean;
  className?: string;
  children: ReactNode;
}

const PADDING_CLASS: Record<FocusCardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-7',
};

export function FocusCard({
  title,
  headerAction,
  footer,
  padding = 'md',
  grouped = false,
  className = '',
  children,
}: FocusCardProps) {
  return (
    <section className={`flex flex-col ${className}`}>
      {(title || headerAction) && (
        <div className="mb-2.5 flex items-center justify-between gap-3 px-5">
          {title ? (
            <h2 className="text-[0.8125rem] font-semibold tracking-[0.015em] text-[var(--one-text-secondary)]">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      )}

      <div
        data-one-grouped-list={grouped ? '' : undefined}
        className={`overflow-hidden rounded-[var(--one-radius-card)] border border-[var(--one-card-border)] bg-[var(--one-bg-card)] transition-colors duration-[var(--one-duration-normal)] ease-[var(--one-ease-spring)] ${PADDING_CLASS[padding]}`}
      >
        {children}
      </div>

      {footer && (
        <p className="mt-2 px-5 text-[0.78rem] leading-relaxed text-[var(--one-text-tertiary)]">
          {footer}
        </p>
      )}
    </section>
  );
}
