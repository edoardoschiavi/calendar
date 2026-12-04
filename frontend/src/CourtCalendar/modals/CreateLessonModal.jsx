import React, { useState } from "react";

import ModalShell from "../components/ModalShell";

import {
  toLocalInputValue,
} from "../utils/dateUtils";

import {
  styles,
} from "../styles/calendarStyles";

export default function CreateLessonModal({
  students,
  initialSlot,
  onClose,
  onSubmit,
}) {
  const now = new Date();

  const defaultStart =
    initialSlot?.start ||
    new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      10,
      0
    );

  const defaultEnd =
    initialSlot?.end ||
    new Date(
      defaultStart.getTime() +
        60 * 60000
    );

  const [start, setStart] =
    useState(
      toLocalInputValue(
        defaultStart
      )
    );

  const [end, setEnd] =
    useState(
      toLocalInputValue(
        defaultEnd
      )
    );

  const [
    selectedIds,
    setSelectedIds,
  ] = useState([]);

  const [
    submitting,
    setSubmitting,
  ] = useState(false);

  function toggleStudent(id) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter(
            (x) => x !== id
          )
        : [...prev, id]
    );
  }

  async function submit(e) {
    e.preventDefault();

    if (!selectedIds || selectedIds.length === 0)
      return;

    if (
      new Date(end) <=
      new Date(start)
    )
      return;

    setSubmitting(true);

    await onSubmit({
      startDate:
        new Date(
          start
        ).toISOString(),
      endDate:
        new Date(
          end
        ).toISOString(),
      userIds: selectedIds,
    });

    setSubmitting(false);
  }

  return (
    <ModalShell
      onClose={onClose}
      title="Nuova lezione"
      subtitle="Verrà salvata come bozza, da confermare dopo"
    >
      <form
        onSubmit={submit}
        style={styles.form}
      >
        <div
          style={styles.formRow}
        >
          <label
            style={styles.label}
          >
            Inizio
          </label>

          <input
            type="datetime-local"
            value={start}
            onChange={(e) =>
              setStart(
                e.target.value
              )
            }
            style={styles.input}
            required
          />
        </div>

        <div
          style={styles.formRow}
        >
          <label
            style={styles.label}
          >
            Fine
          </label>

          <input
            type="datetime-local"
            value={end}
            onChange={(e) =>
              setEnd(
                e.target.value
              )
            }
            style={styles.input}
            required
          />
        </div>

        <div
          style={styles.formRow}
        >
          <label
            style={styles.label}
          >
            Allievi
          </label>

          {students.length ===
          0 ? (
            <p
              style={
                styles.hintText
              }
            >
              Nessun allievo
              disponibile.
            </p>
          ) : (
            <div
              style={
                styles.studentPicker
              }
            >
              {students.map(
                (s) => {
                  const active =
                    selectedIds.includes(
                      s.id
                    );

                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() =>
                        toggleStudent(
                          s.id
                        )
                      }
                      style={{
                        ...styles.studentChip,
                        ...(active
                          ? styles.studentChipActive
                          : {}),
                      }}
                    >
                      {s.firstName}{" "}
                      {s.lastName}
                    </button>
                  );
                }
              )}
            </div>
          )}
        </div>

        <div
          style={
            styles.modalActions
          }
        >
          <button
            type="button"
            style={
              styles.secondaryBtn
            }
            onClick={onClose}
          >
            Annulla
          </button>

          <button
            type="submit"
            style={
              styles.primaryBtn
            }
            disabled={submitting || !selectedIds?.length}
          >
            {submitting
              ? "Salvataggio…"
              : "Crea bozza"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}