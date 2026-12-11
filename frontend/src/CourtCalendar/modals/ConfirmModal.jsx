
export default function ConfirmModal({
  open,
  title,
  message,
  confirmText = "Conferma",
  cancelText = "Annulla",
  loading = false,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="confirm-overlay" onClick={onCancel}>
      <div
        className="confirm-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="confirm-icon">
          <span>!</span>
        </div>

        <h3>{title}</h3>
        <p>{message}</p>

        <div className="confirm-actions">
          <button
            className="confirm-cancel"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </button>

          <button
            className="confirm-delete"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Eliminazione..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
