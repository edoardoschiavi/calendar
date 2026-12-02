import React from "react";

import {
  Clock,
  Users,
  Trash2,
  Check,
} from "lucide-react";

import ModalShell from "../components/ModalShell";

import {
  fmtTime,
} from "../utils/dateUtils";

import {
  styles,
} from "../styles/calendarStyles";

export default function LessonDetailModal({
  lesson,
  onClose,
  onConfirm,
  onDelete,
}) {
  const isDraft =
    lesson.status === "DRAFT";

  return (
    <ModalShell
      onClose={onClose}
      title={
        isDraft
          ? "Lezione in bozza"
          : "Lezione confermata"
      }
      subtitle={lesson.startTime.toLocaleDateString(
        "it-IT",
        {
          weekday: "long",
          day: "numeric",
          month: "long",
        }
      )}
    >
      <div
        style={styles.detailBody}
      >
        <div
          style={styles.detailRow}
        >
          <Clock
            size={16}
            color="#605E5C"
          />

          <span>
            {fmtTime(
              lesson.startTime
            )}{" "}
            –
            {" "}
            {fmtTime(
              lesson.endTime
            )}
          </span>
        </div>

        <div
          style={styles.detailRow}
        >
          <Users
            size={16}
            color="#605E5C"
          />

          <span>
            {(lesson.users || [])
              .length
              ? lesson.users
                  .map(
                    (u) =>
                      `${u.firstName} ${u.lastName}`
                  )
                  .join(", ")
              : "Nessun allievo associato"}
          </span>
        </div>

        <div
          style={styles.seam}
        />

        {isDraft ? (
          <div
            style={
              styles.modalActions
            }
          >
            <button
              style={
                styles.dangerBtn
              }
              onClick={onDelete}
            >
              <Trash2
                size={16}
              />
              {" "}
              Elimina
            </button>

            <button
              style={
                styles.primaryBtn
              }
              onClick={onConfirm}
            >
              <Check
                size={16}
              />
              {" "}
              Conferma
              lezione
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
            }}
          >
            <p
              style={
                styles.hintText
              }
            >
              Questa lezione è
              confermata.
            </p>

            <button
              style={
                styles.dangerBtn
              }
              onClick={onDelete}
            >
              <Trash2
                size={16}
              />
              {" "}
              Elimina
            </button>
          </div>
        )}
      </div>
    </ModalShell>
  );
}