type TimeParts = {
  hours: number;
  minutes: number;
  seconds: number;
};

export const convertSecondsToTimeParts = (secondsNumber: number) => {
  const hoursCalculated: number = Math.trunc(secondsNumber / 3600);

  const minutesCalculated: number = Math.trunc(
    (secondsNumber - hoursCalculated * 3600) / 60
  );

  const secondsSumOfMinutesAndHours: number =
    hoursCalculated * 3600 + minutesCalculated * 60;

  const secondsCalculated: number = Math.trunc(
    secondsNumber - secondsSumOfMinutesAndHours
  );

  const returnData: TimeParts = {
    hours: hoursCalculated,
    minutes: minutesCalculated,
    seconds: secondsCalculated,
  };

  return returnData;
};
