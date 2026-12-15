import { apiClient } from "@shared/api";

import type { Dictionary } from "../model/dictionary-types";

export const getDictionaries = async (): Promise<Dictionary[]> => {
  const response = await apiClient.get<Dictionary[]>("/dictionaries");
  return response.data;
};
