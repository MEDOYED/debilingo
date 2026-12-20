import { useState } from "react";
import { cn } from "@uniprint/classnames";

import { getDictionaries, useDictionariesStore } from "@entities/dictionary";
import { FilledButton, TextButton } from "@shared/ui/buttons";
import {
  DropdownSelect,
  type DropdownOption,
} from "@shared/ui/dropdown-select";

import { useAddDictionaryStore } from "../../model/use-add-dictionary-store";
import {
  createDictionary,
  type CreateDictionaryRequest,
} from "../../api/create-dictionary";

import c from "../../styles/common.module.scss";
import s from "./add-dictionary-card.module.scss";

const LANGUAGES_DROPDOWN_OPTIONS: DropdownOption[] = [
  {
    label: "english",
    value: "english",
  },
  {
    label: "ukrainian",
    value: "ukrainian",
  },
  {
    label: "german",
    value: "german",
  },
  {
    label: "polish",
    value: "polish",
  },
  {
    label: "russian",
    value: "russian",
  },
];

export const AddDictionaryCard = () => {
  const [selectedLearningLanguage, setSelectedLearningLanguage] =
    useState<DropdownOption | null>(null);
  const [selectedTranslationLanguage, setSelectedTranslationLanguage] =
    useState<DropdownOption | null>(null);

  const { closeCardCreateDictionary } = useAddDictionaryStore();

  const { setDictionaries } = useDictionariesStore();

  const loadDictionaries = async () => {
    const data = await getDictionaries();
    setDictionaries(data);
  };

  const handleCreateDictionary = async () => {
    if (!selectedLearningLanguage || !selectedTranslationLanguage) return;

    const data: CreateDictionaryRequest = {
      name: `${selectedLearningLanguage.label} - ${selectedTranslationLanguage.label}`,
      main_language: selectedLearningLanguage.value,
      secondary_language: selectedTranslationLanguage.value,
    };

    await createDictionary(data);

    setSelectedLearningLanguage(null);
    setSelectedTranslationLanguage(null);

    await loadDictionaries();
    closeCardCreateDictionary();
  };

  return (
    <li className={cn(c.card, c.cardInner, s.cardAddDictionary)}>
      <DropdownSelect
        dropdownItems={LANGUAGES_DROPDOWN_OPTIONS}
        label="Learning language"
        onSelect={({ newSelectedItem }) =>
          setSelectedLearningLanguage(newSelectedItem)
        }
        selectedValue={selectedLearningLanguage?.value ?? null}
      />

      <DropdownSelect
        dropdownItems={LANGUAGES_DROPDOWN_OPTIONS}
        label="Translation language"
        onSelect={({ newSelectedItem }) =>
          setSelectedTranslationLanguage(newSelectedItem)
        }
        selectedValue={selectedTranslationLanguage?.value ?? null}
      />

      <div className={s.btnsWrapper}>
        <TextButton
          as="button"
          onClick={closeCardCreateDictionary}
        >
          Cancel
        </TextButton>

        <FilledButton
          as="button"
          onClick={handleCreateDictionary}
        >
          Create
        </FilledButton>
      </div>
    </li>
  );
};
