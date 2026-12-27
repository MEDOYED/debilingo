import { useEffect, useState } from "react";

import { LeaderboardsNavigationCard } from "./leaderboards-navigation-card/leaderboards-navigation-card";
import { LeaderboardTable } from "./leaderboard-table/leaderboard-table";

import { getAllTimeLeaderboard } from "../api/get-all-time-leaderboard";

import type { Leaderboard } from "../api/leaderboard.types";

export const LeaderboardsPage = () => {
  const [leaderboardData, setLeaderboardData] = useState<Leaderboard[] | null>(
    null
  );

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    const data = await getAllTimeLeaderboard();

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
