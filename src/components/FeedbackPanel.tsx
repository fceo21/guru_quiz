import type { Guru } from '../types';

const GURU_COLORS: Record<string, { bg: string; border: string; badge: string }> = {
  amber:   { bg: 'bg-amber-500/10',   border: 'border-amber-500/30',   badge: 'bg-amber-500/20 text-amber-300' },
  violet:  { bg: 'bg-violet-500/10',  border: 'border-violet-500/30',  badge: 'bg-violet-500/20 text-violet-300' },
  blue:    { bg: 'bg-blue-500/10',    border: 'border-blue-500/30',    badge: 'bg-blue-500/20 text-blue-300' },
  green:   { bg: 'bg-green-500/10',   border: 'border-green-500/30',   badge: 'bg-green-500/20 text-green-300' },
  cyan:    { bg: 'bg-cyan-500/10',    border: 'border-cyan-500/30',    badge: 'bg-cyan-500/20 text-cyan-300' },
  red:     { bg: 'bg-red-500/10',     border: 'border-red-500/30',     badge: 'bg-red-500/20 text-red-300' },
  teal:    { bg: 'bg-teal-500/10',    border: 'border-teal-500/30',    badge: 'bg-teal-500/20 text-teal-300' },
  lime:    { bg: 'bg-lime-500/10',    border: 'border-lime-500/30',    badge: 'bg-lime-500/20 text-lime-300' },
  orange:  { bg: 'bg-orange-500/10',  border: 'border-orange-500/30',  badge: 'bg-orange-500/20 text-orange-300' },
  purple:  { bg: 'bg-purple-500/10',  border: 'border-purple-500/30',  badge: 'bg-purple-500/20 text-purple-300' },
  indigo:  { bg: 'bg-indigo-500/10',  border: 'border-indigo-500/30',  badge: 'bg-indigo-500/20 text-indigo-300' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', badge: 'bg-emerald-500/20 text-emerald-300' },
  sky:     { bg: 'bg-sky-500/10',     border: 'border-sky-500/30',     badge: 'bg-sky-500/20 text-sky-300' },
  yellow:  { bg: 'bg-yellow-500/10',  border: 'border-yellow-500/30',  badge: 'bg-yellow-500/20 text-yellow-300' },
  rose:    { bg: 'bg-rose-500/10',    border: 'border-rose-500/30',    badge: 'bg-rose-500/20 text-rose-300' },
  stone:   { bg: 'bg-stone-500/10',   border: 'border-stone-500/30',   badge: 'bg-stone-500/20 text-stone-300' },
  pink:    { bg: 'bg-pink-500/10',    border: 'border-pink-500/30',    badge: 'bg-pink-500/20 text-pink-300' },
  fuchsia: { bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/30', badge: 'bg-fuchsia-500/20 text-fuchsia-300' },
};

const AVATAR_COLORS: Record<string, string> = {
  amber:   'from-amber-500 to-yellow-600',
  violet:  'from-violet-500 to-purple-700',
  blue:    'from-blue-500 to-indigo-700',
  green:   'from-green-500 to-emerald-700',
  cyan:    'from-cyan-500 to-teal-700',
  red:     'from-red-500 to-rose-700',
  teal:    'from-teal-500 to-cyan-700',
  lime:    'from-lime-500 to-green-700',
  orange:  'from-orange-500 to-amber-700',
  purple:  'from-purple-500 to-violet-700',
  indigo:  'from-indigo-500 to-blue-700',
  emerald: 'from-emerald-500 to-teal-700',
  sky:     'from-sky-500 to-cyan-700',
  yellow:  'from-yellow-500 to-amber-700',
  rose:    'from-rose-500 to-red-700',
  stone:   'from-stone-400 to-stone-600',
  pink:    'from-pink-500 to-rose-700',
  fuchsia: 'from-fuchsia-500 to-purple-700',
};

interface Props {
  isCorrect: boolean;
  guru: Guru;
  source: string;
  onNext: () => void;
  isLast: boolean;
}

export default function FeedbackPanel({ isCorrect, guru, source, onNext, isLast }: Props) {
  const colors = GURU_COLORS[guru.color] ?? GURU_COLORS.amber;
  const avatarGrad = AVATAR_COLORS[guru.color] ?? AVATAR_COLORS.amber;

  return (
    <div className="animate-fadeIn mt-4 rounded-2xl border overflow-hidden" style={{borderColor: 'rgba(255,255,255,0.08)'}}>
      {/* Result banner */}
      <div className={`px-5 py-3 flex items-center gap-3 ${isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
        <span className="text-2xl">{isCorrect ? '✅' : '❌'}</span>
        <span className={`font-bold text-base ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
          {isCorrect ? '정답입니다!' : '아쉽네요, 오답입니다.'}
        </span>
      </div>

      {/* Guru profile */}
      <div className={`${colors.bg} border-t ${colors.border} p-5`}>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className={`shrink-0 w-14 h-14 rounded-full bg-gradient-to-br ${avatarGrad} flex items-center justify-center text-2xl shadow-lg`}>
            {guru.emoji}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-white font-extrabold text-lg leading-tight">{guru.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors.badge}`}>
                {guru.nickname}
              </span>
            </div>
            <p className="text-slate-400 text-xs mb-1">{guru.era}</p>
            <p className="text-slate-300 text-sm leading-relaxed">{guru.philosophy}</p>
          </div>
        </div>

        {/* Source */}
        <p className="mt-3 text-slate-500 text-xs">📎 출처: {source}</p>

        {/* Extra quotes */}
        <div className="mt-4">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
            {guru.name}의 다른 명언
          </p>
          <div className="flex flex-col gap-2">
            {guru.extraQuotes.slice(0, 3).map((q, i) => (
              <div key={i} className="bg-slate-900/60 rounded-lg px-4 py-2.5 border border-white/5">
                <p className="text-slate-300 text-sm leading-relaxed">"{q}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Books */}
        <div className="mt-4 flex flex-wrap gap-2">
          {guru.books.map((b, i) => (
            <span key={i} className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-white/5">
              📖 {b}
            </span>
          ))}
        </div>
      </div>

      {/* Next button */}
      <div className="bg-slate-900/60 px-5 py-4 flex justify-end">
        <button
          onClick={onNext}
          className="bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-900 font-bold text-sm px-6 py-2.5 rounded-xl shadow-md transition-all duration-150"
        >
          {isLast ? '결과 보기 🏁' : '다음 문제 →'}
        </button>
      </div>
    </div>
  );
}
