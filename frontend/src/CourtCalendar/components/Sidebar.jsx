import React from "react";

import {
  CircleDot,
  Plus,
  Users,
  Settings,
  X,
} from "lucide-react";

import {
  styles,
} from "../styles/calendarStyles";

export default function Sidebar({
  onNew,
  onStudents,
  onSettings,
  lessonsCount,
  draftCount,
  isMobile,
  showMenu,
  onClose,
}) {
  const dynamicSidebarStyle = {
    ...styles.sidebar,

    ...(isMobile
      ? {
          position: "fixed",
          top: 0,
          left: showMenu ? 0 : -240,
          bottom: 0,
          zIndex: 100,
          boxShadow: showMenu
            ? "5px 0 25px rgba(0,0,0,0.15)"
            : "none",
          transition:
            "left 0.25s ease-in-out",
        }
      : {}),
  };

  return (
    <>
      {isMobile && showMenu && (
        <div
          style={
            styles.sidebarOverlay
          }
          onClick={onClose}
        />
      )}

      <aside
        style={dynamicSidebarStyle}
      >
        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={styles.brand}
          >
            <CircleDot
              size={22}
              color="#0078D4"
              strokeWidth={2.5}
            />

            <span
              style={
                styles.brandText
              }
            >
              Court
            </span>
          </div>

          {isMobile && (
            <button
              style={
                styles.closeBtn
              }
              onClick={onClose}
              aria-label="Chiudi menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          style={styles.newBtn}
          onClick={onNew}
        >
          <Plus size={18} />
          {" "}
          Nuova lezione
        </button>

        <nav
          style={styles.navList}
        >
          <button
            style={
              styles.navItem
            }
            onClick={onStudents}
          >
            <Users size={17} />
            {" "}
            Allievi
          </button>

          <button
            style={
              styles.navItem
            }
            onClick={onSettings}
          >
            <Settings
              size={17}
            />
            {" "}
            Impostazioni
          </button>
        </nav>

        <div
          style={styles.statsBox}
        >
          <div
            style={
              styles.statsLine
            }
          >
            <span
              style={styles.dot(
                "#00A3A3"
              )}
            />
            {" "}
            {lessonsCount}
            {" "}
            lezioni questa
            settimana
          </div>

          <div
            style={
              styles.statsLine
            }
          >
            <span
              style={styles.dot(
                "#C99A3C"
              )}
            />
            {" "}
            {draftCount}
            {" "}
            in bozza
          </div>
        </div>

        <div
          style={
            styles.sidebarFoot
          }
        >
          Ogni bozza resta
          in attesa di
          conferma.
          <br />
          Tocca una
          lezione per
          gestirla.
        </div>
      </aside>
    </>
  );
}