import { cn } from "@uniprint/classnames";

import s from "./level-progress-bar.module.scss";

import { calculateLevelProgress } from "../../lib/calculate-level-progress";
import { useProfileStore } from "../../model/profile-store";

type LevelProgressBarProps = {
  className?: string;
};

export const LevelProgressBar = ({ className }: LevelProgressBarProps) => {
  const { profileData } = useProfileStore();

  const { progressPercent } = calculateLevelProgress(profileData?.totalXp);

  return (
    <div className={cn(s.levelProgressBar, className)}>
      <div
        className={s.filledProgress}
        style={{ width: `${progressPercent}%` }}
      ></div>
    </div>
  );
};
