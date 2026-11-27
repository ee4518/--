import { useEffect, useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { verifyTeacherPin } from '../data/store.js';

export default function TeacherLoginModal({ onSuccess, onCancel }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  // 네이티브 <dialog>가 포커스 가두기와 Esc 닫기를 처리한다.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    inputRef.current.focus();
  }, []);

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
    <dialog
      ref={dialogRef}
      aria-labelledby="teacher-login-title"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-6 text-stone-800 shadow-xl backdrop:bg-stone-900/50"
    >
      <div className="flex items-center justify-between">
        <h2 id="teacher-login-title" className="flex items-center gap-2 text-lg font-bold">
          <Lock className="size-5 text-amber-600" aria-hidden="true" />
          선생님 확인
        </h2>
        <button
          type="button"
          onClick={onCancel}
          aria-label="닫기"
          className="rounded-lg p-1 text-stone-500 hover:bg-stone-100"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <label className="block text-sm font-medium" htmlFor="teacher-pin">
          비밀번호
        </label>
        <input
          ref={inputRef}
          id="teacher-pin"
          type="password"
          autoComplete="off"
          value={pin}
          onChange={(event) => {
            setPin(event.target.value);
            setError('');
          }}
          aria-invalid={Boolean(error)}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-lg tracking-widest focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none"
        />
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!pin}
          className="w-full rounded-lg bg-amber-500 py-2.5 font-bold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          들어가기
        </button>
      </form>
    </dialog>
  );
}
