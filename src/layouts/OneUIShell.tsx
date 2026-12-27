import type { ReactNode } from 'react';
import { CollapsibleHeader } from '../components';

export interface OneUIShellProps {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  headerActions?: ReactNode;
  /** Optional left pane content shown in a split-pane on tablet/desktop viewports. */
  sidebar?: ReactNode;
  /** Optional callback receiving normalized header collapse progress [0..1]. */
  onCollapseProgress?: (progress: number) => void;
  children: ReactNode;
}

export function OneUIShell({
  title,
  subtitle,
  badge,
  headerActions,
  sidebar,
  onCollapseProgress,
  children,
}: OneUIShellProps) {
  return (
    <div className="min-h-screen bg-[var(--one-bg-canvas)] text-[var(--one-text-primary)]">
      <CollapsibleHeader
        title={title}
        subtitle={subtitle}
        badge={badge}
        actions={headerActions}
        onCollapseProgress={onCollapseProgress}
      />

      <main className="mx-auto w-full max-w-6xl px-4 pb-32 sm:px-6">
        {sidebar ? (
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[320px_minmax(0,1fr)] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-7">
            <aside className="flex flex-col gap-6 md:sticky md:top-20">{sidebar}</aside>
            <div className="flex min-w-0 flex-col gap-6">{children}</div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-6">{children}</div>
        )}
      </main>
    </div>
  );
}
