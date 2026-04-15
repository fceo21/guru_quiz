import { GURU_LIST } from '../data/gurus';

interface Props {
  onStart: () => void;
  onLeaderboard: () => void;
}

const GURU_COLORS: Record<string, string> = {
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

export default function HomeScreen({ onStart, onLeaderboard }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center px-4 py-10">
      {/* Hero */}
      <div className="animate-fadeIn text-center max-w-2xl w-full">
        <div className="text-5xl mb-4">💰</div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 leading-tight">
          투자 구루 명언 퀴즈
        </h1>
        <p className="text-slate-400 text-lg sm:text-xl mb-2">
          전설적인 투자 거장들의 명언, 누가 한 말인지 맞혀보세요!
        </p>
        <p className="text-slate-500 text-sm mb-10">
          10문제 · 4지선다 · 15초 타이머 · 즉시 피드백
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full max-w-xs mx-auto block bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-900 font-bold text-xl py-4 px-8 rounded-2xl shadow-lg shadow-amber-500/30 transition-all duration-150 mb-4"
        >
          게임 시작 🚀
        </button>
        <button
          onClick={onLeaderboard}
          className="w-full max-w-xs mx-auto block bg-slate-700 hover:bg-slate-600 active:scale-95 text-slate-200 font-semibold text-base py-3 px-8 rounded-2xl transition-all duration-150"
        >
          🏆 리더보드 보기
        </button>
      </div>

      {/* Guru grid */}
      <div className="mt-14 w-full max-w-3xl animate-fadeIn">
        <p className="text-slate-500 text-center text-sm font-medium uppercase tracking-widest mb-5">
          등장 인물 ({GURU_LIST.length}인)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {GURU_LIST.map((g) => (
            <div
              key={g.id}
              className="flex flex-col items-center gap-2 bg-slate-800 hover:bg-slate-700 rounded-xl p-3 transition-colors cursor-default"
            >
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${GURU_COLORS[g.color]} flex items-center justify-center text-2xl shadow-md`}
              >
                {g.emoji}
              </div>
              <div className="text-center">
                <p className="text-white text-xs font-bold leading-tight">{g.name}</p>
                <p className="text-slate-500 text-[10px] leading-tight mt-0.5">{g.nickname}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="mt-12 text-slate-600 text-xs text-center">
        출처: 공식 저서 · 주주서한 · Bloomberg · CNBC 인터뷰
      </p>
    </div>
  );
}
