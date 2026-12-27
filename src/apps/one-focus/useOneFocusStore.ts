import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { FocusSettings, FocusStats, FocusTask, TimerPreset, TimerPresetId } from './types';

export const TIMER_PRESETS: readonly TimerPreset[] = [
  {
    id: 'focus',
    label: '25 min Focus',
    shortLabel: 'Focus',
    defaultMinutes: 25,
    description: 'Balanced sprint for clear execution',
  },
  {
    id: 'break',
    label: '5 min Break',
    shortLabel: 'Break',
    defaultMinutes: 5,
    description: 'Brief reset away from your screen',
  },
  {
    id: 'deep',
    label: '45 min Deep Work',
    shortLabel: 'Deep Work',
    defaultMinutes: 45,
    description: 'Extended uninterrupted flow block',
  },
] as const;

const TASKS_STORAGE_KEY = 'project-taja.one-focus.tasks';
const INIT_STORAGE_KEY = 'project-taja.one-focus.initialized';
const STATS_STORAGE_KEY = 'project-taja.one-focus.stats';
const SETTINGS_STORAGE_KEY = 'project-taja.one-focus.settings';

const STARTER_TASKS: FocusTask[] = [
  {
    id: 'starter-1',
    title: 'Review One UI spacing & 26px card geometry',
    completed: true,
    createdAt: 1,
    tag: 'Design',
  },
  {
    id: 'starter-2',
    title: 'Run a 25-minute uninterrupted focus block',
    completed: false,
    createdAt: 2,
    tag: 'Deep Work',
  },
  {
    id: 'starter-3',
    title: 'Test AMOLED Dark Mode & custom accent tokens',
    completed: false,
    createdAt: 3,
    tag: 'Routine',
  },
];

function readStoredTasks(): FocusTask[] {
  if (typeof window === 'undefined') return STARTER_TASKS;
  try {
    const initialized = window.localStorage.getItem(INIT_STORAGE_KEY);
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (!initialized && !raw) {
      window.localStorage.setItem(INIT_STORAGE_KEY, '1');
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(STARTER_TASKS));
      return STARTER_TASKS;
    }
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return STARTER_TASKS;
  }
}

function readStoredStats(): FocusStats {
  if (typeof window === 'undefined') return { sessionsCompleted: 0, totalFocusMinutes: 0 };
  try {
    const raw = window.localStorage.getItem(STATS_STORAGE_KEY);
    if (!raw) return { sessionsCompleted: 0, totalFocusMinutes: 0 };
    const parsed = JSON.parse(raw) as Partial<FocusStats>;
    return {
      sessionsCompleted: typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
      totalFocusMinutes: typeof parsed.totalFocusMinutes === 'number' ? parsed.totalFocusMinutes : 0,
    };
  } catch {
    return { sessionsCompleted: 0, totalFocusMinutes: 0 };
  }
}

function readStoredSettings(): FocusSettings {
  if (typeof window === 'undefined') return { soundEnabled: true, autoSwitchBreak: true };
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { soundEnabled: true, autoSwitchBreak: true };
    const parsed = JSON.parse(raw) as Partial<FocusSettings>;
    return {
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      autoSwitchBreak: typeof parsed.autoSwitchBreak === 'boolean' ? parsed.autoSwitchBreak : true,
    };
  } catch {
    return { soundEnabled: true, autoSwitchBreak: true };
  }
}

/** Plays a soft two-note Web Audio chime when a timer completes without external assets. */
function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const notes = [587.33, 880]; // D5 -> A5 gentle fifth interval
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.7);
    });

    window.setTimeout(() => {
      void ctx.close();
    }, 1200);
  } catch {
    // Ignore audio context blocks when autoplay/audio hardware is unavailable.
  }
}

export function useOneFocusStore() {
  const [presetId, setPresetId] = useState<TimerPresetId>('focus');
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const [tasks, setTasks] = useState<FocusTask[]>(readStoredTasks);
  const [stats, setStats] = useState<FocusStats>(readStoredStats);
  const [settings, setSettings] = useState<FocusSettings>(readStoredSettings);

  const durationMinutesRef = useRef(durationMinutes);
  const secondsLeftRef = useRef(secondsLeft);
  const presetIdRef = useRef(presetId);
  const settingsRef = useRef(settings);

  useEffect(() => {
    durationMinutesRef.current = durationMinutes;
  }, [durationMinutes]);

  useEffect(() => {
    secondsLeftRef.current = secondsLeft;
  }, [secondsLeft]);

  useEffect(() => {
    presetIdRef.current = presetId;
  }, [presetId]);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INIT_STORAGE_KEY, '1');
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage persistence errors.
    }
  }, [tasks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage persistence errors.
    }
  }, [stats]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage persistence errors.
    }
  }, [settings]);

  const handleTimerCompleted = useCallback(() => {
    const activePreset = presetIdRef.current;
    const completedMins = durationMinutesRef.current;
    const activeSettings = settingsRef.current;

    setIsRunning(false);
    if (activeSettings.soundEnabled) {
      playCompletionChime();
    }

    if (activePreset !== 'break') {
      setStats((prev) => ({
        sessionsCompleted: prev.sessionsCompleted + 1,
        totalFocusMinutes: prev.totalFocusMinutes + completedMins,
      }));

      if (activeSettings.autoSwitchBreak) {
        setPresetId('break');
        setDurationMinutes(5);
        setSecondsLeft(5 * 60);
        return;
      }
    }

    setSecondsLeft(completedMins * 60);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const targetEndTime = Date.now() + secondsLeftRef.current * 1000;
    let completed = false;

    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((targetEndTime - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining <= 0 && !completed) {
        completed = true;
        window.clearInterval(timer);
        handleTimerCompleted();
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isRunning, handleTimerCompleted]);

  const selectPreset = useCallback((id: TimerPresetId) => {
    const preset = TIMER_PRESETS.find((item) => item.id === id) ?? TIMER_PRESETS[0];
    setIsRunning(false);
    setPresetId(preset.id);
    setDurationMinutes(preset.defaultMinutes);
    setSecondsLeft(preset.defaultMinutes * 60);
  }, []);

  const setCustomDuration = useCallback(
    (minutes: number) => {
      if (isRunning) return;
      const clamped = Math.max(1, Math.min(90, Math.round(minutes)));
      setDurationMinutes(clamped);
      setSecondsLeft(clamped * 60);
    },
    [isRunning]
  );

  const toggleRunning = useCallback(() => {
    setSecondsLeft((prev) => (prev <= 0 ? durationMinutesRef.current * 60 : prev));
    setIsRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(durationMinutesRef.current * 60);
  }, []);

  const addTask = useCallback((title: string, tag?: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const nextTask: FocusTask = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
      tag,
    };
    setTasks((prev) => [nextTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const clearCompletedTasks = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }, []);

  const updateSettings = useCallback((patch: Partial<FocusSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const currentPreset = useMemo(
    () => TIMER_PRESETS.find((item) => item.id === presetId) ?? TIMER_PRESETS[0],
    [presetId]
  );

  const totalSeconds = durationMinutes * 60;
  const progressRatio = totalSeconds > 0 ? Math.min(1, Math.max(0, 1 - secondsLeft / totalSeconds)) : 0;

  return {
    presetId,
    currentPreset,
    durationMinutes,
    secondsLeft,
    totalSeconds,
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
  };
}
