import { BookOpen, Check, Minus } from 'lucide-react';
import TeacherHeader from '../components/TeacherHeader.jsx';
import { getClassName, listEntriesByDate, listStudents } from '../data/store.js';
import { formatKoreanDate, toDateKey } from '../lib/date.js';
import { navigate, paths } from '../lib/router.js';

function StatusBadge({ done, label }) {
  const Icon = done ? Check : Minus;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        done ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'
      }`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label} {done ? '완료' : '미작성'}
    </span>
  );
}

export default function TeacherHome({ onLogout }) {
  const today = toDateKey();
  const students = listStudents();
  const todayEntries = listEntriesByDate(today);
  const hasWritten = (studentId, role) =>
    todayEntries.some((entry) => entry.studentId === studentId && entry.authorRole === role);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <TeacherHeader title={`${getClassName()} 학생 목록`} onLogout={onLogout} />
      <p className="text-stone-600">오늘 {formatKoreanDate(today)}</p>

      {students.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-center text-stone-500">
          등록된 학생이 없어요.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {students.map((student) => (
            <li
              key={student.id}
              className="space-y-3 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-bold">
                {student.number}번 {student.name}
              </h2>
              <div className="flex flex-wrap gap-2">
                <StatusBadge done={hasWritten(student.id, 'teacher')} label="선생님 칭찬" />
                <StatusBadge done={hasWritten(student.id, 'student')} label="셀프 칭찬" />
              </div>
              <button
                type="button"
                onClick={() => navigate(paths.teacherDiary(student.id))}
                aria-label={`${student.name} 다이어리 열기`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2 font-bold text-white hover:bg-amber-600"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                다이어리 열기
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
