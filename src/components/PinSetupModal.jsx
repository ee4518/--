import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { changeTeacherPin } from '../data/store.js';
import { PIN_RULE_TEXT } from '../lib/pin.js';
import Modal from './Modal.jsx';

/**
 * 처음 비밀번호(1234)나 너무 짧은 비밀번호로 들어왔을 때 새 비밀번호를 만들게 한다.
 * `currentPin`은 방금 로그인에 쓴 값이다. 닫으면(취소) 로그인하지 않은 상태로 돌아간다.
 */
export default function PinSetupModal({ currentPin, onDone, onCancel }) {
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (next !== confirm) {
      setError('새 비밀번호 두 칸이 서로 달라요.');
      return;
    }
    try {
      changeTeacherPin(currentPin, next);
      onDone();
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <Modal title="새 비밀번호 만들기" Icon={KeyRound} onClose={onCancel}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <p className="text-sm leading-relaxed">
          지금 비밀번호는 쉬워서 학생들이 알아낼 수 있어요. 학생 일기를 지키려면 새 비밀번호로
          바꿔 주세요.
        </p>
        <div>
          <label htmlFor="setup-next" className="mb-1 block text-sm font-medium">
            새 비밀번호
          </label>
          <input
            id="setup-next"
            data-autofocus
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(event) => {
              setNext(event.target.value);
              setError('');
            }}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="setup-confirm" className="mb-1 block text-sm font-medium">
            새 비밀번호 확인
          </label>
          <input
            id="setup-confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => {
              setConfirm(event.target.value);
              setError('');
            }}
            className="field"
          />
        </div>
        <p className="text-xs text-stone-600">{PIN_RULE_TEXT}</p>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!next || !confirm}
          className="btn btn-primary w-full py-2.5 text-base"
        >
          비밀번호 바꾸고 들어가기
        </button>
      </form>
    </Modal>
  );
}
