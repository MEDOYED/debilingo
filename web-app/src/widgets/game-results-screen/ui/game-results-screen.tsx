import { cn } from "@uniprint/classnames";

import {
  calculateLevelProgress,
  LevelProgressBar,
  useProfileStore,
} from "@entities/profile";
import { useStudySessionStore } from "@entities/study-session";
import { calculateXpByTimeDuration } from "@shared/lib/xp";
import { FilledButton, TextButton } from "@shared/ui/buttons";

import s from "./game-results-screen.module.scss";
import { StarPrizeAwardIcon } from "./star-prize-award-icon/star-prize-award-icon";

type ResultsScreenProps = {
  onPlayAgain: () => void;
  onNavigateToSetupScreen: () => void;
};

const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  if (minutes === 0) {
    return `${seconds}s`;
  }

  if (seconds < 10) {
    return minutes + "m 0" + seconds + "s";
  }

  return minutes + "m " + seconds + "s";
};

export const GameResultsScreen = ({
  onPlayAgain,
  onNavigateToSetupScreen,
}: ResultsScreenProps) => {
  const { xpCounter, timeCounter, resetCounters } = useStudySessionStore();
  const { profileData } = useProfileStore();

  const handlePlayAgain = () => {
    resetCounters();
    onPlayAgain();
  };

  const { xpForTime } = calculateXpByTimeDuration({
    durationTimeSeconds: timeCounter,
  });

  const lastGameTotalXp = xpCounter + xpForTime;

  if (!profileData) {
    return <div>Profile loading...</div>;
  }

  const {
    currentLevel,
    currentLevelMaxXp,
    currentLevelXp,
    neededXpForNextLevel,
  } = calculateLevelProgress(profileData.totalXp);

  return (
    <div className={s.resultsScreen}>
      <StarPrizeAwardIcon
        size={50}
        className={s.starPrizeAwardIcon}
      />
      <h1 className={s.title}>Game results!</h1>

      <div className={s.earnedXpChip}>+{lastGameTotalXp} xp earned</div>

      <div className={s.card}>
        <div className={s.levelRow}>
          <div>Level {currentLevel}</div>

          <div>
            {neededXpForNextLevel}xp to level {currentLevel + 1}
          </div>
        </div>

        <LevelProgressBar
          className={s.levelProgressBar}
          totalXp={profileData.totalXp}
        />

        {/* xpRow */}
        <div>
          {currentLevelXp} / {currentLevelMaxXp} xp
        </div>
      </div>

      <div className={s.stats}>
        <div className={cn(s.card, s.statsCard)}>
          <span className={s.statValue}>+{xpCounter}xp</span>
          <span className={s.statText}>for answers</span>
        </div>

        <div className={cn(s.card, s.statsCard)}>
          <span className={s.statValue}>+{xpForTime}xp</span>
          <span className={s.statText}>for time {formatTime(timeCounter)}</span>
        </div>
      </div>

      <div className={s.buttonWrapper}>
        {/* todo [08.12.2026]: create outline button and replace this TextButton to outline button */}

        <TextButton
          as="button"
          onClick={onNavigateToSetupScreen}
        >
          Change game settings
        </TextButton>

        <FilledButton
          className={s.playAgainButton}
          as="button"
          onClick={handlePlayAgain}
          size="large"
        >
          Play again
        </FilledButton>
      </div>
    </div>
  );
};
