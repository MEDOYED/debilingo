export {
  createDictionary,
  deleteDictionary,
  getDictionaries,
} from "./api/dictionary-api";
export type { CreateDictionaryRequest } from "./api/dictionary-api";

export type { Dictionary } from "./model/dictionary-types";
export { useDictionariesStore } from "./model/use-dictionaries-store";
