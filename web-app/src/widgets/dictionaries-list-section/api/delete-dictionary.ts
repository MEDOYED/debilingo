import { apiClient } from "@shared/api";

export const deleteDictionary = async (id: string): Promise<void> => {
  await apiClient.delete(`/dictionaries/${id}`);
};
