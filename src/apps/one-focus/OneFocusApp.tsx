import {
  Check,
  Flame,
  Moon,
  Palette,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  FocusCard,
  GroupedListRow,
  OneButton,
  OneSlider,
  OneSwitch,
} from '../../components';
import { OneUIShell } from '../../layouts';
import { useTheme } from '../../tokens';
import { AppearanceSheet } from './AppearanceSheet';
import { FocusTimerRing } from './FocusTimerRing';
import { TIMER_PRESETS, useOneFocusStore } from './useOneFocusStore';

export function OneFocusApp() {
  const { mode, setMode, accentPreset } = useTheme();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [taskInput, setTaskInput] = useState('');

  const {
    presetId,
    currentPreset,
    durationMinutes,
    secondsLeft,
    progressRatio,
    isRunning,
    tasks,
    stats,
    settings,
    selectPreset,
    setCustomDuration,
    toggleRunning,
    resetTimer,
    addTask,
    toggleTask,
    deleteTask,
    clearCompletedTasks,
    updateSettings,
  } = useOneFocusStore();

  const openTaskCount = tasks.filter((item) => !item.completed).length;
  const completedTaskCount = tasks.length - openTaskCount;

  const headerSubtitle = isRunning
    ? `${currentPreset.shortLabel} in progress · stay in flow`
    : openTaskCount > 0
      ? `${openTaskCount} focus ${openTaskCount === 1 ? 'task' : 'tasks'} queued for today`
      : 'All caught up · pick a sprint duration below';

  const handleTaskSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!taskInput.trim()) return;
    addTask(taskInput);
    setTaskInput('');
  };

  const sidebar = (
    <>
      {/* Interactive Focus Timer Card */}
      <FocusCard
        title="Focus Timer"
        headerAction={
          <span className="text-[0.78rem] font-semibold text-[var(--one-accent-text)]">
            {currentPreset.shortLabel}
          </span>
        }
        padding="md"
      >
        <div className="flex flex-col gap-5">
          {/* Preset Switcher Pills */}
          <div
            role="group"
            aria-label="Timer presets"
            className="grid grid-cols-3 gap-1.5 rounded-full bg-[var(--one-bg-subtle)] p-1"
          >
            {TIMER_PRESETS.map((preset) => {
              const active = preset.id === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => selectPreset(preset.id)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full px-2.5 py-2 text-[0.78rem] font-semibold transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
                    active
                      ? 'bg-[var(--one-bg-card)] text-[var(--one-accent-text)] shadow-xs'
                      : 'text-[var(--one-text-secondary)] hover:text-[var(--one-text-primary)]'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>

          <FocusTimerRing
            secondsLeft={secondsLeft}
            progressRatio={progressRatio}
            presetLabel={currentPreset.label}
            isRunning={isRunning}
          />

          {/* Primary Controls */}
          <div className="flex items-center gap-2.5">
            <OneButton
              variant="primary"
              size="lg"
              fullWidth
              className="flex-1"
              icon={isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              onClick={toggleRunning}
            >
              {isRunning ? 'Pause' : progressRatio > 0 ? 'Resume' : 'Start Focus'}
            </OneButton>

            <OneButton
              variant="tonal"
              size="lg"
              aria-label="Reset timer"
              icon={<RotateCcw className="h-4 w-4" />}
              onClick={resetTimer}
            >
              Reset
            </OneButton>
          </div>

          {/* Custom Duration Slider */}
          <div className="rounded-[20px] bg-[var(--one-bg-subtle)]/70 px-4 py-3.5">
            <OneSlider
              label="Custom duration"
              valueLabel={`${durationMinutes} min`}
              min={1}
              max={90}
              step={1}
              value={durationMinutes}
              disabled={isRunning}
              onChange={setCustomDuration}
            />
            <p className="mt-1 text-[0.75rem] text-[var(--one-text-secondary)]">
              {isRunning
                ? 'Pause the active session to fine-tune duration.'
                : currentPreset.description}
            </p>
          </div>
        </div>
      </FocusCard>

      {/* Daily Rhythm Summary */}
      <FocusCard title="Daily Rhythm" padding="md">
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-[18px] bg-[var(--one-bg-subtle)]/75 px-2.5 py-3">
            <div className="text-[1.25rem] font-bold tabular-nums text-[var(--one-text-primary)]">
              {stats.sessionsCompleted}
            </div>
            <div className="mt-0.5 text-[0.73rem] font-medium text-[var(--one-text-secondary)]">
              Sprints
            </div>
          </div>

          <div className="rounded-[18px] bg-[var(--one-bg-subtle)]/75 px-2.5 py-3">
            <div className="text-[1.25rem] font-bold tabular-nums text-[var(--one-accent-text)]">
              {stats.totalFocusMinutes}m
            </div>
            <div className="mt-0.5 text-[0.73rem] font-medium text-[var(--one-text-secondary)]">
              Focused
            </div>
          </div>

          <div className="rounded-[18px] bg-[var(--one-bg-subtle)]/75 px-2.5 py-3">
            <div className="text-[1.25rem] font-bold tabular-nums text-[var(--one-text-primary)]">
              {openTaskCount}
            </div>
            <div className="mt-0.5 text-[0.73rem] font-medium text-[var(--one-text-secondary)]">
              To Do
            </div>
          </div>
        </div>
      </FocusCard>
    </>
  );

  return (
    <OneUIShell
      title="One Focus"
      subtitle={headerSubtitle}
      badge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--one-accent-soft)] px-3 py-1 text-[0.76rem] font-semibold text-[var(--one-accent-text)]">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          One UI Routine Studio
        </span>
      }
      headerActions={
        <OneButton
          variant="tonal"
          size="sm"
          icon={<Palette className="h-4 w-4" />}
          onClick={() => setSheetOpen(true)}
        >
          Appearance
        </OneButton>
      }
      sidebar={sidebar}
    >
      {/* Persistent Focus Tasks */}
      <FocusCard
        title="Focus Tasks"
        headerAction={
          completedTaskCount > 0 ? (
            <button
              type="button"
              onClick={clearCompletedTasks}
              className="cursor-pointer rounded-full px-2.5 py-1 text-[0.78rem] font-semibold text-[var(--one-accent-text)] transition-colors hover:bg-[var(--one-accent-soft)]"
            >
              Clear done ({completedTaskCount})
            </button>
          ) : (
            <span className="text-[0.78rem] font-medium tabular-nums text-[var(--one-text-tertiary)]">
              {tasks.length} total
            </span>
          )
        }
        footer="Tasks and preferences persist automatically in localStorage."
        padding="none"
      >
        {/* Add Task Input Bar */}
        <form
          onSubmit={handleTaskSubmit}
          className="flex items-center gap-2.5 border-b border-[var(--one-divider)] px-5 py-4"
        >
          <input
            type="text"
            value={taskInput}
            onChange={(event) => setTaskInput(event.target.value)}
            placeholder="Add a focus task for this sprint..."
            aria-label="New focus task"
            className="h-11 min-w-0 flex-1 rounded-full bg-[var(--one-bg-subtle)] px-4 text-[0.92rem] text-[var(--one-text-primary)] placeholder:text-[var(--one-text-tertiary)] focus:outline-2 focus:outline-[var(--one-accent)]"
          />
          <OneButton
            type="submit"
            variant="primary"
            size="md"
            disabled={!taskInput.trim()}
            icon={<Plus className="h-4 w-4" />}
          >
            Add
          </OneButton>
        </form>

        {/* Task List */}
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--one-accent-soft)] text-[var(--one-accent-text)]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="text-[0.98rem] font-semibold text-[var(--one-text-primary)]">
              No focus tasks yet
            </div>
            <p className="mt-1 max-w-xs text-[0.83rem] text-[var(--one-text-secondary)]">
              Capture one clear objective above, set your timer, and enter deep work.
            </p>
          </div>
        ) : (
          <div data-one-grouped-list="">
            {tasks.map((task) => (
              <div key={task.id} data-one-grouped-row="" className="relative">
                <div className="flex items-center gap-3.5 px-5 py-3.5 transition-colors hover:bg-[var(--one-bg-hover)]">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={task.completed}
                    aria-label={
                      task.completed
                        ? `Mark "${task.title}" as incomplete`
                        : `Mark "${task.title}" as complete`
                    }
                    onClick={() => toggleTask(task.id)}
                    className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] active:scale-[0.88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--one-accent)] ${
                      task.completed
                        ? 'border-[var(--one-accent)] bg-[var(--one-accent)] text-[var(--one-on-accent)]'
                        : 'border-[var(--one-text-tertiary)]/55 bg-transparent hover:border-[var(--one-accent)]'
                    }`}
                  >
                    {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="min-w-0 flex-1 cursor-pointer text-left"
                  >
                    <div
                      className={`text-[0.94rem] leading-snug font-medium transition-colors ${
                        task.completed
                          ? 'text-[var(--one-text-tertiary)] line-through'
                          : 'text-[var(--one-text-primary)]'
                      }`}
                    >
                      {task.title}
                    </div>
                  </button>

                  {task.tag && (
                    <span className="hidden rounded-full bg-[var(--one-bg-subtle)] px-2.5 py-0.5 text-[0.72rem] font-semibold text-[var(--one-text-secondary)] sm:inline-flex">
                      {task.tag}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete task "${task.title}"`}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--one-text-tertiary)] transition-all duration-[var(--one-duration-fast)] ease-[var(--one-ease-spring)] hover:bg-[var(--one-danger-soft)] hover:text-[var(--one-danger)] active:scale-[0.9] focus-visible:outline-2 focus-visible:outline-[var(--one-accent)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Inset divider aligned with task title */}
                <div
                  data-one-row-divider=""
                  aria-hidden="true"
                  className="mr-5 ml-[58px] h-px bg-[var(--one-divider)]"
                />
              </div>
            ))}
          </div>
        )}
      </FocusCard>

      {/* Quick Routine & Appearance Controls */}
      <FocusCard title="Routine & Surface Preferences" padding="none" grouped>
        <GroupedListRow
          title="Completion Chime"
          subtitle="Play a soft two-tone chime when a sprint finishes"
          leading={<Volume2 className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={settings.soundEnabled}
              onChange={(checked) => updateSettings({ soundEnabled: checked })}
              ariaLabel="Completion Chime"
            />
          }
        />

        <GroupedListRow
          title="Auto-Switch to Break"
          subtitle="Queue a 5-minute break automatically after Focus or Deep Work"
          leading={<Zap className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={settings.autoSwitchBreak}
              onChange={(checked) => updateSettings({ autoSwitchBreak: checked })}
              ariaLabel="Auto-Switch to Break"
            />
          }
        />

        <GroupedListRow
          title="True AMOLED Dark Mode"
          subtitle="Pure #000000 canvas with #17171A elevated Focus Cards"
          leading={<Moon className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <OneSwitch
              checked={mode === 'dark'}
              onChange={(checked) => setMode(checked ? 'dark' : 'light')}
              ariaLabel="True AMOLED Dark Mode"
            />
          }
        />

        <GroupedListRow
          title="Quick Appearance Sheet"
          subtitle="Switch surface palette and live accent color"
          leading={<Palette className="h-4 w-4 text-[var(--one-accent-text)]" />}
          trailing={
            <span className="flex items-center gap-2 text-[0.82rem] font-semibold text-[var(--one-text-secondary)]">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: accentPreset.hex }}
              />
              {accentPreset.label.replace('One UI ', '')}
            </span>
          }
          chevron
          onClick={() => setSheetOpen(true)}
        />
      </FocusCard>

      <AppearanceSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </OneUIShell>
  );
}
