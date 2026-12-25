type UpdatesData = {
  version: string;
  date: string;
  manHours: string;
  features: string[] | null;
  improvements: string[] | null;
  fixes: string[] | null;
  dx?: string[];
  contributors: string[];
};

export const UPDATES_DATA: UpdatesData[] = [
  {
    version: "1.1.3",
    date: "20.12.2026",
    manHours: "10",
    features: null,
    improvements: [
      "home page: improve user interface for profile card",
      "add russian language as possible option when user create new dictionary",
    ],
    fixes: [
      "Home page: fix time displaying for time from 0 seconds to 10 minuter in activity heatmap",
      "home page: profile card - daily streak card overflow on small screen 300px to 350px",
      "all web-aplication's pages: fix layout difference on different devices. Add one font Mulish and connect it, so now the size is the same on each phone and pc",
    ],
    contributors: ["Maksym Mokriakov"],
  },
  {
    version: "1.0.0",
    date: "16.12.2026",
    manHours: "3",
    features: ["debilingo.com domain"],
    improvements: null,
    fixes: null,
    contributors: ["Maksym Mokriakov"],
  },
  {
    version: "0.11.9",
    date: "15.12.2026",
    manHours: "34",
    features: [
      "Dictionary page: add search source word functionality",
      "Word Typing Game: check is word correct on Enter key down",
    ],
    improvements: [
      "Smooth rotation animation for chevron up/down on open/close state",
      "Reduce loading words time",
      "Activity heatmap on home page: increase day square size by 50%, improve layout and styles for selected date and stydy time",
      "Game result screen: improve layout and styles",
      "When you click on 'Add word' button on dictionary card you will be navigate into this dictionary page and create word modal was opened by default",
      "Translate from ukrainian to english create new dictionary card",
    ],
    fixes: [
      "Quiz Game: stop and reset timers after game is ended",
      "Quiz Game: show correct XP (before/after game) on results screen",
      "Home page: fix dispalyed minutes in activity heatmap's study timer. Bug: when user has 10m:33s that display 1m:33s. Now it display it correctly",
    ],
    contributors: ["Maksym Mokriakov", "stKomendant"],
  },
  {
    version: "0.11.0",
    date: "19.11.2026",
    manHours: "11",
    features: ["Add heatmap for every day study time on home page"],
    improvements: null,
    fixes: null,
    contributors: ["Maksym Mokriakov"],
  },
  {
    version: "0.10.15",
    date: "17.11.2026",
    manHours: "17",
    features: null,
    improvements: [
      "Optimized time tracking stats calculation: all heavy calculations are now done directly inside the database, making stats load significantly faster with much less server and database load",
    ],
    fixes: [
      "Fixed critical bug on time tracker page where 'all time' period showed 0 hours for newer trackers or cut off total hours for older ones (caused by database query row limits). Now all periods calculate 100% of tracked time accurately",
      "Fixed issue where trackers without tags could crash or display 00:00:00 time",
    ],
    dx: [
      "Added an automated SQL database migrations system (npm run db:migrate). Now any developer can clone the repository, easily work on the backend, and write/run database migrations locally without the risk of breaking production",
    ],
    contributors: ["Maksym Mokriakov"],
  },
  {
    version: "0.10.11",
    date: "18.10.2026",
    manHours: "38",
    features: [
      "In 'Word Typing' game add dropdown select where user can choose game duration: 1min. or 2 min. or 3 min.",
      "In 'Word Typing' game add dropdown select where user can choose keyboard type: system keyboard or debilingo keyboard",
      "In create word modal on dictionary page add paste text button for improve users expireance filled word card",
      "Game Quiz: add  dropdown selecte where user can choose game duration",
      "Game Quiz: add results screen",
    ],
    improvements: [
      "disable scale page using two fingers on mobile devices",
      "iprove dropdown select component",
      "loading and disable state on submitting loading when creating new word",
      "UI: of first screen on Quiz Game page",
    ],
    fixes: [
      "bug in Quiz and Word Typing games: when user get 1 xp for correct selection word and click on stop button he recieve 13xp. 12 xp for game time. But if he play 10 seconds only he must get only 1px for game time. Now it works correct and user get 1px for each 10s of his game",
      "fix bug: when create new word loading user can click on Create button multiple time and create a few exactly the same words",
      "Translate Слово to Word in create word modal on dictionary page",
    ],
    contributors: ["Maksym Mokriakov"],
  },
  {
    version: "0.10.0",
    date: "02.09.2026",
    manHours: "10",
    features: [
      "Added Word-typing game, added games page with two games Quiz and Word-typing, modified card in Quiz game and add speaker on word in card... ",
    ],
    improvements: null,
    fixes: null,
    contributors: ["Daniil Riazanov"],
  },
  {
    version: "0.9.0",
    date: "30.08.2026",
    manHours: "2",
    features: [
      "New aplication for cat catch. New three pages for it: map, collection and catch cat page",
    ],
    improvements: null,
    fixes: null,
    contributors: ["Mokriakov Maksym"],
  },
  {
    version: "0.8.3",
    date: "28.08.2026",
    manHours: "1",
    features: null,
    improvements: null,
    fixes: [
      "bug on time tracker page: if user click fast two times on few timers now it is not start second timer and page does not crushed. Only one timer can be started. New timer can be started only if prev timer has beed stoped",
    ],
    contributors: ["Mokriakov Maksym"],
  },
  {
    version: "0.8.2",
    date: "25.08.2026",
    manHours: "0.5",
    features: null,
    improvements: [
      "Colors for correct/incorrect state for main word card in quiz game",
    ],
    fixes: [
      "xp balance for quiz game: now for correct answer: +1px, for incorrect answer: -1px, and for each 10 seconds of game: +1px. For 120 sec game you recive 12xp for time",
    ],
    contributors: ["Mokriakov Maksym"],
  },
  {
    version: "0.8.0",
    date: "22.08.2026",
    manHours: "14",
    features: [
      "Added a Quiz game with a progress bar, dictionary selection, XP rewards for correct answers, answer validation, incorrect answer handling, and sound effects for correct and incorrect answers.",
    ],
    improvements: null,
    fixes: null,
    contributors: ["Riazanov Daniil, Mokriakov Maksym"],
  },
  {
    version: "0.7.9",
    date: "19.08.2026",
    manHours: "16",
    features: [
      "Now in edit word mode you can add more examples, definitions and translations",
      "Add period 1d, 7d, 30d, all time for time tracker page",
    ],
    improvements: [
      "If in edit mode you don't change anything and click on save button, it save instantly without loading time",
    ],
    fixes: [
      "After unpinning a word it jumped to the top of the dictionary. Now it goes right under the pinned words and takes its place by date",
    ],
    contributors: [
      "Riazanov Daniil, Maksym Mokriakov [Medoed], Selim Gandymov",
    ],
  },
  {
    version: "0.7.5",
    date: "01.08.2026",
    manHours: "24",
    features: [
      "New page - Habit tracker based on Time tracker page. Help users make a new habits, helps do some things consistency day after day",
    ],
    improvements: ["Display study time in HH:MM:SS format on the leaderboard."],
    fixes: [
      "Error on habit tracker page when add tracker without some time sessions in date range",
    ],
    contributors: ["Selim Gandymov, Maksym Mokriakov [Medoed]"],
  },
  {
    version: "0.6.3",
    date: "27.07.2026",
    manHours: "6",
    features: null,
    improvements: ["translate all static text to english"],
    fixes: [
      'Fix voice speech on some iPhones and android. Try to use "Samantha" voice for all spoilers by default',
    ],
    contributors: ["Riazanov Daniil, Medoyed (Maksym Mokriakov)"],
  },
  {
    version: "0.6.1",
    date: "26.07.2026",
    manHours: "2",
    features: ["Navigation menu", "Move money activity calendar to apart page"],
    improvements: null,
    fixes: null,
    contributors: ["Medoyed"],
  },
  {
    version: "0.5.1",
    date: "25.07.2026",
    manHours: "5",
    features: [
      "Add a stopwatch loading indicator to the time tracking page.",
      "shuffle and unshuffle words in dictionary page",
    ],
    improvements: null,
    fixes: null,
    contributors: ["Medoyed", "Riazanov Daniil"],
  },
  {
    version: "0.4",
    date: "23.07.2026",
    manHours: "23",
    features: [
      "Increase xp at the same value of daily streak when daily streak is increase by one. For example if you have 23 days in daily streak and you on next day click on spoiler you increase your total xp count by +24xp for 24 daily streak and +1xp for spoiler. Note: that work one time per day",
      "Allow users to manually stop the XP timer by clicking on it and send the accumulated study data",
      "Allow users to play words in the main dictionary column by clicking on them",
      "Add the ability to open real-life video examples of words through YouGlish from the detailed word information section",
    ],
    improvements: [
      "Impove modal for creation new word on dictionary page: improve clear and delete unnecessary inputs, add icons for that actions (clear and delete), add padding-right for this buttons",
    ],
    fixes: [
      "Fix 404 errors when accessing dictionary routes after page reload or prolonged inactivity",
    ],
    contributors: ["Medoyed", "Riazanov Daniil"],
  },
  {
    version: "0.3",
    date: "03.07.2026",
    manHours: "22",
    features: [
      "Create new page: Time tracker. On this page you can track your time and how you spend your life! You can create your own time trackers and group them using  your own tags. Example usage: you create new tag with name 'sport' and create a few trackers for exampme 'gym' and use this tag 'sport'. You can create unlimitad tags and time trackers. Recomended to use time tracker 24/7, even your sleeping. In future updates you will can see all full statistics for ",
    ],
    improvements: ["Version modal window refactor"],
    fixes: null,
    contributors: ["Medoyed"],
  },
  {
    version: "0.2",
    date: "24.06.2026",
    manHours: "24",
    features: [
      "Modal window with update versions descriptions",
      "The ability to edit words",
    ],
    improvements: ["Loading speed of the words"],
    fixes: [
      "Fixed appearance the annoying left/right action buttons when scrolling vertically through the dictionary.",
      "Fixed an issue where words from the previous dictionary remained visible while new w loading during a dictionary switch.",
    ],
    contributors: ["Medoyed"],
  },
];
