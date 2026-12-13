import { useEffect, useState } from "react";

import { getDictionaries, useDictionariesStore } from "@entities/dictionary";
import { GAME_DURATIONS } from "@shared/config/games";
import type { GameScreen as GameScreenType } from "@shared/types";
import { FilledButton } from "@shared/ui/buttons";
import {
  DropdownSelect,
  type DropdownOption,
} from "@shared/ui/dropdown-select";
import { GameResultsScreen } from "@widgets/game-results-screen";

import s from "./game-word-typing-page.module.scss";
import { GameScreen } from "./ui/game-screen/game-screen";

type KeyboardOptions = "System keyboard" | "On-screen keyboard";

const KEYBOARD_OPTIONS: KeyboardOptions[] = [
  "System keyboard",
  "On-screen keyboard",
];

export const GameWordTypingPage = () => {
  const { dictionaries, setDictionaries } = useDictionariesStore();

  const [screen, setScreen] = useState<GameScreenType>("setup");
  const [selectedDictionaryId, setSelectedDictionaryId] = useState<
    string | null
  >(null);
  const [selectedKeyboard, setSelectedKeyboard] = useState<KeyboardOptions>(
    KEYBOARD_OPTIONS[0]
  );
  const [selectedGameDuration, setSelectedGameDuration] = useState<number>(
    GAME_DURATIONS[1].value
  );

  const preparedDictionariesToDropdown: DropdownOption[] = dictionaries.map(
    (dictionary) => {
      return {
        value: dictionary.id,
        label: dictionary.main_language,
      };
    }
  );

  useEffect(() => {
    const firstLoad = async () => {
      if (dictionaries.length !== 0) return;

      const data = await getDictionaries();

      setDictionaries(data);
    };

    firstLoad();
  }, []);

  return (
    <main className={s.page}>
      {screen === "setup" && (
        <div className={s.container}>
          <div className={s.titleAndSelectWrapper}>
            <h1 className={s.gameName}>Word Typing</h1>

            <DropdownSelect
              dropdownItems={preparedDictionariesToDropdown}
              selectedValue={selectedDictionaryId}
              onSelect={({ newSelectedItem }) =>
                setSelectedDictionaryId(newSelectedItem.value)
              }
              label="Choose language"
            />

            <DropdownSelect
              dropdownItems={GAME_DURATIONS}
              label="Game duration"
              selectedValue={selectedGameDuration}
              onSelect={({ newSelectedItem }) =>
                setSelectedGameDuration(newSelectedItem.value)
              }
            />

            <DropdownSelect
              dropdownItems={KEYBOARD_OPTIONS}
              onSelect={({ newSelectedItem }) =>
                setSelectedKeyboard(newSelectedItem.label as KeyboardOptions)
              }
              label="Choose keyboard type"
              selectedValue={selectedKeyboard}
            />
          </div>

          <FilledButton
            as="button"
            onClick={() => setScreen("game")}
            disabled={!selectedDictionaryId}
            size="large"
          >
            Start game
          </FilledButton>
        </div>
      )}

      {screen === "game" && selectedDictionaryId && (
        <GameScreen
          setScreen={setScreen}
          dictionaryId={selectedDictionaryId}
          gameDuration={selectedGameDuration}
        />
      )}

      {screen === "results" && (
        <GameResultsScreen
          onPlayAgain={() => setScreen("game")}
          onNavigateToSetupScreen={() => setScreen("setup")}
        />
      )}
    </main>
  );
};
