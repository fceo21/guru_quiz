import { useMemo } from 'react';
import { useGameStore } from './hooks/useGameStore';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import LeaderboardScreen from './components/LeaderboardScreen';

export default function App() {
  const store = useGameStore();
  const {
    screen,
    currentIndex,
    currentQuestion,
    currentAnswered,
    answered,
    isLastQuestion,
    correctCount,
    timerSeconds,
    startGame,
    submitAnswer,
    nextQuestion,
    saveScore,
    goHome,
    goLeaderboard,
    loadLeaderboard,
    getGuruById,
    buildOptions,
  } = store;

  // Memoize options per question so they don't reshuffle on re-render
  const options = useMemo(
    () => (currentQuestion ? buildOptions(currentQuestion) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [currentQuestion?.id]
  );

  if (screen === 'home') {
    return <HomeScreen onStart={startGame} onLeaderboard={goLeaderboard} />;
  }

  if (screen === 'quiz' && currentQuestion) {
    return (
      <QuizScreen
        currentIndex={currentIndex}
        totalCount={10}
        question={currentQuestion}
        options={options}
        answered={currentAnswered}
        timerSeconds={timerSeconds}
        isLast={isLastQuestion}

        getGuruById={getGuruById}
        onSubmit={submitAnswer}
        onNext={nextQuestion}
        onHome={goHome}
      />
    );
  }

  if (screen === 'result') {
    return (
      <ResultScreen
        answered={answered}
        correctCount={correctCount}
        onSave={saveScore}
        onRestart={startGame}
        onLeaderboard={goLeaderboard}
        onHome={goHome}
        getGuruById={getGuruById}
      />
    );
  }

  if (screen === 'leaderboard') {
    return (
      <LeaderboardScreen
        entries={loadLeaderboard()}
        onBack={goHome}
      />
    );
  }

  return null;
}
