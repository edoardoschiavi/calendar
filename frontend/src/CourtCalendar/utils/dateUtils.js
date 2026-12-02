import { DAY_MS } from "../constants/calendarConstants";

export function startOfWeek(dateValue) {
  const date = new Date(dateValue);

  const day = date.getDay();

  const diff =
    (day === 0 ? -6 : 1) - day;

  date.setDate(date.getDate() + diff);
  date.setHours(0, 0, 0, 0);

  return date;
}

export function addDays(date, days) {
  return new Date(
    date.getTime() + days * DAY_MS
  );
}

export function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function fmtDayLabel(date) {
  return date.toLocaleDateString(
    "it-IT",
    {
      weekday: "short",
      day: "numeric",
    }
  );
}

export function fmtMonthYear(date) {
  const value =
    date.toLocaleDateString("it-IT", {
      month: "long",
      year: "numeric",
    });

  return (
    value.charAt(0).toUpperCase() +
    value.slice(1)
  );
}

export function fmtTime(date) {
  return date.toLocaleTimeString(
    "it-IT",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

export function toLocalInputValue(date) {
  const pad = (n) =>
    String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(
    date.getMonth() + 1
  )}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}