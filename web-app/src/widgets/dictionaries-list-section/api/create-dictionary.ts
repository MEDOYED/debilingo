import { apiClient } from "@shared/api";
import type { Dictionary } from "@entities/dictionary";

export type CreateDictionaryRequest = {
  name: string;
  main_language: string;
  secondary_language: string;
};

export const createDictionary = async (
  data: CreateDictionaryRequest
): Promise<Dictionary> => {
  const response = await apiClient.post<Dictionary>("/dictionaries", data);
  return response.data;
};
