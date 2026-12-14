export const calculateLevelProgress = (totalXp?: number | null) => {
  if (!totalXp) return { currentLevel: 0, progressPercent: "0" };

  // 1 lvl = 0-100
  // 2 lvl = 101-110
  // 3 lvl = 111-121
  // for 4 lvl need 133

  let currentLevelMaxXp = 100;

  // console.log(`totalXp from props: ${totalXp}`);

  let currentLevel = 0;
  let totalUserXp = totalXp;

  for (let i = 0; currentLevelMaxXp < totalUserXp; i++) {
    totalUserXp = totalUserXp - currentLevelMaxXp;

    // console.log(`totalUserXp in for loop ${i}: ${totalUserXp}`);

    currentLevelMaxXp = Number(
      (currentLevelMaxXp + currentLevelMaxXp / 10).toFixed(0)
    );
    // console.log(`nextLevelXp in for loop ${i}: ${nextLevelXp}`);

    currentLevel = i + 1;

    // console.log(`level ${currentUserLevelXp}: ${nextLevelXp}`);

    // console.log(`--- end of loop ${i} ---`);
  }

  const currentLevelXp = totalUserXp;

  // console.log(`userXpOnCurrentLevel: ${userXpOnCurrentLevel}`);

  // console.log("---");

  const neededXpForNextLevel = currentLevelMaxXp - currentLevelXp;
  // console.log(`neededXpForNextLevel: ${neededXpForNextLevel}`);

  const progressPercent = ((currentLevelXp * 100) / currentLevelMaxXp).toFixed(
    2
  );
  // console.log(`percentageSuccess: ${percentageSuccess}%`);

  const neededPercentageForNextLevel = (100 - Number(progressPercent)).toFixed(
    2
  );
  // console.log(`needPercentageToNextLevel: ${needPercentageToNextLevel}%`);

  return {
    currentLevel,
    currentLevelXp,
    currentLevelMaxXp,
    neededXpForNextLevel,
    progressPercent,
    neededPercentageForNextLevel,
  };
};
