/* ============================================================
   styles — Fluent Corporate Clean Style (#F3F3F3 / #FFFFFF)
   ============================================================ */
export const ROW_H = 56;

export const styles = {
  app: {
    display: "flex",
    minHeight: "100vh",
    background: "#F8FAFC",
    color: "#323130",
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  sidebar: {
    width: 250,
    flexShrink: 0,
    borderRight: "1px solid #E5E7EB",
    padding: "24px 18px",
    display: "flex",
    flexDirection: "column",
    gap: 22,
    background: "#FFFFFF", // Modificato come richiesto,
    boxShadow: "0 1px 6px rgba(0,0,0,.04)"
  },
  sidebarOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.25)",
    zIndex: 99,
  },
  brand: { display: "flex", alignItems: "center", gap: 8, padding: "0 4px" },
  brandText: { fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22, letterSpacing: "-0.02em", color: "#323130" },
  newBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    background: "#0078D4",
    color: "#ffffff",
    border: "none",
    borderRadius: 6,
    padding: "11px 14px",
    fontWeight: 600,
    fontSize: 14.5,
    cursor: "pointer",
  },
  navList: { display: "flex", flexDirection: "column", gap: 2 },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "transparent",
    border: "none",
    color: "#323130",
    fontSize: 14.5,
    fontWeight: 500,
    padding: "9px 8px",
    borderRadius: 6,
    cursor: "pointer",
    textAlign: "left",
  },
  statsBox: {
    marginTop: "auto",
    background: "#FFFFFF",
    border: "1px solid #EDEBE9",
    borderRadius: 8,
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  statsLine: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#605E5C" },
  dot: (color) => ({ width: 8, height: 8, borderRadius: 999, background: color, display: "inline-block", flexShrink: 0 }),
  sidebarFoot: { fontSize: 11.5, color: "#605E5C", lineHeight: 1.5 },

  main: { 
    flex: 1, 
    display: "flex", 
    flexDirection: "column", 
    background: "#FFFFFF", // Griglia e corpo principale bianchi
    minWidth: 0, 
  },
  topbar: { 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between",
    padding: "16px 24px",
    borderBottom: "1px solid #E5E7EB",
    position: "sticky",
    top: 0,
    zIndex: 20,
    background: "#FFFFFF",
    boxShadow:"0 1px 3px rgba(0,0,0,.08)"
  },
  contentArea: {
    flex: 1,
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    background: "#FFFFFF",
  },
  title: { fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 24, margin: 0, letterSpacing: "-0.01em", color: "#323130" },
  weekRange: { color: "#605E5C", fontSize: 14, fontFamily: "'JetBrains Mono', monospace" },
  navBtn: {
    width: 32,
    height: 32,
    borderRadius: 6,
    border: "1px solid #EDEBE9",
    background: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#323130",
  },
  todayBtn: {
    border: "1px solid #D1D5DB",
    background: "#FFFFFF",
    borderRadius: 10,
    padding: "6px 12px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    color: "#323130",
  },

  errorBanner: {
    background: "#FDE7E9",
    border: "1px solid #FBC2C4",
    color: "#A80000",
    padding: "10px 14px",
    borderRadius: 6,
    fontSize: 13.5,
    marginBottom: 14,
  },

  calendarWrap: { flex: 1, position: "relative", border: "1px solid #EDEBE9", borderRadius: 18, background: "#FFFFFF", overflow: "hidden", boxShadow:"0 10px 30px rgba(0,0,0,.06)",},
  grid: { display: "flex", flexDirection: "column", height: "100%", position: "relative", background: "#FFFFFF" },
  gridHeadRow: { display: "flex", borderBottom: "1px solid #EDEBE9", background: "#F3F3F3" },
  gutterCell: { width: 56, flexShrink: 0 },
  dayHeadCell: { flex: 1, padding: "10px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, borderLeft: "1px solid #EDEBE9" },
  dayHeadNum: { fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 700, color: "#323130" },
  dayHeadNumToday: {background: "#0078D4",
  color: "#FFF",
  width: 40,
  height: 40,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto"},
  dayHeadLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em", color: "#6B7280" },

  gridBody: { display: "flex", flex: 1, overflowY: "auto", background: "#FFFFFF" },
  gutterCol: { width: 56, flexShrink: 0, background: "#F3F3F3" },
  hourLabel: { height: ROW_H, fontSize: 11, color: "#605E5C", textAlign: "right", paddingRight: 8, fontFamily: "'JetBrains Mono', monospace", borderTop: "1px solid #EDEBE9" },
  dayCol: { flex: 1, position: "relative", borderLeft: "1px solid #EDEBE9", background: "#FFFFFF" },
  hourCell: { height: ROW_H, borderTop: "1px solid #EDEBE9", cursor: "pointer" },

  lessonBlock: {
    position: "absolute",
    left: 4,
    right: 4,
    borderRadius: 4,
    padding: "6px 8px",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    cursor: "pointer",
    textAlign: "left",
    overflow: "hidden",
  },
  lessonBlockTime: { fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 600, opacity: 0.9 },
  lessonBlockNames: { fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },

  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    padding: "6px 0",
    textAlign: "center",
    fontSize: 12,
    color: "#605E5C",
    background: "rgba(255,255,255,0.85)",
  },

  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 150, padding: 16 },
  modal: { background: "#FFFFFF", borderRadius: 8, width: 440, maxWidth: "100%", maxHeight: "86vh", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.15)" },
  modalHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "20px 22px 0" },
  modalTitle: { fontFamily: "'Fraunces', serif", fontSize: 21, fontWeight: 600, margin: 0, color: "#323130" },
  modalSubtitle: { fontSize: 13, color: "#605E5C", margin: "4px 0 0" },
  closeBtn: { background: "transparent", border: "none", cursor: "pointer", color: "#605E5C", padding: 4 },

  form: { padding: "18px 22px 22px", display: "flex", flexDirection: "column", gap: 14 },
  formRow: { display: "flex", flexDirection: "column", gap: 6 },
  formRow2: { display: "flex", gap: 10 },
  label: { fontSize: 12.5, fontWeight: 600, color: "#323130", textTransform: "uppercase", letterSpacing: "0.04em" },
  input: {
    border: "1px solid #EDEBE9",
    borderRadius: 6,
    padding: "9px 11px",
    fontSize: 14,
    fontFamily: "inherit",
    background: "#F3F3F3",
    color: "#323130",
    flex: 1,
    outline: "none",
  },
  hintText: { fontSize: 13, color: "#605E5C", lineHeight: 1.5 },

  studentPicker: { display: "flex", flexWrap: "wrap", gap: 7 },
  studentChip: {
    border: "1px solid #EDEBE9",
    background: "#F3F3F3",
    borderRadius: 999,
    padding: "6px 13px",
    fontSize: 13,
    cursor: "pointer",
    color: "#323130",
  },
  studentChipActive: { background: "#0078D4", borderColor: "#0078D4", color: "#ffffff" },

  modalActions: { display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 4 },
  primaryBtn: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    background: "#0078D4",
    color: "#ffffff",
    border: "none",
    borderRadius: 6,
    padding: "10px 16px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },
  secondaryBtn: { background: "transparent", border: "1px solid #EDEBE9", borderRadius: 6, padding: "10px 16px", fontWeight: 600, fontSize: 14, cursor: "pointer", color: "#323130" },
  dangerBtn: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    background: "transparent",
    border: "1px solid #FBC2C4",
    color: "#A80000",
    borderRadius: 6,
    padding: "10px 16px",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },

  detailBody: { padding: "16px 22px 22px", display: "flex", flexDirection: "column", gap: 12 },
  detailRow: { display: "flex", alignItems: "center", gap: 10, fontSize: 14.5 },
  seam: { height: 1, background: "repeating-linear-gradient(90deg,#EDEBE9 0 6px,transparent 6px 12px)", margin: "4px 0" },

  studentList: { display: "flex", flexDirection: "column", gap: 8, maxHeight: 180, overflowY: "auto" },
  studentRow: { display: "flex", alignItems: "center", gap: 8, fontSize: 13.5 },

  toast: {
    position: "fixed",
    bottom: 24,
    left: "50%",
    transform: "translateX(-50%)",
    background: "#323130",
    color: "#ffffff",
    padding: "10px 18px",
    borderRadius: 4,
    fontSize: 13.5,
    fontWeight: 500,
    zIndex: 160,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  toastError: { background: "#A80000" },

  /* ---- mobile layout ---- */
  mainMobile: { padding: 0 },

  mobileDateBar: {
    fontSize: 14,
    fontWeight: 600,
    color: "#605E5C",
    padding: "10px 16px 0",
    textTransform: "capitalize",
    fontFamily: "'Fraunces', serif",
  },

  viewToggleBtn: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    border: "1px solid #EDEBE9",
    background: "#FFFFFF",
    borderRadius: 6,
    padding: "6px 10px",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
    color: "#323130",
  },
  viewToggleBtnActive: {
    background: "#323130",
    borderColor: "#323130",
    color: "#ffffff",
  },

  /* ---- bottom nav ---- */
  bottomNav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    background: "#F3F3F3",
    borderTop: "1px solid #EDEBE9",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 40,
    paddingBottom: "env(safe-area-inset-bottom)",
  },
  bottomNavItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#605E5C",
    padding: "4px 20px",
  },
  bottomNavLabel: { fontSize: 10.5, fontWeight: 600, letterSpacing: "0.02em" },
  bottomNavNewBtn: {
    position: "relative",
    width: 44,
    height: 44,
    borderRadius: 999,
    background: "#0078D4",
    color: "#ffffff",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    marginBottom: 4,
  },
  bottomNavBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    background: "#C99A3C",
    color: "#ffffff",
    borderRadius: 999,
    fontSize: 10,
    fontWeight: 700,
    minWidth: 16,
    height: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 3px",
  },

  overlayMobile: { alignItems: "flex-end", padding: 0 },
  modalMobile: {
    width: "100%",
    maxWidth: "100%",
    borderRadius: "12px 12px 0 0",
    maxHeight: "85vh",
  },

  tabBar: {
    display: "flex",
    margin: "14px 22px 0",
    background: "#EDEBE9",
    borderRadius: 6,
    padding: 3,
    gap: 3,
  },
  tabBtn: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    border: "none",
    background: "transparent",
    borderRadius: 4,
    padding: "8px 0",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    color: "#605E5C",
  },
  tabBtnActive: {
    background: "#FFFFFF",
    color: "#323130",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid #EDEBE9",
    borderRadius: 6,
    padding: "8px 11px",
    background: "#F3F3F3",
    marginTop: 14,
  },
  studentCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 0",
    borderBottom: "1px solid #EDEBE9",
  },
  studentCardAvatar: {
    width: 36,
    height: 36,
    borderRadius: 999,
    background: "#0078D4",
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    fontSize: 14,
    flexShrink: 0,
  },
};

export const globalCss = `
  * { box-sizing: border-box; }
  button:focus-visible, input:focus-visible { outline: 2px solid #0078D4; outline-offset: 2px; }
  button { font-family: inherit; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: #EDEBE9; border-radius: 4px; }
  .grid-body { touch-action: pan-y; }
  
    @keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
    }

    @keyframes modalIn {
    from {
        opacity: 0;
        transform:
        translateY(10px)
        scale(.98);
    }

    to {
        opacity: 1;
        transform:
        translateY(0)
        scale(1);
    }
    }
`
;