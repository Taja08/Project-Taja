import {
  Bell,
  CheckCircle2,
  Compass,
  Layers,
  Lock,
  Moon,
  Palette,
  Shield,
  Sliders,
  Sparkles,
  Trash2,
  Wifi,
} from 'lucide-react';
import { useState } from 'react';
import { AppearanceSheet } from '../apps/one-focus';
import {
  BottomSheetDialog,
  FocusCard,
  GroupedListRow,
  OneButton,
  OneSlider,
  OneSwitch,
} from '../components';
import { OneUIShell } from '../layouts';
import { ACCENT_PRESETS, ONE_UI_TOKENS, useTheme } from '../tokens';

export function ComponentsPlayground() {
  const { mode, setMode, accent, setAccent, accentPreset } = useTheme();
  const [collapseProgress, setCollapseProgress] = useState(0);

  // Interactive component states
  const [buttonsDisabled, setButtonsDisabled] = useState(false);
  const [buttonsLoading, setButtonsLoading] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [reachabilityEnabled, setReachabilityEnabled] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(false);

  const [brightness, setBrightness] = useState(72);
  const [hapticStrength, setHapticStrength] = useState(50);

  const [lastRowAction, setLastRowAction] = useState('Tap any row below to inspect interaction');

  // Dialog states
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [actionSheetOpen, setActionSheetOpen] = useState(false);

  const surfaceTokens =
    mode === 'dark'
      ? [
          { name: 'AMOLED Canvas', token: '--one-bg-canvas', hex: ONE_UI_TOKENS.colors.dark.canvas },
          { name: 'Focus Card', token: '--one-bg-card', hex: ONE_UI_TOKENS.colors.dark.card },
          { name: 'Subtle Surface', token: '--one-bg-subtle', hex: ONE_UI_TOKENS.colors.dark.subtle },
          { name: 'Primary Ink', token: '--one-text-primary', hex: ONE_UI_TOKENS.colors.dark.textPrimary },
          { name: 'Accent Primary', token: '--one-accent', hex: accentPreset.hex },
          { name: 'Accent Text', token: '--one-accent-text', hex: accentPreset.darkTextHex },
        ]
      : [
          { name: 'Light Canvas', token: '--one-bg-canvas', hex: ONE_UI_TOKENS.colors.light.canvas },
          { name: 'Focus Card', token: '--one-bg-card', hex: ONE_UI_TOKENS.colors.light.card },
          { name: 'Subtle Surface', token: '--one-bg-subtle', hex: ONE_UI_TOKENS.colors.light.subtle },
          { name: 'Primary Ink', token: '--one-text-primary', hex: ONE_UI_TOKENS.colors.light.textPrimary },
          { name: 'Accent Primary', token: '--one-accent', hex: accentPreset.hex },
          { name: 'Secondary Ink', token: '--one-text-secondary', hex: ONE_UI_TOKENS.colors.light.textSecondary },
        ];

  const sidebar = (
    <>
      <FocusCard title="Live Theme Studio" padding="md">
        <div className="flex flex-col gap-4">
          <OneSwitch
            label="AMOLED Dark Mode"
            description={mode === 'dark' ? 'Canvas #000000 active' : 'Canvas #F6F6F8 active'}
            checked={mode === 'dark'}
            onChange={(checked) => setMode(checked ? 'dark' : 'light')}
          />

          <div className="h-px bg-[var(--one-divider)]" aria-hidden="true" />

          <div>
            <div className="mb-2 flex items-center justify-between text-[0.82rem] font-semibold text-[var(--one-text-secondary)]">
              <span>Accent Token</span>
              <span className="tabular-nums text-[var(--one-accent-text)]">{accentPreset.hex}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ACCENT_PRESETS.map((preset) => {
                const active = accent === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccent(preset.id)}
                    aria-pressed={active}
                    className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-[0.82rem] font-semibold transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-[var(--one-accent)] ${
                      active
                        ? 'border-[var(--one-accent)] bg-[var(--one-accent-soft)] text-[var(--one-accent-text)]'
                        : 'border-[var(--one-divider)] bg-[var(--one-bg-subtle)]/65 text-[var(--one-text-primary)] hover:bg-[var(--one-bg-hover)]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span className="truncate">{preset.label.replace('One UI ', '')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <OneButton
            variant="tonal"
            fullWidth
            icon={<Palette className="h-4 w-4" />}
            onClick={() => setAppearanceOpen(true)}
          >
            Open Appearance Sheet
          </OneButton>
        </div>
      </FocusCard>

      <FocusCard
        title="CollapsibleHeader Telemetry"
        footer="Scroll the page to observe the Viewing Area transition into the sticky frosted top bar."
        padding="md"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-[0.85rem] font-medium">
            <span className="text-[var(--one-text-secondary)]">Collapse progress</span>
            <span className="font-bold tabular-nums text-[var(--one-accent-text)]">
              {Math.round(collapseProgress * 100)}%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--one-bg-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--one-accent)] transition-[width] duration-75"
              style={{ width: `${Math.round(collapseProgress * 100)}%` }}
            />
          </div>

          <div className="mt-1 grid grid-cols-2 gap-2 text-[0.76rem]">
            <div className="rounded-[14px] bg-[var(--one-bg-subtle)]/75 px-3 py-2">
              <div className="text-[var(--one-text-tertiary)]">Card Radius</div>
              <div className="font-semibold tabular-nums text-[var(--one-text-primary)]">
                {ONE_UI_TOKENS.radii.card}
              </div>
            </div>
            <div className="rounded-[14px] bg-[var(--one-bg-subtle)]/75 px-3 py-2">
              <div className="text-[var(--one-text-tertiary)]">Glass Blur</div>
              <div className="font-semibold tabular-nums text-[var(--one-text-primary)]">
                {ONE_UI_TOKENS.blur.nav}
              </div>
            </div>
          </div>
        </div>
      </FocusCard>
    </>
  );

  return (
    <OneUIShell
      title="Components"
      subtitle="Interactive One UI primitives, tokens & adaptive surfaces"
      badge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--one-accent-soft)] px-3 py-1 text-[0.76rem] font-semibold text-[var(--one-accent-text)]">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          Design System Playground · v0.1.0
        </span>
      }
      headerActions={
        <OneButton
          variant="tonal"
          size="sm"
          icon={<Palette className="h-4 w-4" />}
          onClick={() => setAppearanceOpen(true)}
        >
          Theme
        </OneButton>
      }
      sidebar={sidebar}
      onCollapseProgress={setCollapseProgress}
    >
      {/* 1. OneButton Playground */}
      <FocusCard
        title="OneButton — Pill Variants & Press Feedback"
        headerAction={
          <span className="rounded-full bg-[var(--one-accent-soft)] px-2.5 py-0.5 text-[0.75rem] font-semibold tabular-nums text-[var(--one-accent-text)]">
            {tapCount} {tapCount === 1 ? 'tap' : 'taps'}
          </span>
        }
        padding="md"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <OneButton
              variant="primary"
              disabled={buttonsDisabled}
              loading={buttonsLoading}
              icon={<Sparkles className="h-4 w-4" />}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Primary Action
            </OneButton>

            <OneButton
              variant="tonal"
              disabled={buttonsDisabled}
              loading={buttonsLoading}
              icon={<Compass className="h-4 w-4" />}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Tonal Action
            </OneButton>

            <OneButton
              variant="ghost"
              disabled={buttonsDisabled}
              loading={buttonsLoading}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Ghost Action
            </OneButton>

            <OneButton
              variant="tonal"
              tone="danger"
              disabled={buttonsDisabled}
              loading={buttonsLoading}
              icon={<Trash2 className="h-4 w-4" />}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Destructive
            </OneButton>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[var(--one-divider)] pt-4">
            <OneButton
              variant="primary"
              size="sm"
              disabled={buttonsDisabled}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Small
            </OneButton>
            <OneButton
              variant="tonal"
              size="md"
              disabled={buttonsDisabled}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Medium
            </OneButton>
            <OneButton
              variant="primary"
              size="lg"
              disabled={buttonsDisabled}
              onClick={() => setTapCount((c) => c + 1)}
            >
              Large CTA
            </OneButton>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-[20px] bg-[var(--one-bg-subtle)]/70 p-4 sm:grid-cols-2">
            <OneSwitch
              label="Loading state"
              checked={buttonsLoading}
              onChange={setButtonsLoading}
            />
            <OneSwitch
              label="Disabled state"
              checked={buttonsDisabled}
              onChange={setButtonsDisabled}
            />
          </div>
        </div>
      </FocusCard>

      {/* 2. Selection Controls: OneSwitch & OneSlider */}
      <FocusCard title="OneSwitch & OneSlider — Tactile Controls" padding="none" grouped>
        <GroupedListRow
          title="Wi-Fi Auto-Reconnect"
          subtitle={wifiEnabled ? 'Connected · Preferred 6 GHz network' : 'Disconnected'}
          leading={<Wifi className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={wifiEnabled}
              onChange={setWifiEnabled}
              ariaLabel="Wi-Fi Auto-Reconnect"
            />
          }
        />

        <GroupedListRow
          title="One-Handed Interaction Area"
          subtitle="Keep controls anchored in the lower two-thirds"
          leading={<Sliders className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={reachabilityEnabled}
              onChange={setReachabilityEnabled}
              ariaLabel="One-Handed Interaction Area"
            />
          }
        />

        <GroupedListRow
          title="Enhanced Haptic Simulation"
          subtitle="Pair subtle scale feedback with spring easing"
          leading={<Bell className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={hapticsEnabled}
              onChange={setHapticsEnabled}
              ariaLabel="Enhanced Haptic Simulation"
            />
          }
        />

        <div className="border-t border-[var(--one-divider)] px-5 py-5">
          <div className="flex flex-col gap-5">
            <OneSlider
              label="Adaptive Display Brightness"
              valueLabel={`${brightness}%`}
              min={10}
              max={100}
              value={brightness}
              onChange={setBrightness}
              showRangeLabels
            />

            <OneSlider
              label="Feedback Step Level"
              valueLabel={`Level ${hapticStrength / 25 + 1}`}
              min={0}
              max={100}
              step={25}
              value={hapticStrength}
              onChange={setHapticStrength}
            />
          </div>
        </div>
      </FocusCard>

      {/* 3. GroupedListRow & Inset Dividers */}
      <FocusCard
        title="FocusCard & GroupedListRow — Inset Dividers"
        footer={`Last interaction: ${lastRowAction}`}
        padding="none"
        grouped
      >
        <GroupedListRow
          title="Security & Privacy Vault"
          subtitle="Zero external analytics · localStorage persistence only"
          leading={<Shield className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <span className="rounded-full bg-[var(--one-success-soft)] px-2.5 py-0.5 text-[0.74rem] font-semibold text-[var(--one-success)]">
              Protected
            </span>
          }
          chevron
          onClick={() => setLastRowAction('Opened Security & Privacy Vault')}
        />

        <GroupedListRow
          title="Biometric Lock"
          subtitle="Instant verification on sensitive sheets"
          leading={<Lock className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={<span className="text-[0.82rem] text-[var(--one-text-secondary)]">Enabled</span>}
          chevron
          onClick={() => setLastRowAction('Toggled Biometric Lock preferences')}
        />

        <GroupedListRow
          title="Dark Surface Optimization"
          subtitle="OLED pixel-off #000000 canvas in Dark Mode"
          leading={<Moon className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <span className="text-[0.82rem] text-[var(--one-text-secondary)]">
              {mode === 'dark' ? 'Active' : 'Standby'}
            </span>
          }
          chevron
          onClick={() => setLastRowAction('Inspected Dark Surface Optimization')}
        />

        <GroupedListRow
          title="Reset Playground Telemetry"
          subtitle="Demonstrates semantic destructive row styling"
          leading={<Trash2 className="h-4 w-4 text-[var(--one-danger)]" />}
          destructive
          onClick={() => {
            setTapCount(0);
            setLastRowAction('Reset tap counter to 0');
          }}
        />
      </FocusCard>

      {/* 4. BottomSheetDialog Showcase */}
      <FocusCard
        title="BottomSheetDialog — Frosted Sheets & Centered Modals"
        footer="On mobile, sheets dock cleanly to the bottom edge for thumb reach; on tablet & desktop they center gracefully."
        padding="md"
      >
        <div className="flex flex-wrap gap-3">
          <OneButton variant="primary" onClick={() => setConfirmDialogOpen(true)}>
            Confirmation Sheet
          </OneButton>

          <OneButton variant="tonal" onClick={() => setActionSheetOpen(true)}>
            Quick Action Sheet
          </OneButton>

          <OneButton variant="ghost" onClick={() => setAppearanceOpen(true)}>
            Appearance Sheet
          </OneButton>
        </div>
      </FocusCard>

      {/* 5. Color & Surface Tokens */}
      <FocusCard title="Color & Surface Tokens — Live Swatches" padding="md">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {surfaceTokens.map((swatch) => (
            <div
              key={swatch.token}
              className="flex items-center gap-3 rounded-[18px] border border-[var(--one-divider)] bg-[var(--one-bg-subtle)]/45 p-3"
            >
              <span
                className="h-9 w-9 shrink-0 rounded-[12px] border border-black/10 dark:border-white/15"
                style={{ backgroundColor: `var(${swatch.token})` }}
              />
              <div className="min-w-0">
                <div className="truncate text-[0.83rem] font-semibold text-[var(--one-text-primary)]">
                  {swatch.name}
                </div>
                <div className="truncate font-mono text-[0.72rem] text-[var(--one-text-secondary)]">
                  {swatch.hex}
                </div>
              </div>
            </div>
          ))}
        </div>
      </FocusCard>

      {/* 6. Typography Scale */}
      <FocusCard title="Typography Scale & Motion Curve" padding="md">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1 border-b border-[var(--one-divider)] pb-3">
            <span className="text-[0.72rem] font-semibold tracking-[0.06em] uppercase text-[var(--one-accent-text)]">
              Display Hero · 700
            </span>
            <div className="text-[2rem] leading-tight font-bold tracking-[-0.03em]">
              Viewing Area Title
            </div>
          </div>

          <div className="flex flex-col gap-1 border-b border-[var(--one-divider)] pb-3">
            <span className="text-[0.72rem] font-semibold tracking-[0.06em] uppercase text-[var(--one-text-tertiary)]">
              Section Headline · 700
            </span>
            <div className="text-[1.35rem] leading-snug font-bold tracking-[-0.02em]">
              Ergonomic Focus Blocks
            </div>
          </div>

          <div className="flex flex-col gap-1 border-b border-[var(--one-divider)] pb-3">
            <span className="text-[0.72rem] font-semibold tracking-[0.06em] uppercase text-[var(--one-text-tertiary)]">
              Body Copy · 400
            </span>
            <p className="text-[0.94rem] leading-relaxed text-[var(--one-text-secondary)]">
              Consistent 26px Focus Cards paired with spring physics ({ONE_UI_TOKENS.motion.easing}) keep dense workflows calm and effortless to reach.
            </p>
          </div>

          <div className="flex items-center justify-between text-[0.8rem] text-[var(--one-text-tertiary)]">
            <span>Easing Curve</span>
            <code className="rounded-md bg-[var(--one-bg-subtle)] px-2 py-0.5 font-mono text-[var(--one-text-primary)]">
              {ONE_UI_TOKENS.motion.easing}
            </code>
          </div>
        </div>
      </FocusCard>

      {/* Dialog Instances */}
      <AppearanceSheet open={appearanceOpen} onClose={() => setAppearanceOpen(false)} />

      <BottomSheetDialog
        open={confirmDialogOpen}
        onClose={() => setConfirmDialogOpen(false)}
        title="Confirm Action"
        subtitle="BottomSheetDialog adapts automatically between bottom-anchored mobile reach and centered desktop modal."
        footer={
          <div className="grid grid-cols-2 gap-3">
            <OneButton variant="tonal" onClick={() => setConfirmDialogOpen(false)}>
              Cancel
            </OneButton>
            <OneButton
              variant="primary"
              onClick={() => {
                setLastRowAction('Confirmed action via BottomSheetDialog');
                setConfirmDialogOpen(false);
              }}
            >
              Confirm
            </OneButton>
          </div>
        }
      >
        <div className="rounded-[20px] bg-[var(--one-bg-subtle)]/80 p-4 text-[0.9rem] leading-relaxed text-[var(--one-text-secondary)]">
          Press <kbd className="rounded bg-[var(--one-bg-card)] px-1.5 py-0.5 font-mono text-[0.8rem] text-[var(--one-text-primary)]">Esc</kbd> or tap outside the frosted sheet to dismiss smoothly.
        </div>
      </BottomSheetDialog>

      <BottomSheetDialog
        open={actionSheetOpen}
        onClose={() => setActionSheetOpen(false)}
        title="Quick Actions"
        subtitle="Grouped actions inside a frosted One UI sheet."
      >
        <div data-one-grouped-list="" className="-mx-2 overflow-hidden rounded-[22px] bg-[var(--one-bg-card)]">
          <GroupedListRow
            title="Duplicate Preset"
            subtitle="Create a copy of your active token setup"
            leading={<CheckCircle2 className="h-4 w-4 text-[var(--one-accent-text)]" />}
            chevron
            onClick={() => {
              setLastRowAction('Triggered Duplicate Preset from sheet');
              setActionSheetOpen(false);
            }}
          />
          <GroupedListRow
            title="Open Theme Customizer"
            subtitle="Switch Light / AMOLED Dark & Accent color"
            leading={<Palette className="h-4 w-4 text-[var(--one-accent-text)]" />}
            chevron
            onClick={() => {
              setActionSheetOpen(false);
              setAppearanceOpen(true);
            }}
          />
        </div>
      </BottomSheetDialog>
    </OneUIShell>
  );
}
