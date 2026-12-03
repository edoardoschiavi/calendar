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
    const COLORS = [
        "#2563EB", // blu
        "#059669", // verde
        "#7C3AED", // viola
        "#DC2626", // rosso
        "#EA580C", // arancio
        "#0891B2", // azzurro
    ];

    function getStudentColor() {
        const firstStudent = lesson.users?.[0];

        if (!firstStudent)
            return "#2563EB";

        return COLORS[
            firstStudent.id % COLORS.length
        ];
    }

    const studentColor = getStudentColor();

  return (
    <button
    onClick={onClick}
    onMouseEnter={(e) => {
        e.currentTarget.style.transform =
            "translateY(-2px)";

        e.currentTarget.style.boxShadow =
            "0 8px 20px rgba(0,0,0,0.18)";
    }}

    onMouseLeave={(e) => {
        e.currentTarget.style.transform =
            "translateY(0)";

        e.currentTarget.style.boxShadow =
            "0 4px 12px rgba(0,0,0,0.12)";
    }}
      style={{
        ...styles.lessonBlock,
        top,
        height,

        background: isDraft ? "#FFFDF0" : "#FFFFFF",

        border: isDraft
            ? "1.5px dashed #C99A3C"
            : "1px solid #E5E7EB",

        borderLeft: isDraft
            ? "1.5px dashed #C99A3C"
            : `6px solid ${studentColor}`,

        color: "#111827",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
        cursor: "pointer",
        transition: "transform .15s ease, box-shadow .15s ease",
        overflow: "hidden",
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