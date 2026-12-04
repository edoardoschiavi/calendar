import React from "react";

import { HOURS } from "../constants/calendarConstants";
import { isSameDay, fmtDayLabel } from "../utils/dateUtils";
import { styles } from "../styles/calendarStyles";
import LessonBlock from "./LessonBlock";

export default function WeekGrid({
  days,
  selectedDay,
  lessons,
  loading,
  isMobile,
  mobileDayView,
  onDaySelect,
  onSlotClick,
  onLessonClick,
  onSwipeLeft,
  onSwipeRight,
}) {
  const today = new Date();
  const touchRef = React.useRef(null);
  const previousSelectedDayRef = React.useRef(selectedDay);
  const [slideDirection, setSlideDirection] = React.useState("left");

  React.useEffect(() => {
    const previousDay = previousSelectedDayRef.current;

    if (
      previousDay &&
      selectedDay &&
      !isSameDay(previousDay, selectedDay)
    ) {
      setSlideDirection(selectedDay > previousDay ? "left" : "right");
    }

    previousSelectedDayRef.current = selectedDay;
  }, [selectedDay]);

  function lessonsForDay(day) {
    return lessons
      .filter((lesson) => isSameDay(lesson.startTime, day))
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  }

  function handleTouchStart(event) {
    if (!isMobile) return;

    const touch = event.touches[0];
    touchRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(event) {
    if (!isMobile || !touchRef.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchRef.current.x;
    const deltaY = Math.abs(touch.clientY - touchRef.current.y);

    // Consideriamo soltanto gesti chiaramente orizzontali: lo scroll verticale
    // della griglia degli orari continua a funzionare normalmente.
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > deltaY * 1.2) {
      if (deltaX < 0) onSwipeLeft?.();
      else onSwipeRight?.();
    }

    touchRef.current = null;
  }

  function handleTouchCancel() {
    touchRef.current = null;
  }

  const bodyDays = mobileDayView ? [selectedDay] : days;

  return (
    <div
      style={{ ...styles.grid, ...(isMobile ? { touchAction: "pan-y" } : {}) }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <div
        style={
          mobileDayView
            ? {
                ...styles.gridHeadRow,
                padding: "5px 4px",
                justifyContent: "space-between",
                background: "#FFFFFF",
              }
            : styles.gridHeadRow
        }
      >
        {!mobileDayView && <div style={styles.gutterCell} />}

        {days.map((day) => {
          const isSelected = isSameDay(day, selectedDay);
          const isToday = isSameDay(day, today);
          const hasLessons = lessonsForDay(day).length > 0;
          const dayLabel = fmtDayLabel(day).split(" ")[0];

          const dayContent = (
            <>
              <span
                style={{
                  ...styles.dayHeadLabel,
                  ...(mobileDayView
                    ? {
                        fontSize: 10,
                        fontWeight: 600,
                        color: isSelected ? "#0078D4" : "#6B7280",
                      }
                    : {}),
                }}
              >
                {dayLabel}
              </span>

              <span
                style={
                  mobileDayView
                    ? {
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 17,
                        fontWeight: 700,
                        fontFamily: "'Inter', system-ui, sans-serif",
                        color: isSelected ? "#FFFFFF" : "#323130",
                        background: isSelected ? "#0078D4" : "transparent",
                        border:
                          isToday && !isSelected
                            ? "1px solid #0078D4"
                            : "1px solid transparent",
                      }
                    : {
                        ...styles.dayHeadNum,
                        ...(isToday ? styles.dayHeadNumToday : {}),
                      }
                }
              >
                {day.getDate()}
              </span>

              {mobileDayView && (
                <span
                  aria-hidden="true"
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: hasLessons
                      ? isSelected
                        ? "#FFFFFF"
                        : "#16A36A"
                      : "transparent",
                    marginTop: 1,
                  }}
                />
              )}
            </>
          );

          if (isMobile) {
            return (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => onDaySelect?.(day)}
                aria-label={`Seleziona ${day.toLocaleDateString("it-IT", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}`}
                aria-pressed={isSelected}
                style={{
                  ...styles.dayHeadCell,
                  flex: "1 1 0",
                  minWidth: 0,
                  padding: mobileDayView ? "5px 0 3px" : "10px 0",
                  gap: mobileDayView ? 2 : 3,
                  borderLeft: mobileDayView ? "none" : styles.dayHeadCell.borderLeft,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                {dayContent}
              </button>
            );
          }

          return (
            <div key={day.toISOString()} style={styles.dayHeadCell}>
              <span
                style={{
                  ...styles.dayHeadNum,
                  ...(isToday ? styles.dayHeadNumToday : {}),
                }}
              >
                {day.getDate()}
              </span>
              <span style={styles.dayHeadLabel}>{dayLabel}</span>
            </div>
          );
        })}
      </div>

      <div style={styles.gridBody}>
        <div style={styles.gutterCol}>
          {HOURS.map((hour) => (
            <div key={hour} style={styles.hourLabel}>
              {String(hour).padStart(2, "0")}:00
            </div>
          ))}
        </div>

        {bodyDays.map((day) => (
          <div
            key={day.toISOString()}
            style={{
              ...styles.dayCol,
              ...(mobileDayView
                ? {
                    animation: `daySlideInFrom${
                      slideDirection === "left" ? "Right" : "Left"
                    } 230ms cubic-bezier(0.22, 1, 0.36, 1) both`,
                  }
                : {}),
            }}
          >
            {HOURS.map((hour) => (
              <div
                key={hour}
                style={styles.hourCell}
                onClick={() => onSlotClick?.(day, hour)}
              />
            ))}

            {lessonsForDay(day).map((lesson) => (
              <LessonBlock
                key={lesson.id}
                lesson={lesson}
                onClick={() => onLessonClick?.(lesson)}
              />
            ))}
          </div>
        ))}
      </div>

      {loading && (
        <div style={styles.loadingOverlay}>Caricamento…</div>
      )}

      {isMobile && (
        <style>{`
          @keyframes daySlideInFromRight {
            from { opacity: 0.55; transform: translateX(28px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes daySlideInFromLeft {
            from { opacity: 0.55; transform: translateX(-28px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .calendar-day-slide { animation: none !important; }
          }
        `}</style>
      )}
    </div>
  );
}
