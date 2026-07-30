import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';

export default function ConfirmModal({ open, title, description, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-night-950/80 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="frame-border bg-night-800 shadow-card max-w-sm w-full p-5 sm:p-6">
        <div className="flex items-center gap-2 text-mana-r mb-3">
          <FontAwesomeIcon icon={faTriangleExclamation} />
          <h2 className="font-display text-lg font-semibold text-parchment">{title}</h2>
        </div>
        <p className="text-sm text-night-600 mb-6">{description}</p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-sm border border-night-600 hover:bg-night-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg text-sm bg-mana-r hover:bg-mana-r/80 text-night-950 font-semibold transition-colors"
          >
            Resetar
          </button>
        </div>
      </div>
    </div>
  );
}
