import React from "react";

import { HOURS } from "../constants/calendarConstants";

import { fmtTime } from "../utils/dateUtils";

import {
  styles,
} from "../styles/calendarStyles";

export default function LessonBlock({
  lesson,
  onClick,
}) {
  const startHour =
    lesson.startTime.getHours() +
    lesson.startTime.getMinutes() / 60;

  const endHour =
    lesson.endTime.getHours() +
    lesson.endTime.getMinutes() / 60;

  const top =
    (startHour - HOURS[0]) * 56;

  const height = Math.max(
    (endHour - startHour) * 56 - 4,
    28
  );

  const isDraft =
    lesson.status === "DRAFT";

  const names = (
    lesson.users || []
  )
    .map(
      (u) =>
        `${u.firstName} ${
          u.lastName?.[0] || ""
        }.`
    )
    .join(", ");

  return (
    <button
      onClick={onClick}
      style={{
        ...styles.lessonBlock,
        top,
        height,
        background: isDraft
          ? "#FFFDF0"
          : "#00A3A3",
        border: isDraft
          ? "1.5px dashed #C99A3C"
          : "none",
        color: isDraft
          ? "#605E5C"
          : "#ffffff",
      }}
    >
      <span
        style={
          styles.lessonBlockTime
        }
      >
        {fmtTime(
          lesson.startTime
        )}
      </span>

      <span
        style={
          styles.lessonBlockNames
        }
      >
        {names ||
          "Nessun allievo"}
      </span>
    </button>
  );
}