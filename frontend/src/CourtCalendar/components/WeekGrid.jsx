import React from "react";

import { HOURS } from "../constants/calendarConstants";

import {
  isSameDay,
  fmtDayLabel,
} from "../utils/dateUtils";

import {
  styles,
} from "../styles/calendarStyles";

import LessonBlock from "./LessonBlock";

export default function WeekGrid({
  days,
  lessons,
  loading,
  onSlotClick,
  onLessonClick,
  onSwipeLeft,
  onSwipeRight,
}) {
  const today = new Date();

  const touchRef =
    React.useRef(null);

  function lessonsForDay(
    day
  ) {
    return lessons
      .filter((l) =>
        isSameDay(
          l.startTime,
          day
        )
      )
      .sort(
        (a, b) =>
          a.startTime -
          b.startTime
      );
  }

  function handleTouchStart(
    e
  ) {
    touchRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }

  function handleTouchEnd(
    e
  ) {
    if (!touchRef.current)
      return;

    const dx =
      e.changedTouches[0]
        .clientX -
      touchRef.current.x;

    const dy =
      Math.abs(
        e.changedTouches[0]
          .clientY -
          touchRef.current.y
      );

    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > dy
    ) {
      if (dx < 0)
        onSwipeLeft?.();
      else
        onSwipeRight?.();
    }

    touchRef.current = null;
  }

  return (
    <div style={styles.grid}>
      <div
        style={
          styles.gridHeadRow
        }
      >
        <div
          style={
            styles.gutterCell
          }
        />

        {days.map((d) => (
          <div
            key={d.toISOString()}
            style={
              styles.dayHeadCell
            }
          >
            <span
              style={{
                ...styles.dayHeadNum,
                ...(isSameDay(
                  d,
                  today
                )
                  ? styles.dayHeadNumToday
                  : {}),
              }}
            >
              {d.getDate()}
            </span>

            <span
              style={
                styles.dayHeadLabel
              }
            >
              {
                fmtDayLabel(
                  d
                ).split(
                  " "
                )[0]
              }
            </span>
          </div>
        ))}
      </div>

      <div
        style={
          styles.gridBody
        }
        onTouchStart={
          handleTouchStart
        }
        onTouchEnd={
          handleTouchEnd
        }
      >
        <div
          style={
            styles.gutterCol
          }
        >
          {HOURS.map((h) => (
            <div
              key={h}
              style={
                styles.hourLabel
              }
            >
              {String(h).padStart(
                2,
                "0"
              )}
              :00
            </div>
          ))}
        </div>

        {days.map((day) => (
          <div
            key={day.toISOString()}
            style={
              styles.dayCol
            }
          >
            {HOURS.map((h) => (
              <div
                key={h}
                style={
                  styles.hourCell
                }
                onClick={() =>
                  onSlotClick?.(
                    day,
                    h
                  )
                }
              />
            ))}

            {lessonsForDay(
              day
            ).map((lesson) => (
              <LessonBlock
                key={lesson.id}
                lesson={lesson}
                onClick={() =>
                  onLessonClick?.(
                    lesson
                  )
                }
              />
            ))}
          </div>
        ))}
      </div>

      {loading && (
        <div
          style={
            styles.loadingOverlay
          }
        >
          Caricamento…
        </div>
      )}
    </div>
  );
}