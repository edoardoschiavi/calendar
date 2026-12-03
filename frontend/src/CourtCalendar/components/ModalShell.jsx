import React from "react";
import { X } from "lucide-react";

import useIsMobile from "../hooks/useIsMobile";

import {
  styles,
} from "../styles/calendarStyles";

export default function ModalShell({
  title,
  subtitle,
  onClose,
  children,
}) {
  const isMobile =
    useIsMobile();

  return (
    <div
      style={{
        ...styles.overlay,
        ...(isMobile
        ? styles.overlayMobile
        : {}),
        backdropFilter:
        "blur(6px)",
        animation:
        "fadeIn .18s ease-out",
      }}
      onClick={onClose}
    >
      <div
        style={{
          ...styles.modal,
            ...(isMobile
            ? styles.modalMobile
            : {}),

            borderRadius: 22,

            boxShadow:
            "0 20px 50px rgba(0,0,0,.18)",

            animation:
            "modalIn .22s ease-out",
        }}
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <div
          style={styles.modalHead}
        >
          <div>
            <h2
              style={
                styles.modalTitle
              }
            >
              {title}
            </h2>

            {subtitle && (
              <p
                style={
                  styles.modalSubtitle
                }
              >
                {subtitle}
              </p>
            )}
          </div>

          <button
            style={
              styles.closeBtn
            }
            onClick={onClose}
            aria-label="Chiudi"
          >
            <X size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}