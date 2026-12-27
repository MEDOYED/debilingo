import { useEffect, useState } from "react";

import { LeaderboardsNavigationCard } from "./leaderboards-navigation-card/leaderboards-navigation-card";
import { LeaderboardTable } from "./leaderboard-table/leaderboard-table";

import { getLeaderboardTotalXp } from "../api/total-xp-api";

import type { Leaderboard } from "../model/types";

export const LeaderboardsPage = () => {
  const [leaderboardData, setLeaderboardData] = useState<Leaderboard[] | null>(
    null
  );

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    const data = await getLeaderboardTotalXp();

    console.log(data);
    setLeaderboardData(data);
  };

  return (
    <main className="container">
      <LeaderboardsNavigationCard />

      <LeaderboardTable leaderboardData={leaderboardData} />
    </main>
  );
};
