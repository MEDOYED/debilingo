import s from "./level-progress-bar.module.scss";

import { calculateLevelProgress } from "../../lib/calculate-level-progress";
import { useProfileStore } from "../../model/profile-store";

export const LevelProgressBar = () => {
  const { profileData } = useProfileStore();

  const { progressPercent } = calculateLevelProgress(profileData?.totalXp);

  return (
    <div className={s.levelProgressBar}>
      <div
        className={s.filledProgress}
        style={{ width: `${progressPercent}%` }}
      ></div>
    </div>
  );
};
