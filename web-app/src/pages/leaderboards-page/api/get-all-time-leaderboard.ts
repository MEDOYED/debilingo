import { apiClient } from "@shared/api";

import type { Leaderboard } from "./leaderboard.types";

export const getAllTimeLeaderboard = async (): Promise<Leaderboard[]> => {
  const response = await apiClient.get<Leaderboard[]>("/leaderboards/totalXp");

  return response.data;
};
