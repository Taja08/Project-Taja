import { Check, Moon, Sun } from 'lucide-react';
import { BottomSheetDialog, OneButton } from '../../components';
import { ACCENT_PRESETS, useTheme, type ThemeMode } from '../../tokens';

export interface AppearanceSheetProps {
  open: boolean;
  onClose: () => void;
}

const SURFACE_OPTIONS: readonly {
  id: ThemeMode;
  label: string;
  caption: string;
  canvasBg: string;
  cardBg: string;
  inkColor: string;
}[] = [
  {
    id: 'light',
    label: 'Light',
    caption: '#F6F6F8 · #FFFFFF',
    canvasBg: '#F6F6F8',
    cardBg: '#FFFFFF',
    inkColor: '#111114',
  },
  {
    id: 'dark',
    label: 'AMOLED Dark',
    caption: '#000000 · #17171A',
    canvasBg: '#000000',
    cardBg: '#17171A',
    inkColor: '#F5F5F7',
  },
];

export function AppearanceSheet({ open, onClose }: AppearanceSheetProps) {
  const { mode, setMode, accent, setAccent, accentPreset } = useTheme();

  return (
    <BottomSheetDialog
      open={open}
      onClose={onClose}
      title="Appearance"
      subtitle="Switch Light or True AMOLED Dark surfaces and accent color live."
      footer={
        <OneButton variant="primary" fullWidth onClick={onClose}>
          Done
        </OneButton>
      }
    >
      <div className="flex flex-col gap-6 pt-1">
        {/* Surface Mode Picker */}
        <div>
          <div className="mb-2.5 text-[0.8125rem] font-semibold tracking-[0.015em] text-[var(--one-text-secondary)]">
            Surface Mode
          </div>
          <div className="grid grid-cols-2 gap-3">
            {SURFACE_OPTIONS.map((option) => {
              const active = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMode(option.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col gap-3 rounded-[20px] border p-3.5 text-left transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
                    active
                      ? 'border-[var(--one-accent)] bg-[var(--one-accent-soft)]'
                      : 'border-[var(--one-divider)] bg-[var(--one-bg-card)] hover:bg-[var(--one-bg-hover)]'
                  }`}
                >
                  {/* Miniature One UI Canvas + Focus Card preview */}
                  <div
                    className="flex h-14 w-full items-end justify-between rounded-[14px] border border-black/10 p-2.5 dark:border-white/10"
                    style={{ backgroundColor: option.canvasBg }}
                  >
                    <div
                      className="flex h-8 w-full items-center justify-between rounded-[9px] px-2.5"
                      style={{ backgroundColor: option.cardBg }}
                    >
                      <span
                        className="h-2 w-10 rounded-full opacity-75"
                        style={{ backgroundColor: option.inkColor }}
                      />
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: accentPreset.hex }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[0.9rem] font-semibold text-[var(--one-text-primary)]">
                        {option.id === 'light' ? (
                          <Sun className="h-3.5 w-3.5 text-[var(--one-accent-text)]" aria-hidden="true" />
                        ) : (
                          <Moon className="h-3.5 w-3.5 text-[var(--one-accent-text)]" aria-hidden="true" />
                        )}
                        {option.label}
                      </div>
                      <div className="mt-0.5 text-[0.73rem] tabular-nums text-[var(--one-text-secondary)]">
                        {option.caption}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Color Swatches */}
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[0.8125rem] font-semibold tracking-[0.015em] text-[var(--one-text-secondary)]">
              Accent Color
            </span>
            <span className="text-[0.78rem] font-semibold tabular-nums text-[var(--one-accent-text)]">
              {accentPreset.label} · {accentPreset.hex}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {ACCENT_PRESETS.map((preset) => {
              const active = accent === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setAccent(preset.id)}
                  aria-pressed={active}
                  className={`flex cursor-pointer flex-col items-center gap-2 rounded-[18px] border px-3 py-3 transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
                    active
                      ? 'border-[var(--one-accent)] bg-[var(--one-accent-soft)]'
                      : 'border-[var(--one-divider)] bg-[var(--one-bg-card)] hover:bg-[var(--one-bg-hover)]'
                  }`}
                >
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full shadow-sm"
                    style={{ backgroundColor: preset.hex }}
                  >
                    {active && <Check className="h-4 w-4 text-white" strokeWidth={2.75} aria-hidden="true" />}
                  </span>
                  <span className="text-[0.8rem] font-semibold text-[var(--one-text-primary)]">
                    {preset.label.replace('One UI ', '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </BottomSheetDialog>
  );
}
