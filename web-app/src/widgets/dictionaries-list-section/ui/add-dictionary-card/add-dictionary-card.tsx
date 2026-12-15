import { cn } from "@uniprint/classnames";

import {
  getDictionaries,
  createDictionary,
  useDictionariesStore,
} from "@entities/dictionary";
import { FilledButton, TextButton } from "@shared/ui/buttons";
import {
  DropdownSelect,
  type DropdownOption,
} from "@shared/ui/dropdown-select";

import { useAddDictionaryStore } from "../../model/use-add-dictionary-store";
// import { LanguageField } from "../language-field/language-field";

import c from "../../styles/common.module.scss";
import s from "./add-dictionary-card.module.scss";
import { useState } from "react";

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
];

export const AddDictionaryCard = () => {
  const [selectedLearningLanguage, setSelectedLearningLanguage] =
    useState<DropdownOption | null>(null);
  const [selectedTranslationLanguage, setSelectedTranslationLanguage] =
    useState<DropdownOption | null>(null);

  const {
    mainLanguage,
    // setMainLanguage,
    secondaryLanguage,
    // setSecondaryLanguage,
    closeCardCreateDictionary,
    resetFields,
  } = useAddDictionaryStore();

  const { setDictionaries } = useDictionariesStore();

  const loadDictionaries = async () => {
    const data = await getDictionaries();
    setDictionaries(data);
  };

  const data = {
    name: `${mainLanguage} - ${secondaryLanguage}`,
    main_language: mainLanguage,
    secondary_language: secondaryLanguage,
  };

  const handleCreateDictionary = async () => {
    await createDictionary(data);
    resetFields();
    loadDictionaries();
    closeCardCreateDictionary();
  };

  return (
    <li className={cn(c.card, c.cardInner, s.cardAddDictionary)}>
      {/* <LanguageField
        variant="main"
        value={mainLanguage}
        onChange={setMainLanguage}
      /> */}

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

      {/* <LanguageField
        variant="secondary"
        value={secondaryLanguage}
        onChange={setSecondaryLanguage}
      /> */}

      <div className={s.btnsWrapper}>
        <TextButton
          as="button"
          onClick={closeCardCreateDictionary}
        >
          Відмінити
        </TextButton>

        <FilledButton
          as="button"
          onClick={handleCreateDictionary}
        >
          Створити
        </FilledButton>
      </div>
    </li>
  );
};
