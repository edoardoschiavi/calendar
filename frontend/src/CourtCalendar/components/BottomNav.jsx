import React from "react";

import {
  Users,
  Plus,
  Settings,
} from "lucide-react";

import {
  styles,
} from "../styles/calendarStyles";

export default function BottomNav({
  onNew,
  onStudents,
  onSettings,
  draftCount,
}) {
  return (
    <nav style={styles.bottomNav}>
      <button
        style={styles.bottomNavItem}
        onClick={onStudents}
      >
        <Users size={22} />

        <span
          style={styles.bottomNavLabel}
        >
          Allievi
        </span>
      </button>

      <button
        style={styles.bottomNavNewBtn}
        onClick={onNew}
        aria-label="Nuova lezione"
      >
        <Plus
          size={26}
          strokeWidth={2.5}
        />

        {draftCount > 0 && (
          <span
            style={
              styles.bottomNavBadge
            }
          >
            {draftCount}
          </span>
        )}
      </button>

      <button
        style={styles.bottomNavItem}
        onClick={onSettings}
      >
        <Settings size={22} />

        <span
          style={styles.bottomNavLabel}
        >
          Impostazioni
        </span>
      </button>
    </nav>
  );
}