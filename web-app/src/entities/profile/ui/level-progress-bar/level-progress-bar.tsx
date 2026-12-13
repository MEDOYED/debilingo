import { cn } from "@uniprint/classnames";

import { calculateLevelProgress } from "../../lib/calculate-level-progress";

import s from "./level-progress-bar.module.scss";

type LevelProgressBarProps = {
  totalXp: number | null | undefined;
  className?: string;
};

export const LevelProgressBar = ({
  className,
  totalXp,
}: LevelProgressBarProps) => {
  const { progressPercent } = calculateLevelProgress(totalXp);

  return (
    <div className={cn(s.levelProgressBar, className)}>
      <div
        className={s.filledProgress}
        style={{ width: `${progressPercent}%` }}
      ></div>
    </div>
  );
};
