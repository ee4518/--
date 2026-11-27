import { useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { verifyTeacherPin } from '../data/store.js';
import Modal from './Modal.jsx';

export default function TeacherLoginModal({ onSuccess, onCancel }) {
  const inputRef = useRef(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (verifyTeacherPin(pin)) {
      onSuccess();
      return;
    }
    setError('비밀번호가 맞지 않아요. 다시 입력해 주세요.');
    setPin('');
    inputRef.current.focus();
  };

  return (
    <Modal title="선생님 확인" Icon={Lock} onClose={onCancel}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label className="block text-sm font-medium" htmlFor="teacher-pin">
          비밀번호
        </label>
        <input
          ref={inputRef}
          id="teacher-pin"
          data-autofocus
          type="password"
          autoComplete="off"
          value={pin}
          onChange={(event) => {
            setPin(event.target.value);
            setError('');
          }}
          aria-invalid={Boolean(error)}
          className="field text-lg tracking-widest"
        />
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={!pin} className="btn btn-primary w-full py-2.5 text-base">
          들어가기
        </button>
      </form>
    </Modal>
  );
}
