import type { ReactNode } from 'react';

export interface FloatingNavItem<T extends string = string> {
  id: T;
  label: string;
  icon: ReactNode;
  badge?: string | number;
}

export interface FloatingNavBarProps<T extends string = string> {
  items: readonly FloatingNavItem<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  className?: string;
}

export function FloatingNavBar<T extends string>({
  items,
  activeId,
  onSelect,
  className = '',
}: FloatingNavBarProps<T>) {
  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] ${className}`}
    >
      <nav
        aria-label="Primary views"
        role="tablist"
        className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[var(--one-glass-border)] bg-[var(--one-glass-bg)] p-1.5 shadow-[var(--one-shadow-float)] backdrop-blur-[var(--one-blur-nav)] backdrop-saturate-[180%]"
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(item.id)}
              className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.9rem] font-semibold tracking-[-0.01em] transition-all duration-[var(--one-duration-normal)] ease-[var(--one-ease-spring)] active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] cursor-pointer ${
                isActive
                  ? 'bg-[var(--one-accent-soft)] text-[var(--one-accent-text)]'
                  : 'text-[var(--one-text-secondary)] hover:bg-[var(--one-bg-hover)] hover:text-[var(--one-text-primary)]'
              }`}
            >
              <span className="inline-flex h-[18px] w-[18px] items-center justify-center" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-[var(--one-accent)] px-1.5 py-0.5 text-[0.68rem] leading-none font-bold text-[var(--one-on-accent)] tabular-nums">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
