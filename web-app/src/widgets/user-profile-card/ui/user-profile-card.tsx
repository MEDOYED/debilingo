import profileLogo from "/img/profile-logos/logo.webp";

import { cn } from "@uniprint/classnames";

import {
  LAST_APP_VERSION,
  useUpdateDescriptionModalStore,
} from "@features/show-update-description";
import {
  calculateLevelProgress,
  LevelProgressCard,
  StreakIcon,
  useProfileStore,
} from "@entities/profile";
import { convertSecondsToTimeString } from "@shared/lib/time";

import s from "./user-profile-card.module.scss";
import { Clock } from "@shared/ui/icons";

type UserProfileCardProps = {
  className?: string;
};

export const UserProfileCard = ({ className }: UserProfileCardProps) => {
  const { profileData } = useProfileStore();
  const { openUpdateDescriptionModal } = useUpdateDescriptionModalStore();

  const { currentLevel } = calculateLevelProgress(profileData?.totalXp);

  return (
    <div className={cn(s.UserProfileCard, className)}>
      <div className={s.profileTopRow}>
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

      <LevelProgressCard totalXp={profileData?.totalXp} />

      <div className={s.studyTimeAndDailyStreakInfoCardsWrapper}>
        <div className={s.card}>
          <div className={s.label}>
            <Clock className={s.icon} />
            <span className={s.label}>Study time</span>
          </div>
          <div className={s.dataText}>
            {convertSecondsToTimeString({
              timeInSeconds: profileData?.totalStudyTimeSeconds ?? 0,
              format: "clockWithSpaces",
            })}
          </div>
        </div>

        <div className={cn(s.card, s.dailyStreakCard)}>
          <div className={s.label}>
            <StreakIcon className={s.icon} />
            <span className={s.label}>Daily streak</span>
          </div>

          <span className={s.dataText}>
            <span>{profileData?.dailyStreak}</span>
            <span className={s.daysText}> days</span>
          </span>
        </div>
      </div>
    </div>
  );
};
