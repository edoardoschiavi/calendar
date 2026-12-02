import React, { useState } from "react";

import ModalShell from "../components/ModalShell";

import {
  styles,
} from "../styles/calendarStyles";

export default function SettingsModal({
  apiBase,
  onSave,
  onClose,
}) {
  const [value, setValue] =
    useState(apiBase);

  return (
    <ModalShell
      onClose={onClose}
      title="Impostazioni"
      subtitle="Indirizzo del backend"
    >
      <form
        style={styles.form}
        onSubmit={(e) => {
          e.preventDefault();

          onSave(
            value.replace(
              /\/$/,
              ""
            )
          );
        }}
      >
        <div
          style={styles.formRow}
        >
          <label
            style={styles.label}
          >
            API base URL
          </label>

          <input
            value={value}
            onChange={(e) =>
              setValue(
                e.target.value
              )
            }
            style={styles.input}
            placeholder="https://api.example.com"
          />
        </div>

        <div
          style={
            styles.modalActions
          }
        >
          <button
            type="submit"
            style={
              styles.primaryBtn
            }
          >
            Salva
          </button>
        </div>
      </form>
    </ModalShell>
  );
}