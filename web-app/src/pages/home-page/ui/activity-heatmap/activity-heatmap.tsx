import { useEffect, useRef, useState } from "react";

import { convertTime } from "@shared/lib/time";

import { getLocalDate } from "./get-local-date";

import { generateHeatmapGrid } from "./generate-heatmap-grid";

import s from "./activity-heatmap.module.scss";

import type { LanguageDailyActivityData } from "./types";

type ActivityHeatmapProps = {
  dailyStats: LanguageDailyActivityData[];
};

export const ActivityHeatmap = ({ dailyStats }: ActivityHeatmapProps) => {
  const heatmapData = generateHeatmapGrid(dailyStats);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const todayDate = getLocalDate();

  const [selectedDate, setSelectedDate] = useState<string>(todayDate);

  //  initial scroll heatmap to end
  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    scrollElement.scrollLeft = 10000;
  }, []);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      scrollElement.scrollLeft += e.deltaY;
    };

    scrollElement.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      scrollElement.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const timeCountInSelectedDate = dailyStats.find(
    (dayStats) => dayStats.date === selectedDate
  );

  const selectedDayConvertedTime = convertTime(
    timeCountInSelectedDate?.study_time_seconds || 0
  );
  const selectedDayConvertedTimeHours = `${selectedDayConvertedTime.hoursString !== "00" ? `${selectedDayConvertedTime.hoursString}h:` : ""}`;

  let selectedDayConvertedTimeMinutes;
  if (selectedDayConvertedTime.minutesString == "00") {
    selectedDayConvertedTimeMinutes = "";
  } else if (selectedDayConvertedTime.minutesString.startsWith("0")) {
    selectedDayConvertedTimeMinutes =
      selectedDayConvertedTime.minutesString.slice(1);
  } else {
    selectedDayConvertedTimeMinutes = `${selectedDayConvertedTime.minutesString}m:`;
  }

  const selectedDayConvertedTimeSeconds = `${selectedDayConvertedTime.secondsString !== "00" ? `${selectedDayConvertedTime.secondsString}s` : "0s"}`;

  const selectedDayConvertedTimeString = `${selectedDayConvertedTimeHours}${selectedDayConvertedTimeMinutes}${selectedDayConvertedTimeSeconds}`;

  return (
    <section className={s.section}>
      <div className={s.block}>
        <div>
          <span className={s.label}>date:</span>
          <div className={s.dataText}>{selectedDate}</div>
        </div>
        <div>
          <span className={s.label}>study time:</span>
          <div className={s.dataText}>{selectedDayConvertedTimeString}</div>
        </div>
      </div>

      <div
        className={s.gridWrapper}
        ref={scrollRef}
      >
        {heatmapData.map((week, index) => (
          <div
            className={s.week}
            key={index}
          >
            {week.map((day) => (
              <div
                className={`${s.day} ${s[`level_${day.activityLevel}`]} ${day.date === selectedDate && s.selectedActive}`}
                onClick={() => setSelectedDate(day.date)}
                key={day.date}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
