import useIsMobile from "./hooks/useIsMobile";

import {
  startOfWeek,
  addDays,
  fmtMonthYear,
  isSameDay,
} from "./utils/dateUtils";

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import {
  Menu,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getLessons,
  createLesson,
  confirmLesson,
  deleteLesson,
} from "./services/lessonService";

import { getStudents } from "./services/studentService";

import { styles, globalCss } from "./styles/calendarStyles";

import Sidebar from "./components/Sidebar";
import BottomNav from "./components/BottomNav";
import WeekGrid from "./components/WeekGrid";

import CreateLessonModal from "./modals/CreateLessonModal";
import LessonDetailModal from "./modals/LessonDetailModal";
import StudentsModal from "./modals/StudentsModal";
import SettingsModal from "./modals/SettingsModal";

const DEFAULT_API_BASE = import.meta.env.VITE_API_BASE_URL;
const FONTS_LINK_ID = "court-calendar-fonts";

function useFonts() {
  useEffect(() => {
    if (document.getElementById(FONTS_LINK_ID)) return;

    const link = document.createElement("link");
    link.id = FONTS_LINK_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);
}

export default function CourtCalendar() {
  useFonts();

  const isMobile = useIsMobile();

  const [apiBase, setApiBase] = useState(DEFAULT_API_BASE);
  const [showSettings, setShowSettings] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const [cursor, setCursor] = useState(() => new Date());
  const [mobileView, setMobileView] = useState("day"); // "day" | "week"

  // Mantiene stabile weekStart quando si seleziona un altro giorno
  // della stessa settimana, evitando una nuova richiesta API inutile.
  const weekStartTimestamp = startOfWeek(cursor).getTime();
  const weekStart = useMemo(
    () => new Date(weekStartTimestamp),
    [weekStartTimestamp]
  );

  // Anche nella vista giornaliera mobile manteniamo sempre i sette giorni
  // nell'intestazione. WeekGrid mostrerà invece una sola colonna di lezioni.
  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const [lessons, setLessons] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const [showCreate, setShowCreate] = useState(false);
  const [createSlot, setCreateSlot] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [showStudents, setShowStudents] = useState(false);

  function pushToast(text, kind = "ok") {
    setToast({ text, kind });
    setTimeout(() => setToast(null), 3200);
  }

  const fetchLessons = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const start = weekStart.toISOString();
      const end = addDays(weekStart, 7).toISOString();
      const data = await getLessons(apiBase, start, end);
      setLessons(data);
    } catch (e) {
      setError(
        "Impossibile contattare il server. Controlla l'indirizzo API nelle impostazioni."
      );
    } finally {
      setLoading(false);
    }
  }, [apiBase, weekStart]);

  const fetchStudents = useCallback(async () => {
    try {
      const data = await getStudents(apiBase);
      setStudents(data);
    } catch (e) {
      // Errore volutamente silenzioso, come nella versione originale.
    }
  }, [apiBase]);

  useEffect(() => {
    fetchLessons();
  }, [fetchLessons]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  async function handleConfirm(lessonId) {
    try {
      await confirmLesson(apiBase, lessonId);
      pushToast("Lezione confermata");
      setActiveLesson(null);
      fetchLessons();
    } catch {
      pushToast("Conferma non riuscita", "error");
    }
  }

  async function handleDelete(lessonId) {
    try {
      await deleteLesson(apiBase, lessonId);
      pushToast("Lezione eliminata");
      setActiveLesson(null);
      fetchLessons();
    } catch {
      pushToast("Eliminazione non riuscita", "error");
    }
  }

  async function handleCreate({ startDate, endDate, userIds }) {
    try {
      await createLesson(apiBase, {
        startDate,
        endDate,
        status: "DRAFT",
        users: userIds.map((id) => ({ id })),
      });

      pushToast("Bozza creata");
      setShowCreate(false);
      setCreateSlot(null);
      fetchLessons();
    } catch {
      pushToast("Creazione non riuscita", "error");
    }
  }

  function openSlot(day, hour) {
    const start = new Date(day);
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start.getTime() + 60 * 60000);
    setCreateSlot({ start, end });
    setShowCreate(true);
  }

  const isDayView = isMobile && mobileView === "day";

  const todayWeek = useMemo(
    () =>
      isDayView
        ? isSameDay(cursor, new Date())
        : isSameDay(weekStart, startOfWeek(new Date())),
    [cursor, isDayView, weekStart]
  );

  function goPrev() {
    setCursor((current) => addDays(current, isDayView ? -1 : -7));
  }

  function goNext() {
    setCursor((current) => addDays(current, isDayView ? 1 : 7));
  }

  function goToday() {
    setCursor(new Date());
  }

  function selectDay(day) {
    setCursor(new Date(day));
  }

  return (
    <div style={styles.app}>
      {/* Sidebar Responsive (Fissa su PC, Cassetto/Drawer a comparsa su Mobile) */}
      <Sidebar
        onNew={() => {
          setCreateSlot(null);
          setShowCreate(true);
          if (isMobile) setShowMenu(false);
        }}
        onStudents={() => {
          setShowStudents(true);
          if (isMobile) setShowMenu(false);
        }}
        onSettings={() => {
          setShowSettings(true);
          if (isMobile) setShowMenu(false);
        }}
        lessonsCount={lessons.length}
        draftCount={lessons.filter((lesson) => lesson.status === "DRAFT").length}
        isMobile={isMobile}
        showMenu={showMenu}
        onClose={() => setShowMenu(false)}
      />

      <main style={{ ...styles.main, ...(isMobile ? styles.mainMobile : {}) }}>
        <header style={styles.topbar}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {isMobile && (
              <button
                style={styles.navBtn}
                onClick={() => setShowMenu(true)}
                aria-label="Apri menu"
              >
                <Menu size={18} />
              </button>
            )}

            <h1 style={styles.title}>{fmtMonthYear(weekStart)}</h1>

            {!isMobile && (
              <span style={styles.weekRange}>
                {`${days[0].toLocaleDateString("it-IT", {
                  day: "numeric",
                  month: "short",
                })} – ${days[6].toLocaleDateString("it-IT", {
                  day: "numeric",
                  month: "short",
                })}`}
              </span>
            )}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {isMobile && (
              <button
                style={{
                  ...styles.viewToggleBtn,
                  ...(mobileView === "week" ? styles.viewToggleBtnActive : {}),
                }}
                onClick={() =>
                  setMobileView((view) => (view === "day" ? "week" : "day"))
                }
                title={mobileView === "day" ? "Vista settimana" : "Vista giorno"}
              >
                <CalendarDays size={15} />
                {mobileView === "day" ? "Sett." : "Giorno"}
              </button>
            )}

            <button style={styles.navBtn} onClick={goPrev} aria-label="Precedente">
              <ChevronLeft size={18} />
            </button>
            <button
              style={{ ...styles.todayBtn, opacity: todayWeek ? 0.5 : 1 }}
              onClick={goToday}
              disabled={todayWeek}
            >
              Oggi
            </button>
            <button style={styles.navBtn} onClick={goNext} aria-label="Successivo">
              <ChevronRight size={18} />
            </button>
          </div>
        </header>

        <div style={styles.contentArea}>
          {isMobile && mobileView === "week" && (
            <div style={styles.mobileDateBar}>
              {`${days[0].toLocaleDateString("it-IT", {
                day: "numeric",
                month: "short",
              })} – ${days[6].toLocaleDateString("it-IT", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}`}
            </div>
          )}

          {error && <div style={styles.errorBanner}>{error}</div>}

          <div style={styles.calendarWrap}>
            <WeekGrid
              days={days}
              selectedDay={cursor}
              lessons={lessons}
              loading={loading}
              isMobile={isMobile}
              mobileDayView={isDayView}
              onDaySelect={selectDay}
              onSlotClick={openSlot}
              onLessonClick={setActiveLesson}
              onSwipeLeft={goNext}
              onSwipeRight={goPrev}
            />
          </div>
        </div>
      </main>

      {isMobile && (
        <BottomNav
          onNew={() => {
            setCreateSlot(null);
            setShowCreate(true);
          }}
          onStudents={() => setShowStudents(true)}
          onSettings={() => setShowSettings(true)}
          draftCount={lessons.filter((lesson) => lesson.status === "DRAFT").length}
        />
      )}

      {showCreate && (
        <CreateLessonModal
          students={students}
          initialSlot={createSlot}
          onClose={() => {
            setShowCreate(false);
            setCreateSlot(null);
          }}
          onSubmit={handleCreate}
        />
      )}

      {activeLesson && (
        <LessonDetailModal
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
          onConfirm={() => handleConfirm(activeLesson.id)}
          onDelete={() => handleDelete(activeLesson.id)}
        />
      )}

      {showStudents && (
        <StudentsModal
          apiBase={apiBase}
          students={students}
          onRefresh={fetchStudents}
          onClose={() => setShowStudents(false)}
          pushToast={pushToast}
        />
      )}

      {showSettings && (
        <SettingsModal
          apiBase={apiBase}
          onSave={(value) => {
            setApiBase(value);
            setShowSettings(false);
          }}
          onClose={() => setShowSettings(false)}
        />
      )}

      {toast && (
        <div
          style={{
            ...styles.toast,
            ...(toast.kind === "error" ? styles.toastError : {}),
          }}
        >
          {toast.text}
        </div>
      )}

      <style>{globalCss}</style>
    </div>
  );
}
