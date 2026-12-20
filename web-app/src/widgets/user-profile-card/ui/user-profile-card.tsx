import profileLogo from "/img/profile-logos/logo.webp";

import { cn } from "@uniprint/classnames";

import {
  LAST_APP_VERSION,
  useUpdateDescriptionModalStore,
} from "@features/show-update-description";
import {
  calculateLevelProgress,
  LevelProgressBar,
  StreakIcon,
  useProfileStore,
} from "@entities/profile";
import { convertSecondsToTimeString } from "@shared/lib/time";

import s from "./user-profile-card.module.scss";

type UserProfileCardProps = {
  className?: string;
};

export const UserProfileCard = ({ className }: UserProfileCardProps) => {
  const { profileData } = useProfileStore();
  const { openUpdateDescriptionModal } = useUpdateDescriptionModalStore();

  const {
    currentLevel,
    neededPercentageForNextLevel,
    neededXpForNextLevel,
    currentLevelMaxXp,
    progressPercent,
    currentLevelXp,
  } = calculateLevelProgress(profileData?.totalXp);

  return (
    <div className={cn(s.UserProfileCard, className)}>
      <div className={s.topRow}>
        <div className={s.profileLogoAndName}>
          <div className={s.logoFrame}>
            <img
              className={s.logo}
              src={profileLogo}
              alt=""
            />

            <div className={s.logoLvl}>{currentLevel} </div>
          </div>

          <div className={s.userInfo}>
            <span className={s.username}>{profileData?.username}</span>
            <span className={s.userId}># {profileData?.userIdNumeric}</span>
          </div>
        </div>

        <button
          className={s.appVersion}
          onClick={openUpdateDescriptionModal}
        >
          v{LAST_APP_VERSION}
        </button>

        <div className={s.circleBgElem}></div>
      </div>

      {/* joined_at and streak */}
      <div>
        <StreakIcon />
        <div>Daily streak: {profileData?.dailyStreak}</div>
        <div>Joined at: {profileData?.createdAt?.slice(0, 10)}</div>
      </div>

      {/* xp (level, need t next level) */}
      <div>Total xp: {profileData?.totalXp}</div>

      {/* {profileData && ( */}
      <div className={s.progressBarCard}>
        <div>{currentLevel} lvl </div>

        <LevelProgressBar totalXp={profileData?.totalXp} />

        <div>
          {currentLevelXp} / {currentLevelMaxXp}
        </div>
      </div>

      <div>Level completed by {progressPercent}%</div>

      <div>The next level is left {neededPercentageForNextLevel}%</div>

      <div>The next level is left {neededXpForNextLevel}xp</div>

      <div className={s.block}>
        <div className={s.label}>Study time</div>
        <div className={s.dataText}>
          {convertSecondsToTimeString({
            timeInSeconds: profileData?.totalStudyTimeSeconds ?? 0,
            format: "clockWithSpaces",
          })}
        </div>
      </div>
    </div>
  );
};
