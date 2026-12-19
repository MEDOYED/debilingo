import { convertSecondsToTimeParts } from "../convert-seconds-to-time-parts/convert-seconds-to-time-parts";

type TimeStringFormat = "clock" | "clockWithSpaces" | "compactWithUnitSuffixes";

type ConvertSecondsToTimeStringArgs = {
  timeInSeconds: number;
  format: TimeStringFormat;
};

export const convertSecondsToTimeString = ({
  timeInSeconds,
  format,
}: ConvertSecondsToTimeStringArgs): string => {
  const { hours, minutes, seconds } = convertSecondsToTimeParts(timeInSeconds);

  const clockHours = hours < 10 ? `0${hours}` : hours;
  const clockMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const clockSeconds = seconds < 10 ? `0${seconds}` : seconds;

  // return example: 14:36:10
  const clockString = `${clockHours}:${clockMinutes}:${clockSeconds}`;

  // return example: 14 : 36 :10
  const clockWithSpacesString = `${clockHours} : ${clockMinutes} : ${clockSeconds}`;

  // return example: 14h 36m 10s
  const compactWithUnitSuffixesString = `${hours > 0 ? `${hours}h ` : ""}${minutes > 0 ? `${minutes}m ` : ""}${seconds}s`;

  let formattedTime: string;

  if (format === "clock") {
    formattedTime = clockString;
  } else if (format === "clockWithSpaces") {
    formattedTime = clockWithSpacesString;
  } else {
    formattedTime = compactWithUnitSuffixesString;
  }

  return formattedTime;
};
