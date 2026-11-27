import { useId, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { addStudents, listStudents } from '../data/store.js';
import { parseRoster } from '../lib/roster.js';
import Modal from './Modal.jsx';

/** 명단 일괄 등록. 형식이 맞는 줄만 등록하고, 틀린 줄은 등록 전에 알려준다. */
export default function RosterModal({ onClose, onDone }) {
  const textId = useId();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const { students, errors } = parseRoster(
    text,
    listStudents().map((student) => student.number),
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (students.length === 0) return;
    try {
      onDone(addStudents(students));
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <Modal title="명단 일괄 등록" Icon={UserPlus} onClose={onClose} wide>
      <form onSubmit={handleSubmit} className="space-y-3">
        <label htmlFor={textId} className="block text-sm">
          한 줄에 한 명씩 <strong>번호 이름</strong> 순서로 붙여넣어 주세요.
        </label>
        <textarea
          id={textId}
          data-autofocus
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError('');
          }}
          rows={8}
          placeholder={'4 최지우\n5 정하은\n6 강시우'}
          className="field resize-y font-mono text-sm"
        />

        {(students.length > 0 || errors.length > 0) && (
          <p aria-live="polite" className="text-sm font-bold">
            등록할 수 있는 학생 {students.length}명
            {errors.length > 0 && (
              <span className="text-red-700"> · 확인이 필요한 줄 {errors.length}개</span>
            )}
          </p>
        )}

        {students.length > 0 && (
          <ul className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
            {students.map((student) => (
              <li key={student.number} className="rounded-full bg-[#e6f7f5] px-3 py-1 text-xs">
                {student.number}번 {student.name}
              </li>
            ))}
          </ul>
        )}

        {errors.length > 0 && (
          <div className="rounded-2xl bg-[#ffe8ec] p-3 text-sm">
            <p className="mb-1 font-bold">아래 줄은 등록되지 않아요.</p>
            <ul className="max-h-32 space-y-1 overflow-y-auto">
              {errors.map((item) => (
                <li key={item.line} className="break-all">
                  <strong>{item.line}번째 줄</strong> “{item.text}” — {item.reason}
                </li>
              ))}
            </ul>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            취소
          </button>
          <button type="submit" disabled={students.length === 0} className="btn btn-primary">
            {students.length}명 등록하기
          </button>
        </div>
      </form>
    </Modal>
  );
}
