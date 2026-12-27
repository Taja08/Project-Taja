export type TimerPresetId = 'focus' | 'break' | 'deep';

export interface TimerPreset {
  id: TimerPresetId;
  label: string;
  shortLabel: string;
  defaultMinutes: number;
  description: string;
}

export interface FocusTask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  tag?: string;
}

export interface FocusStats {
  sessionsCompleted: number;
  totalFocusMinutes: number;
}

export interface FocusSettings {
  soundEnabled: boolean;
  autoSwitchBreak: boolean;
}
