import React, { useState } from "react";

import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
} from "lucide-react";

import ModalShell from "../components/ModalShell";
import ConfirmModal from "./ConfirmModal";

import {
  styles,
} from "../styles/calendarStyles";

export default function StudentsModal({
  apiBase,
  students,
  onRefresh,
  onClose,
  pushToast,
}) {
  const [tab, setTab] = useState("list");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    cellNumber: "",
    fitpCard: "",
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const filtered = students.filter((s) => {
    const q = search.toLowerCase();

    return (
      s.firstName?.toLowerCase().includes(q) ||
      s.lastName?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q)
    );
  });

  function resetForm() {
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      cellNumber: "",
      fitpCard: "",
    });

    setEditingStudent(null);
  }

  function openNewStudent() {
    resetForm();
    setTab("add");
  }

  function editStudent(student) {
    setEditingStudent(student);

    setForm({
      firstName: student.firstName || "",
      lastName: student.lastName || "",
      email: student.email || "",
      cellNumber: student.cellNumber || "",
      fitpCard: student.fitpCard || "",
    });

    setTab("add");
  }

  async function saveStudent(e) {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);

    const isEditing = editingStudent !== null;

    try {
      const url = isEditing
        ? `${apiBase}/users/${editingStudent.id}/update`
        : `${apiBase}/users/add`;

      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error();
      }

      pushToast(
        isEditing
          ? "Allievo modificato"
          : "Allievo aggiunto"
      );

      resetForm();
      await onRefresh();
      setTab("list");

    } catch {
      pushToast(
        isEditing
          ? "Modifica non riuscita"
          : "Aggiunta non riuscita",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  }

  
async function deleteStudent(student) {
  if (deletingId !== null) return;

  setDeletingId(student.id);

  try {
    const res = await fetch(
      `${apiBase}/users/${student.id}/delete`,
      {
        method: "DELETE",
      }
    );

    if (!res.ok) {
      throw new Error();
    }

    pushToast("Allievo eliminato");
    await onRefresh();

  } catch {
    pushToast("Eliminazione non riuscita", "error");
  } finally {
    setDeletingId(null);
    setStudentToDelete(null);
  }
}


  return (
    <ModalShell
      onClose={onClose}
      title="Allievi"
      subtitle={`${students.length} allievi registrati`}
    >
      <div style={styles.tabBar}>
        <button
          style={{
            ...styles.tabBtn,
            ...(tab === "list" ? styles.tabBtnActive : {}),
          }}
          onClick={() => setTab("list")}
        >
          <Users size={15} />
          {" "}
          Elenco
        </button>

        <button
          style={{
            ...styles.tabBtn,
            ...(tab === "add" ? styles.tabBtnActive : {}),
          }}
          onClick={openNewStudent}
        >
          <Plus size={15} />
          {" "}
          Nuovo allievo
        </button>
      </div>

      {tab === "list" && (
        <div
          style={{
            padding: "0 22px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={styles.searchBox}>
            <Search
              size={15}
              color="#605E5C"
              style={{ flexShrink: 0 }}
            />

            <input
              placeholder="Cerca per nome, cognome o email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                ...styles.input,
                background: "transparent",
                border: "none",
                padding: 0,
                flex: 1,
              }}
            />
          </div>

          <div
            style={{
              ...styles.studentList,
              maxHeight: 340,
            }}
          >
            {students.length === 0 && (
              <p style={styles.hintText}>
                Nessun allievo trovato.
              </p>
            )}

            {filtered.length === 0 && students.length > 0 && (
              <p style={styles.hintText}>
                Nessun risultato per "{search}".
              </p>
            )}

            {filtered.map((s) => (
              <div
                key={s.id}
                style={{
                  ...styles.studentCard,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div style={styles.studentCardAvatar}>
                  {(s.firstName?.[0] || "?").toUpperCase()}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {s.firstName} {s.lastName}
                  </div>

                  <div
                    style={{
                      fontSize: 12,
                      color: "#605E5C",
                      marginTop: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {s.email}
                    {s.cellNumber ? ` · ${s.cellNumber}` : ""}
                  </div>

                  {s.fitpCard && (
                    <div
                      style={{
                        fontSize: 11,
                        color: "#605E5C",
                        marginTop: 1,
                      }}
                    >
                      FITP {s.fitpCard}
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    flexShrink: 0,
                  }}
                >
                  <button
                    type="button"
                    title="Modifica allievo"
                    aria-label={`Modifica ${s.firstName} ${s.lastName}`}
                    onClick={() => editStudent(s)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#605E5C",
                      cursor: "pointer",
                      padding: 8,
                      borderRadius: 6,
                    }}
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    type="button"
                    title="Elimina allievo"
                    aria-label={`Elimina ${s.firstName} ${s.lastName}`}
                    onClick={() => setStudentToDelete(s)}
                    disabled={deletingId === s.id}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#C0392B",
                      cursor: deletingId === s.id ? "wait" : "pointer",
                      padding: 8,
                      borderRadius: 6,
                      opacity: deletingId === s.id ? 0.5 : 1,
                    }}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "add" && (
        <form
          onSubmit={saveStudent}
          style={styles.form}
        >
          <div style={styles.formRow2}>
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <label style={styles.label}>
                Nome
              </label>

              <input
                placeholder="Mario"
                value={form.firstName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    firstName: e.target.value,
                  })
                }
                style={styles.input}
                required
              />
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <label style={styles.label}>
                Cognome
              </label>

              <input
                placeholder="Rossi"
                value={form.lastName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    lastName: e.target.value,
                  })
                }
                style={styles.input}
                required
              />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <label style={styles.label}>
              Email
            </label>

            <input
              type="email"
              placeholder="mario@email.com"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formRow2}>
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <label style={styles.label}>
                Cellulare
              </label>

              <input
                placeholder="+39 333 000000"
                value={form.cellNumber}
                onChange={(e) =>
                  setForm({
                    ...form,
                    cellNumber: e.target.value,
                  })
                }
                style={styles.input}
              />
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <label style={styles.label}>
                Tessera FITP
              </label>

              <input
                placeholder="IT12345"
                value={form.fitpCard}
                onChange={(e) =>
                  setForm({
                    ...form,
                    fitpCard: e.target.value,
                  })
                }
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.modalActions}>
            <button
              type="button"
              style={styles.secondaryBtn}
              onClick={() => {
                resetForm();
                setTab("list");
              }}
            >
              Annulla
            </button>

            <button
              type="submit"
              style={styles.primaryBtn}
              disabled={submitting}
            >
              {submitting
                ? "Salvataggio…"
                : editingStudent
                  ? "Salva modifiche"
                  : "Aggiungi allievo"}
            </button>
          </div>
        </form>
      )}
      <ConfirmModal
        open={!!studentToDelete}
        title="Elimina allievo"
        message={
          studentToDelete
            ? `Vuoi davvero eliminare ${studentToDelete.firstName} ${studentToDelete.lastName}?`
            : ""
        }
        confirmText="Elimina"
        cancelText="Annulla"
        loading={deletingId !== null}
        onConfirm={() => deleteStudent(studentToDelete)}
        onCancel={() => {
          if (deletingId === null) {
            setStudentToDelete(null);
          }
        }}
      />
    </ModalShell>
  );
}
