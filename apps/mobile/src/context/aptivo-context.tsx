import React, { createContext, use, useState } from 'react';

export interface DailyMission {
  id: string;
  title: string;
  subject: 'Math' | 'Reading & Writing' | 'Vocabulary';
  current: number;
  target: number;
  xpReward: number;
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  symbol: string;
  unlocked: boolean;
  progress: number;
  target: number;
}

export interface VocabWord {
  id: string;
  word: string;
  partOfSpeech: string;
  phonetic: string;
  definition: string;
  example: string;
  mastered: boolean;
  difficult: boolean;
}

interface AptivoContextValue {
  studentName: string;
  streakDays: number;
  xp: number;
  level: number;
  xpToNextLevel: number;
  dailyGoalMinutes: number;
  minutesStudiedToday: number;
  missions: DailyMission[];
  achievements: Achievement[];
  vocabWords: VocabWord[];
  remindersEnabled: boolean;
  completeQuestion: (subject: 'Math' | 'Reading & Writing', correct: boolean) => void;
  reviewVocabWord: (id: string, mastered: boolean) => void;
  setDailyGoalMinutes: (minutes: number) => void;
  setRemindersEnabled: (enabled: boolean) => void;
}

const INITIAL_MISSIONS: DailyMission[] = [
  {
    id: 'm1',
    title: 'Solve 5 Algebra problems',
    subject: 'Math',
    current: 3,
    target: 5,
    xpReward: 40,
    completed: false,
  },
  {
    id: 'm2',
    title: 'Complete 3 Reading passages',
    subject: 'Reading & Writing',
    current: 1,
    target: 3,
    xpReward: 35,
    completed: false,
  },
  {
    id: 'm3',
    title: 'Review 5 SAT Vocabulary words',
    subject: 'Vocabulary',
    current: 2,
    target: 5,
    xpReward: 25,
    completed: false,
  },
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'First Steps',
    description: 'Complete your first SAT practice session',
    symbol: 'flame.fill',
    unlocked: true,
    progress: 1,
    target: 1,
  },
  {
    id: 'a2',
    title: '7-Day Scholar',
    description: 'Maintain a 7-day study streak',
    symbol: 'calendar.badge.checkmark',
    unlocked: false,
    progress: 5,
    target: 7,
  },
  {
    id: 'a3',
    title: 'Wordsmith',
    description: 'Master 25 SAT vocabulary words',
    symbol: 'text.book.closed.fill',
    unlocked: false,
    progress: 12,
    target: 25,
  },
  {
    id: 'a4',
    title: 'Math Tactician',
    description: 'Reach 85% accuracy in Algebra',
    symbol: 'function',
    unlocked: true,
    progress: 1,
    target: 1,
  },
];

const INITIAL_VOCAB: VocabWord[] = [
  {
    id: 'v1',
    word: 'Ubiquitous',
    partOfSpeech: 'adjective',
    phonetic: '/juːˈbɪk.wɪ.təs/',
    definition: 'Present, appearing, or found everywhere.',
    example: 'Mobile phones have become ubiquitous across Addis Ababa.',
    mastered: false,
    difficult: false,
  },
  {
    id: 'v2',
    word: 'Pragmatic',
    partOfSpeech: 'adjective',
    phonetic: '/præɡˈmæt.ɪk/',
    definition: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
    example: 'She took a pragmatic approach to preparing for the digital SAT.',
    mastered: false,
    difficult: false,
  },
  {
    id: 'v3',
    word: 'Ephemeral',
    partOfSpeech: 'adjective',
    phonetic: '/ɪˈfɛm.ər.əl/',
    definition: 'Lasting for a very short time.',
    example: 'The morning mist over the highlands was ephemeral.',
    mastered: false,
    difficult: false,
  },
  {
    id: 'v4',
    word: 'Corroborate',
    partOfSpeech: 'verb',
    phonetic: '/kəˈrɒb.ə.reɪt/',
    definition: 'Confirm or give support to a statement, theory, or finding.',
    example: 'The experiment results corroborate the researcher’s initial hypothesis.',
    mastered: false,
    difficult: false,
  },
];

const AptivoContext = createContext<AptivoContextValue | null>(null);

export function AptivoProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXp] = useState(420);
  const [streakDays] = useState(5);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(20);
  const [minutesStudiedToday, setMinutesStudiedToday] = useState(12);
  const [missions, setMissions] = useState<DailyMission[]>(INITIAL_MISSIONS);
  const [achievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [vocabWords, setVocabWords] = useState<VocabWord[]>(INITIAL_VOCAB);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  const level = Math.floor(xp / 200) + 1;
  const xpToNextLevel = 200 - (xp % 200);

  const completeQuestion = (subject: 'Math' | 'Reading & Writing', correct: boolean) => {
    const earned = correct ? 15 : 5;
    setXp((prev) => prev + earned);
    setMinutesStudiedToday((prev) => Math.min(prev + 2, 120));

    setMissions((prev) =>
      prev.map((m) => {
        if (m.subject !== subject || m.completed) return m;
        const next = Math.min(m.current + 1, m.target);
        const completed = next >= m.target;
        if (completed && !m.completed) {
          setXp((curr) => curr + m.xpReward);
        }
        return { ...m, current: next, completed };
      })
    );
  };

  const reviewVocabWord = (id: string, mastered: boolean) => {
    setXp((prev) => prev + (mastered ? 10 : 5));
    setVocabWords((prev) =>
      prev.map((w) => (w.id === id ? { ...w, mastered, difficult: !mastered } : w))
    );
    setMissions((prev) =>
      prev.map((m) => {
        if (m.subject !== 'Vocabulary' || m.completed) return m;
        const next = Math.min(m.current + 1, m.target);
        const completed = next >= m.target;
        if (completed && !m.completed) {
          setXp((curr) => curr + m.xpReward);
        }
        return { ...m, current: next, completed };
      })
    );
  };

  return (
    <AptivoContext
      value={{
        studentName: 'Dawit',
        streakDays,
        xp,
        level,
        xpToNextLevel,
        dailyGoalMinutes,
        minutesStudiedToday,
        missions,
        achievements,
        vocabWords,
        remindersEnabled,
        completeQuestion,
        reviewVocabWord,
        setDailyGoalMinutes,
        setRemindersEnabled,
      }}>
      {children}
    </AptivoContext>
  );
}

export function useAptivo() {
  const ctx = use(AptivoContext);
  if (!ctx) {
    throw new Error('useAptivo must be used within AptivoProvider');
  }
  return ctx;
}

