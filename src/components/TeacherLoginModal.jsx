import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { verifyTeacherPin } from '../data/store.js';
import {
  clearLoginFailures,
  lockSecondsLeft,
  MAX_FAILS,
  recordLoginFailure,
} from '../lib/pin.js';
import Modal from './Modal.jsx';

/** `onSuccess(pin)`: 비밀번호가 맞으면 입력한 값과 함께 부른다. */
export default function TeacherLoginModal({ onSuccess, onCancel }) {
  const inputRef = useRef(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(() => lockSecondsLeft());

  // 잠겨 있는 동안 남은 시간을 1초마다 갱신한다.
  useEffect(() => {
    if (locked <= 0) return undefined;
    const timer = setInterval(() => setLocked(lockSecondsLeft()), 1000);
    return () => clearInterval(timer);
  }, [locked > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSubmit = (event) => {
    event.preventDefault();
    if (lockSecondsLeft() > 0) {
      setLocked(lockSecondsLeft());
      return;
    }
    if (verifyTeacherPin(pin)) {
      clearLoginFailures();
      onSuccess(pin);
      return;
    }
    const { remainingTries, lockedFor } = recordLoginFailure();
    if (lockedFor > 0) {
      setLocked(lockedFor);
      setError('');
    } else {
      setError(
        `비밀번호가 맞지 않아요. ${MAX_FAILS}번 연속 틀리면 잠시 잠겨요. (남은 기회 ${remainingTries}번)`,
      );
    }
    setPin('');
    inputRef.current?.focus();
  };

  const isLocked = locked > 0;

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
          disabled={isLocked}
          value={pin}
          onChange={(event) => {
            setPin(event.target.value);
            setError('');
          }}
          aria-invalid={Boolean(error)}
          className="field text-lg tracking-widest"
        />
        {isLocked && (
          <p role="alert" className="text-sm text-red-700">
            비밀번호를 여러 번 틀려서 잠겼어요. {locked}초 뒤에 다시 시도해 주세요.
          </p>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!pin || isLocked}
          className="btn btn-primary w-full py-2.5 text-base"
        >
          들어가기
        </button>
      </form>
    </Modal>
  );
}
