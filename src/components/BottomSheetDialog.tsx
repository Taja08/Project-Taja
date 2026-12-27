import { X } from 'lucide-react';
import { useEffect, useId, type ReactNode } from 'react';

export interface BottomSheetDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  /** Optional footer actions row pinned at bottom of the dialog. */
  footer?: ReactNode;
  maxWidthClass?: string;
  children: ReactNode;
}

export function BottomSheetDialog({
  open,
  onClose,
  title,
  subtitle,
  footer,
  maxWidthClass = 'md:max-w-[460px]',
  children,
}: BottomSheetDialogProps) {
  const titleId = useId();
  const subtitleId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={subtitle ? subtitleId : undefined}
    >
      {/* Dimmed Scrim */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="one-animate-scrim fixed inset-0 bg-[var(--one-scrim)] backdrop-blur-[4px]"
      />

      {/* Floating One UI Bottom Sheet (mobile) / Centered Dialog (desktop) */}
      <div
        className={`one-animate-sheet relative z-10 flex max-h-[86vh] w-full flex-col overflow-hidden rounded-[var(--one-radius-sheet)] border border-[var(--one-glass-border)] bg-[var(--one-glass-sheet-bg)] shadow-[var(--one-shadow-sheet)] backdrop-blur-[var(--one-blur-sheet)] backdrop-saturate-[180%] ${maxWidthClass}`}
      >
        {/* Signature One UI Drag Handle Pill (mobile-emphasized) */}
        <div className="flex justify-center pt-2.5 md:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--one-text-tertiary)]/40" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-4 pb-3 md:pt-6">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-[1.22rem] leading-tight font-bold tracking-[-0.02em] text-[var(--one-text-primary)]"
            >
              {title}
            </h2>
            {subtitle && (
              <p id={subtitleId} className="mt-1 text-[0.85rem] text-[var(--one-text-secondary)]">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--one-bg-subtle)] text-[var(--one-text-secondary)] transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] hover:bg-[var(--one-bg-hover)] hover:text-[var(--one-text-primary)] active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-6 pb-6">{children}</div>

        {/* Optional Footer */}
        {footer && (
          <div className="border-t border-[var(--one-divider)] px-6 py-4">{footer}</div>
        )}
      </div>
    </div>
  );
}
