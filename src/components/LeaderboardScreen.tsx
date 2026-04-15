import type { LeaderboardEntry } from '../types';

interface Props {
  entries: LeaderboardEntry[];
  onBack: () => void;
}

const RANK_STYLE: Record<number, string> = {
  0: 'text-yellow-400 font-extrabold',
  1: 'text-slate-300 font-bold',
  2: 'text-amber-600 font-bold',
};
const RANK_ICON: Record<number, string> = {
  0: '🥇',
  1: '🥈',
  2: '🥉',
};

export default function LeaderboardScreen({ entries, onBack }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-lg animate-fadeIn">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
          >
            ← 뒤로
          </button>
          <h2 className="text-2xl font-extrabold text-white">🏆 리더보드</h2>
        </div>

        {entries.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📋</p>
            <p className="text-slate-400 text-base">아직 기록이 없습니다.</p>
            <p className="text-slate-500 text-sm mt-1">게임을 플레이하고 첫 번째 기록을 남겨보세요!</p>
            <button
              onClick={onBack}
              className="mt-6 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-2.5 rounded-xl transition-colors"
            >
              게임 하러 가기
            </button>
          </div>
        ) : (
          <div className="bg-slate-800 rounded-2xl border border-white/5 overflow-hidden">
            {/* Header */}
            <div className="px-5 py-3 bg-slate-900/60 grid grid-cols-12 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <span className="col-span-1">#</span>
              <span className="col-span-5">닉네임</span>
              <span className="col-span-3 text-right">기본</span>
              <span className="col-span-3 text-right">총점</span>
            </div>

            {/* Rows */}
            <div className="divide-y divide-white/5">
              {entries.slice(0, 20).map((e, i) => (
                <div
                  key={i}
                  className={`px-5 py-3.5 grid grid-cols-12 items-center
                    ${i < 3 ? 'bg-amber-500/5' : ''}
                  `}
                >
                  {/* Rank */}
                  <span className={`col-span-1 text-sm ${RANK_STYLE[i] ?? 'text-slate-400'}`}>
                    {RANK_ICON[i] ?? `${i + 1}`}
                  </span>

                  {/* Nickname */}
                  <div className="col-span-5">
                    <p className={`text-sm font-semibold ${i < 3 ? 'text-white' : 'text-slate-300'}`}>
                      {e.nickname}
                    </p>
                    <p className="text-slate-600 text-xs">{e.date}</p>
                  </div>

                  {/* Base score */}
                  <div className="col-span-3 text-right">
                    <span className="text-slate-400 text-sm">{e.score}</span>
                    {e.bonus > 0 && (
                      <span className="text-amber-500 text-xs ml-1">+{e.bonus}</span>
                    )}
                  </div>

                  {/* Total */}
                  <div className="col-span-3 text-right">
                    <span className={`font-bold text-base ${i < 3 ? 'text-amber-400' : 'text-white'}`}>
                      {e.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {entries.length > 20 && (
              <div className="px-5 py-3 text-center text-slate-500 text-xs bg-slate-900/40">
                상위 20위 표시 중 (전체 {entries.length}개 기록)
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
