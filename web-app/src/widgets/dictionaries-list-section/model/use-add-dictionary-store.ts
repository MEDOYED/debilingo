import { create } from "zustand";

type Store = {
  isOpenCardCreateDictionary: boolean;

  closeCardCreateDictionary: () => void;
  openCardCreateDictionary: () => void;
};

export const useAddDictionaryStore = create<Store>((set) => ({
  isOpenCardCreateDictionary: false,

  closeCardCreateDictionary: () => {
    set(() => ({
      isOpenCardCreateDictionary: false,
    }));
  },

  openCardCreateDictionary: () => {
    set(() => ({
      isOpenCardCreateDictionary: true,
    }));
  },
}));
