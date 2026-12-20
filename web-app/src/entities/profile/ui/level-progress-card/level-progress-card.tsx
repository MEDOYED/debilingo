import { cn } from "@uniprint/classnames";

import { LevelProgressBar } from "../level-progress-bar/level-progress-bar";
import { calculateLevelProgress } from "../../lib/calculate-level-progress";
import s from "./level-progress-card.module.scss";

type LevelProgressCardProps = {
  totalXp: number | undefined;
  className?: string;
};

export const LevelProgressCard = ({
  totalXp,
  className,
}: LevelProgressCardProps) => {
  const {
    currentLevel,
    currentLevelMaxXp,
    currentLevelXp,
    neededPercentageForNextLevel,
    neededXpForNextLevel,
  } = calculateLevelProgress(totalXp);

  return (
    <div className={cn(s.card, className)}>
      <div className={s.levelRow}>
        <div className={s.levelRowItem}>
          <span className={s.currentLevel}>{currentLevel} </span>
          <span> LEVEL</span>
        </div>

        <div className={s.levelRowItem}>
          {neededXpForNextLevel}xp ({neededPercentageForNextLevel}%) to level{" "}
          {currentLevel + 1}
        </div>
      </div>

      <LevelProgressBar
        className={s.levelProgressBar}
        totalXp={totalXp}
      />

      {/* xpRow */}
      <div>
        <span>
          {currentLevelXp} / {currentLevelMaxXp} xp
        </span>
      </div>
    </div>
  );
};
