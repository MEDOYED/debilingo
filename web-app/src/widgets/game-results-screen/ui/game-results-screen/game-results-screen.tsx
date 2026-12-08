import { useProfileStore } from "@entities/profile";
import { useStudySessionStore } from "@entities/study-session";
import { calculateXpByTimeDuration } from "@shared/lib/xp";
import { FilledButton } from "@shared/ui/buttons";

import s from "./game-results-screen.module.scss";

type ResultsScreenProps = {
  onPlayAgain: () => void;
};

const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  if (seconds < 10) {
    return minutes + ":0" + seconds;
  }

  return minutes + ":" + seconds;
};

export const GameResultsScreen = ({ onPlayAgain }: ResultsScreenProps) => {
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

  const xpBefore = profileData.totalXp - lastGameTotalXp;
  const xpNow = profileData.totalXp;

  return (
    <div className={s.resultsScreen}>
      <div className={s.header}>
        <h1 className={s.title}>Round complete!</h1>
        <p className={s.subtitle}>Here's how you did</p>
      </div>

      <div className={s.stats}>
        <div className={s.statItem}>
          <span className={s.statValue}>+{lastGameTotalXp}</span>
          <span className={s.statText}>xp earned</span>
        </div>

        <div className={`${s.statItem} ${s.statItemBorder}`}>
          <span className={s.statValue}>+{xpCounter}</span>
          <span className={s.statText}>for answers</span>
        </div>

        <div className={`${s.statItem} ${s.statItemBorder}`}>
          <span className={s.statValue}>{formatTime(timeCounter)}</span>
          <span className={s.statText}>+{xpForTime} for time</span>
        </div>
      </div>

      <div className={s.xpCard}>
        <span className={s.xpCardTitle}>Your xp</span>

        <div className={s.xpRow}>
          <div className={s.xpColumn}>
            <span className={s.xpBefore}>{xpBefore}</span>
            <span className={s.xpText}>before</span>
          </div>

          <span className={s.arrow}>→</span>

          <div className={s.xpColumn}>
            <span className={s.xpNow}>{xpNow}</span>
            <span className={s.xpText}>now</span>
          </div>
        </div>
      </div>

      <div className={s.buttonWrapper}>
        <FilledButton
          as="button"
          onClick={handlePlayAgain}
        >
          Play again
        </FilledButton>
      </div>
    </div>
  );
};
