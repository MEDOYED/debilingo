import { useStudySessionStore } from "@entities/study-session";
import { useEffect, useState } from "react";

import { GAME_DURATIONS } from "@shared/config/games";
import type { GameScreen } from "@shared/types";
import { GameResultsScreen } from "@widgets/game-results-screen";

import { QuizGameScreen } from "./quiz-game-screen/quiz-game-screen";
import { SetupScreen } from "./setup-screen/setup-screen";

export const GameQuizPage = () => {
  const { resetCounters } = useStudySessionStore();
  const [screen, setScreen] = useState<GameScreen>("setup");
  const [selectedGameDuration, setSelectedGameDuration] = useState<number>(
    GAME_DURATIONS[0].value
  );
  const [selectedDictionaryId, setSelectedDictionaryId] = useState<string>("");

  useEffect(() => {
    return () => {
      resetCounters();
    };
  }, [resetCounters]);

  return (
    <main>
      {screen === "setup" && (
        <SetupScreen
          selectedDictionaryId={selectedDictionaryId}
          selectedGameDuration={selectedGameDuration}
          onSelectDictionaryId={setSelectedDictionaryId}
          onSelectGameDuration={setSelectedGameDuration}
          onStartGame={() => setScreen("game")}
        />
      )}

      {screen === "game" && (
        <QuizGameScreen
          setScreen={setScreen}
          gameDurationInSeconds={selectedGameDuration}
          dictionaryId={selectedDictionaryId}
        />
      )}

      {screen === "results" && (
        <GameResultsScreen
          onPlayAgain={() => setScreen("game")}
          onNavigateToSetupScreen={() => setScreen("setup")}
        />
      )}
    </main>
  );
};
