import { useState } from 'react';
import type { AnsweredQuestion, LeaderboardEntry, Guru } from '../types';

interface Props {
  answered: AnsweredQuestion[];
  correctCount: number;
  onSave: (nickname: string) => LeaderboardEntry;
  onRestart: () => void;
  onLeaderboard: () => void;
  onHome: () => void;
  getGuruById: (id: string) => Guru | null;
}

function ScoreBadge({ score }: { score: number }) {
  if (score >= 100) return <span className="text-5xl">🏆</span>;
  if (score >= 80)  return <span className="text-5xl">🥇</span>;
  if (score >= 60)  return <span className="text-5xl">🥈</span>;
  if (score >= 40)  return <span className="text-5xl">🥉</span>;
  return               <span className="text-5xl">📚</span>;
}

function ScoreComment({ correct }: { correct: number }) {
  if (correct === 10) return '완벽합니다! 당신은 진정한 투자 구루입니다!';
  if (correct >= 8)   return '훌륭해요! 투자 거장들의 철학을 잘 이해하고 있군요.';
  if (correct >= 6)   return '좋아요! 조금 더 공부하면 구루 수준이 될 것 같아요.';
  if (correct >= 4)   return '괜찮아요! 명언들을 더 읽어보면 실력이 늘 거예요.';
  return '더 공부해봐요! 투자 거장들의 명언을 탐구해보세요.';
}

export default function ResultScreen({
  answered,
  correctCount,
  onSave,
  onRestart,
  onLeaderboard,
  onHome,
  getGuruById,
}: Props) {
  const [nickname, setNickname] = useState('');
  const [saved, setSaved] = useState<LeaderboardEntry | null>(null);
  const [showAll, setShowAll] = useState(false);

  // 틀린 문제를 앞에, 맞은 문제를 뒤에 — 각 그룹 내 출제 순서 유지
  const reviewList = [...answered].sort((a, b) => {
    if (a.isCorrect === b.isCorrect) return 0;
    return a.isCorrect ? 1 : -1;
  });

  const baseScore = correctCount * 10;
  const bonusScore = answered.reduce((sum, a) => {
    if (a.isCorrect && a.timeMs <= 15000) {
      return sum + Math.max(0, Math.floor((1 - a.timeMs / 15000) * 5));
    }
    return sum;
  }, 0);
  const total = baseScore + bonusScore;

  const handleSave = () => {
    if (!nickname.trim()) return;
    const entry = onSave(nickname.trim());
    setSaved(entry);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-2xl animate-fadeIn">

        {/* Score hero */}
        <div className="text-center mb-8">
          <ScoreBadge score={total} />
          <div className="mt-3 text-6xl font-extrabold text-white">
            {total}
            <span className="text-2xl text-slate-400 font-normal"> / 100+</span>
          </div>
          <div className="mt-1 text-slate-400 text-lg">
            {correctCount} / 10 정답
            {bonusScore > 0 && (
              <span className="ml-2 text-amber-400 text-sm">(+{bonusScore} 보너스)</span>
            )}
          </div>
          <p className="mt-3 text-slate-300 text-base font-medium">
            <ScoreComment correct={correctCount} />
          </p>
        </div>

        {/* Score breakdown */}
        <div className="bg-slate-800 rounded-2xl border border-white/5 p-5 mb-5">
          <div className="grid grid-cols-3 divide-x divide-slate-700">
            <div className="text-center pr-4">
              <p className="text-green-400 font-extrabold text-2xl">{correctCount}</p>
              <p className="text-slate-400 text-xs mt-1">정답</p>
            </div>
            <div className="text-center px-4">
              <p className="text-red-400 font-extrabold text-2xl">{10 - correctCount}</p>
              <p className="text-slate-400 text-xs mt-1">오답</p>
            </div>
            <div className="text-center pl-4">
              <p className="text-amber-400 font-extrabold text-2xl">{bonusScore}</p>
              <p className="text-slate-400 text-xs mt-1">속도 보너스</p>
            </div>
          </div>
        </div>

        {/* Answer review */}
        <div className="bg-slate-800 rounded-2xl border border-white/5 mb-5 overflow-hidden">
          <div className="px-5 py-3 border-b border-white/5 flex items-center justify-between">
            <span className="text-slate-300 font-semibold text-sm">문제 복습</span>
            <button
              onClick={() => setShowAll((v) => !v)}
              className="text-amber-400 text-xs hover:text-amber-300 transition-colors"
            >
              {showAll ? '접기' : '모두 보기'}
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {(showAll ? reviewList : reviewList.slice(0, 3)).map((a, i) => {
              const guru = getGuruById(a.question.answerId);
              return (
                <div key={i} className="px-5 py-3 flex items-start gap-3">
                  <span className="mt-0.5 text-base shrink-0">
                    {a.isCorrect ? '✅' : '❌'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-slate-300 text-sm leading-snug line-clamp-2">
                      "{a.question.quoteKo}"
                    </p>
                    <div className="mt-1 flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-slate-500">정답:</span>
                      <span className="text-xs text-white font-medium">
                        {guru?.emoji} {guru?.name}
                      </span>
                      {!a.isCorrect && a.selectedId !== '__timeout__' && (
                        <>
                          <span className="text-xs text-slate-500">· 선택:</span>
                          <span className="text-xs text-red-400">
                            {getGuruById(a.selectedId)?.name ?? '시간초과'}
                          </span>
                        </>
                      )}
                      {a.selectedId === '__timeout__' && (
                        <span className="text-xs text-red-400">시간 초과</span>
                      )}
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-slate-600 font-mono">
                    {(a.timeMs / 1000).toFixed(1)}s
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Save score */}
        {!saved ? (
          <div className="bg-slate-800 rounded-2xl border border-white/5 p-5 mb-5">
            <p className="text-slate-300 font-semibold mb-3">🏆 리더보드에 기록하기</p>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={12}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                placeholder="닉네임 입력 (12자 이내)"
                className="flex-1 bg-slate-900 border border-slate-600 focus:border-amber-500 text-white placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
              />
              <button
                onClick={handleSave}
                disabled={!nickname.trim()}
                className="bg-amber-500 hover:bg-amber-400 disabled:bg-slate-700 disabled:text-slate-500 active:scale-95 text-slate-900 font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-150"
              >
                등록
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-4 mb-5 text-center animate-fadeIn">
            <p className="text-green-300 font-bold">
              🎉 {saved.nickname}님의 점수 {saved.total}점이 기록되었습니다!
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRestart}
            className="flex-1 bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-900 font-bold text-base py-3.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all duration-150"
          >
            🔄 다시 하기
          </button>
          <button
            onClick={onLeaderboard}
            className="flex-1 bg-slate-700 hover:bg-slate-600 active:scale-95 text-slate-200 font-semibold text-base py-3.5 rounded-xl transition-all duration-150"
          >
            🏆 리더보드
          </button>
          <button
            onClick={onHome}
            className="flex-1 bg-slate-700 hover:bg-slate-600 active:scale-95 text-slate-200 font-semibold text-base py-3.5 rounded-xl transition-all duration-150"
          >
            🏠 홈으로
          </button>
        </div>
      </div>
    </div>
  );
}
