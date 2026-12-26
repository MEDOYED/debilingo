import { cn } from "@uniprint/classnames";
import { useEffect, useState } from "react";

import { tempCoreCheck } from "@core/temp";

import { DictionariesListSection } from "@widgets/dictionaries-list-section";
import { UserProfileCard } from "@widgets/user-profile-card";

import { getLanguageDailyActivity } from "../api/get-language-daily-activity.api";
import { ActivityHeatmap } from "./activity-heatmap/activity-heatmap";
import type { LanguageDailyActivityData } from "./activity-heatmap/types";

import s from "./home-page.module.scss";

export const HomePage = () => {
  const [dailyStats, setDailyStats] = useState<
    LanguageDailyActivityData[] | null
  >(null);

  useEffect(() => {
    const loadDailyActivity = async () => {
      const response = await getLanguageDailyActivity();

      setDailyStats(response.data);
    };

    loadDailyActivity();
  }, []);

  console.log(
    tempCoreCheck({ label: "temp core check from web-app home page" })
  );

  return (
    <div className={cn(s.pageHome, "container")}>
      <UserProfileCard className={s.UserProfileCard} />

      {dailyStats && <ActivityHeatmap dailyStats={dailyStats} />}

      <DictionariesListSection className={s.dictionaries} />
    </div>
  );
};
