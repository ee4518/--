import { useId, useState } from 'react';
import { Pencil } from 'lucide-react';
import { updateStudent } from '../data/store.js';
import Modal from './Modal.jsx';

export default function StudentEditModal({ student, onClose, onDone }) {
  const numberId = useId();
  const nameId = useId();
  const [number, setNumber] = useState(String(student.number));
  const [name, setName] = useState(student.name);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      updateStudent(student.id, { number: Number(number), name });
      onDone();
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <Modal title="학생 정보 수정" Icon={Pencil} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor={numberId} className="mb-1 block text-sm font-medium">
            출석 번호
          </label>
          <input
            id={numberId}
            data-autofocus
            inputMode="numeric"
            value={number}
            onChange={(event) => {
              setNumber(event.target.value.replace(/\D/g, ''));
              setError('');
            }}
            className="field"
          />
        </div>
        <div>
          <label htmlFor={nameId} className="mb-1 block text-sm font-medium">
            이름
          </label>
          <input
            id={nameId}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setError('');
            }}
            className="field"
          />
        </div>
        <p className="text-xs text-stone-600">고유 링크와 칭찬 기록은 그대로 유지돼요.</p>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            취소
          </button>
          <button type="submit" disabled={!number || !name.trim()} className="btn btn-primary">
            저장하기
          </button>
        </div>
      </form>
    </Modal>
  );
}
