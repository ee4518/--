import { useState } from 'react';
import { PenLine } from 'lucide-react';
import { deleteEntry, saveEntry } from '../data/store.js';
import PraiseCard from './PraiseCard.jsx';
import { SELF_PRAISE_SUGGESTIONS } from '../lib/suggestions.js';
import PraiseForm from './PraiseForm.jsx';

// 학생이 쓰는 셀프 칭찬 폼에만 추천 문장을 보여 준다.
const SUGGESTIONS = { student: SELF_PRAISE_SUGGESTIONS };

const PLACEHOLDERS = {
  teacher: '오늘 이 친구의 멋진 모습을 적어 주세요. 예) 친구를 도와주는 모습이 참 따뜻했어!',
  student: '오늘 내가 잘한 일을 적어 보세요. 예) 친구에게 먼저 웃으며 인사했다.',
};

function emptyMessage({ role, authorRole, date, today }) {
  if (role === 'student' && authorRole === 'teacher') return '선생님의 칭찬이 아직 없어요.';
  if (role === 'student' && date < today) return '이날은 작성한 칭찬이 없어요.';
  return '아직 작성된 칭찬이 없어요.';
}

/** 하루 1개: 기록이 있으면 카드, 없으면 (권한이 있을 때만) 작성 폼을 보여준다. */
export default function PraiseSection({
  entry,
  studentId,
  date,
  today,
  role,
  authorRole,
  editable,
}) {
  const [editing, setEditing] = useState(false);
  const [composingPast, setComposingPast] = useState(false);
  const [error, setError] = useState('');
  const isPast = date < today;

  const save = (values) => {
    saveEntry({ role, studentId, date, entryId: entry?.id, ...values });
    setEditing(false);
    setComposingPast(false);
    setError('');
  };

  const remove = () => {
    try {
      deleteEntry({ role, studentId, date });
      setEditing(false);
      setComposingPast(false);
      setError('');
    } catch (cause) {
      setError(cause.message);
    }
  };

  let body;
  if (entry && editing && editable) {
    body = (
      <PraiseForm
        key={entry.id}
        entry={entry}
        placeholder={PLACEHOLDERS[authorRole]}
        suggestions={SUGGESTIONS[authorRole]}
        onSubmit={save}
        onCancel={() => setEditing(false)}
      />
    );
  } else if (entry) {
    body = (
      <PraiseCard
        entry={entry}
        onEdit={editable ? () => setEditing(true) : undefined}
        onDelete={editable ? remove : undefined}
      />
    );
  } else if (editable && role === 'teacher' && isPast && !composingPast) {
    body = (
      <div className="flex flex-col items-center gap-3 py-6">
        <p className="text-sm text-stone-600">{emptyMessage({ role, authorRole, date, today })}</p>
        <button type="button" onClick={() => setComposingPast(true)} className="btn btn-primary">
          <PenLine className="size-4" aria-hidden="true" />
          칭찬 소급 작성하기
        </button>
      </div>
    );
  } else if (editable) {
    body = (
      <PraiseForm
        key="new"
        placeholder={PLACEHOLDERS[authorRole]}
        suggestions={SUGGESTIONS[authorRole]}
        onSubmit={save}
        onCancel={isPast ? () => setComposingPast(false) : undefined}
      />
    );
  } else {
    body = (
      <p className="py-8 text-center text-sm text-stone-600">
        {emptyMessage({ role, authorRole, date, today })}
      </p>
    );
  }

  return (
    <>
      {body}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </>
  );
}
