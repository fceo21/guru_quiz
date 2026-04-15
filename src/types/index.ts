export interface Guru {
  id: string;
  name: string;
  nameEn: string;
  nickname: string;
  era: string;
  philosophy: string;
  extraQuotes: string[];
  books: string[];
  emoji: string;
  color: string; // tailwind gradient class key
}

export interface Question {
  id: string;
  quoteKo: string;
  quoteEn: string;
  answerId: string;
  source: string;
  difficulty: 'easy' | 'medium' | 'hard';
  distractors: string[]; // 3 wrong guru ids
}

export interface AnsweredQuestion {
  question: Question;
  selectedId: string;
  isCorrect: boolean;
  timeMs: number;
}

export type Screen = 'home' | 'quiz' | 'result' | 'leaderboard';

export interface LeaderboardEntry {
  nickname: string;
  score: number;
  bonus: number;
  total: number;
  date: string;
}
