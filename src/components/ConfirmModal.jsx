import { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import Modal from './Modal.jsx';

/** 되돌릴 수 없는 작업 전 확인. 처음 포커스는 안전한 [취소]에 둔다. */
export default function ConfirmModal({ title, confirmLabel, onConfirm, onClose, children }) {
  const [error, setError] = useState('');

  const handleConfirm = () => {
    try {
      onConfirm();
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <Modal title={title} Icon={TriangleAlert} onClose={onClose}>
      <div className="space-y-2 text-sm leading-relaxed">{children}</div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" data-autofocus onClick={onClose} className="btn btn-secondary">
          취소
        </button>
        <button type="button" onClick={handleConfirm} className="btn btn-danger">
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
