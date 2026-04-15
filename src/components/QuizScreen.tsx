import { useEffect, useRef, useState } from 'react';
import type { Question, AnsweredQuestion, Guru } from '../types';
import FeedbackPanel from './FeedbackPanel';

const DIFFICULTY_LABEL: Record<string, string> = {
  easy:   '쉬움',
  medium: '보통',
  hard:   '어려움',
};
const DIFFICULTY_COLOR: Record<string, string> = {
  easy:   'text-green-400',
  medium: 'text-yellow-400',
  hard:   'text-red-400',
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

interface Props {
  currentIndex: number;
  totalCount: number;
  question: Question;
  options: string[];
  answered: AnsweredQuestion | null;
  timerSeconds: number;
  isLast: boolean;
  getGuruById: (id: string) => Guru | null;
  onSubmit: (selectedId: string) => void;
  onNext: () => void;
  onHome: () => void;
}

export default function QuizScreen({
  currentIndex,
  totalCount,
  question,
  options,
  answered,
  timerSeconds,
  isLast,
  getGuruById,
  onSubmit,
  onNext,
  onHome,
}: Props) {
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const answerGuru = answered ? getGuruById(answered.question.answerId) : null;

  // reset timer on new question
  useEffect(() => {
    setTimeLeft(timerSeconds);
  }, [question.id, timerSeconds]);

  // countdown
  useEffect(() => {
    if (answered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          // auto-submit empty on timeout
          onSubmit('__timeout__');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [question.id, answered, onSubmit]);

  const handleSelect = (id: string, idx: number) => {
    if (answered) return;
    const isCorrect = id === question.answerId;
    if (!isCorrect) {
      setShakeIdx(idx);
      setTimeout(() => setShakeIdx(null), 450);
    }
    onSubmit(id);
  };

  const progress = ((currentIndex + 1) / totalCount) * 100;
  const timerPct = (timeLeft / timerSeconds) * 100;
  const timerColor =
    timeLeft > 15 ? 'bg-green-500' : timeLeft > 7 ? 'bg-yellow-500' : 'bg-red-500';

  const getOptionStyle = (id: string) => {
    if (!answered) {
      return 'bg-slate-800 border-slate-600 hover:border-amber-400 hover:bg-slate-700 text-white';
    }
    if (id === question.answerId) {
      return 'bg-green-500/20 border-green-500 text-green-300';
    }
    if (id === answered.selectedId && !answered.isCorrect) {
      return 'bg-red-500/20 border-red-500 text-red-300';
    }
    return 'bg-slate-800/50 border-slate-700 text-slate-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center px-4 py-6">
      <div className="w-full max-w-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onHome}
            className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
          >
            ← 홈
          </button>
          <span className="text-slate-400 text-sm font-medium">
            {currentIndex + 1} / {totalCount}
          </span>
          <div
            className={`font-mono font-bold text-lg ${
              timeLeft <= 7 ? 'text-red-400 animate-pulse' : 'text-slate-300'
            }`}
          >
            {timeLeft}s
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-slate-700 rounded-full mb-1 overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Timer bar */}
        <div className="w-full h-1 bg-slate-700 rounded-full mb-6 overflow-hidden">
          <div
            className={`h-full ${timerColor} rounded-full transition-all duration-1000`}
            style={{ width: `${timerPct}%` }}
          />
        </div>

        {/* Question card */}
        <div className="animate-fadeIn bg-slate-800 rounded-2xl border border-white/5 p-6 mb-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              누가 한 말일까요?
            </span>
            <span className={`text-xs font-semibold ${DIFFICULTY_COLOR[question.difficulty]}`}>
              {DIFFICULTY_LABEL[question.difficulty]}
            </span>
          </div>

          {/* Quote */}
          <blockquote className="relative">
            <span className="absolute -top-2 -left-1 text-5xl text-amber-500/20 font-serif leading-none select-none">
              "
            </span>
            <p className="text-white text-xl sm:text-2xl font-bold leading-snug px-4 text-center">
              {question.quoteKo}
            </p>
            <span className="absolute -bottom-4 -right-1 text-5xl text-amber-500/20 font-serif leading-none select-none rotate-180">
              "
            </span>
          </blockquote>

          <p className="mt-6 text-slate-500 text-xs text-center italic">
            "{question.quoteEn}"
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {options.map((id, idx) => {
            const guru = getGuruById(id);
            const isTimeout = answered?.selectedId === '__timeout__';
            const isChosen = answered?.selectedId === id && !isTimeout;
            const isCorrectOption = id === question.answerId;

            return (
              <button
                key={id}
                onClick={() => handleSelect(id, idx)}
                disabled={!!answered}
                className={`
                  relative flex items-center gap-3 px-4 py-3.5 rounded-xl border-2
                  transition-all duration-150 text-left
                  disabled:cursor-default
                  ${shakeIdx === idx ? 'animate-shake' : ''}
                  ${getOptionStyle(id)}
                `}
              >
                {/* Label circle */}
                <span
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                    ${
                      !answered
                        ? 'bg-slate-700 text-slate-300'
                        : isCorrectOption
                        ? 'bg-green-500 text-white'
                        : isChosen
                        ? 'bg-red-500 text-white'
                        : 'bg-slate-700 text-slate-500'
                    }
                  `}
                >
                  {OPTION_LABELS[idx]}
                </span>

                {/* Guru info */}
                {guru && (
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-lg">{guru.emoji}</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm leading-tight truncate">{guru.name}</p>
                      <p className="text-xs opacity-60 truncate">{guru.nickname}</p>
                    </div>
                  </div>
                )}

                {/* Correct/wrong icon */}
                {answered && (
                  <span className="ml-auto text-lg">
                    {isCorrectOption ? '✅' : isChosen ? '❌' : ''}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Timeout notice */}
        {answered?.selectedId === '__timeout__' && (
          <p className="text-red-400 text-center text-sm mb-3 animate-fadeIn">
            ⏱ 시간 초과! 정답은 <strong>{getGuruById(question.answerId)?.name}</strong>입니다.
          </p>
        )}

        {/* Feedback panel */}
        {answered && answerGuru && (
          <FeedbackPanel
            isCorrect={answered.isCorrect}
            guru={answerGuru}
            source={question.source}
            onNext={onNext}
            isLast={isLast}
          />
        )}
      </div>
    </div>
  );
}
