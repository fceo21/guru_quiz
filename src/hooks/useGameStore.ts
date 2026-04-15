import { useState, useCallback } from 'react';
import type { Question, AnsweredQuestion, Screen, LeaderboardEntry } from '../types';
import { QUESTIONS } from '../data/questions';
import { GURUS } from '../data/gurus';

const QUESTIONS_PER_SESSION = 10;
const TIMER_SECONDS = 15;
const LEADERBOARD_KEY = 'guru_quiz_leaderboard';

function pickRandom<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const result: T[] = [];
  for (let i = 0; i < Math.min(n, copy.length); i++) {
    const idx = Math.floor(Math.random() * (copy.length - i));
    result.push(copy[idx]);
    [copy[idx], copy[copy.length - 1 - i]] = [copy[copy.length - 1 - i], copy[idx]];
  }
  return result;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function buildOptions(q: Question): string[] {
  return shuffle([q.answerId, ...q.distractors]);
}

export function useGameStore() {
  const [screen, setScreen] = useState<Screen>('home');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answered, setAnswered] = useState<AnsweredQuestion[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  // leaderboard from localStorage
  const loadLeaderboard = (): LeaderboardEntry[] => {
    try {
      return JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const startGame = useCallback(() => {
    const selected = pickRandom(QUESTIONS, QUESTIONS_PER_SESSION);
    setSessionQuestions(selected);
    setCurrentIndex(0);
    setAnswered([]);
    setQuestionStartTime(Date.now());
    setScreen('quiz');
  }, []);

  const submitAnswer = useCallback(
    (selectedId: string) => {
      const q = sessionQuestions[currentIndex];
      if (!q) return;
      const timeMs = Date.now() - questionStartTime;
      const isCorrect = selectedId === q.answerId;
      const newAnswered = [
        ...answered,
        { question: q, selectedId, isCorrect, timeMs },
      ];
      setAnswered(newAnswered);
      // Do not navigate here — let FeedbackPanel show first.
      // nextQuestion handles the transition to result on the last question.
    },
    [sessionQuestions, currentIndex, answered, questionStartTime]
  );

  const nextQuestion = useCallback(() => {
    if (currentIndex + 1 >= QUESTIONS_PER_SESSION) {
      setScreen('result');
    } else {
      setCurrentIndex((i) => i + 1);
      setQuestionStartTime(Date.now());
    }
  }, [currentIndex]);

  const saveScore = useCallback(
    (nickname: string) => {
      const correctCount = answered.filter((a) => a.isCorrect).length;
      const baseScore = correctCount * 10;
      const bonusScore = answered.reduce((sum, a) => {
        if (a.isCorrect && a.timeMs <= TIMER_SECONDS * 1000) {
          return sum + Math.max(0, Math.floor((1 - a.timeMs / (TIMER_SECONDS * 1000)) * 5));
        }
        return sum;
      }, 0);
      const total = baseScore + bonusScore;
      const entry: LeaderboardEntry = {
        nickname,
        score: baseScore,
        bonus: bonusScore,
        total,
        date: new Date().toLocaleDateString('ko-KR'),
      };
      const board = loadLeaderboard();
      board.push(entry);
      board.sort((a, b) => b.total - a.total);
      const trimmed = board.slice(0, 100);
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
      return entry;
    },
    [answered]
  );

  const goHome = useCallback(() => setScreen('home'), []);
  const goLeaderboard = useCallback(() => setScreen('leaderboard'), []);

  const currentQuestion = sessionQuestions[currentIndex] ?? null;
  const currentAnswered = answered[currentIndex] ?? null;
  const isLastQuestion = currentIndex === QUESTIONS_PER_SESSION - 1;
  const correctCount = answered.filter((a) => a.isCorrect).length;

  const getGuruById = (id: string) => GURUS[id] ?? null;

  return {
    screen,
    currentIndex,
    currentQuestion,
    currentAnswered,
    answered,
    sessionQuestions,
    isLastQuestion,
    correctCount,
    timerSeconds: TIMER_SECONDS,
    startGame,
    submitAnswer,
    nextQuestion,
    saveScore,
    goHome,
    goLeaderboard,
    loadLeaderboard,
    getGuruById,
    buildOptions,
  };
}
