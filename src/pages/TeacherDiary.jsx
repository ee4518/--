import { ArrowLeft } from 'lucide-react';
import DiaryView from '../components/DiaryView.jsx';
import TeacherHeader from '../components/TeacherHeader.jsx';
import { findStudentById, getClassName, listEntriesByStudent } from '../data/store.js';
import { navigate, paths } from '../lib/router.js';

export default function TeacherDiary({ studentId, onLogout }) {
  const student = findStudentById(studentId);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <button
        type="button"
        onClick={() => navigate(paths.teacherHome)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        학생 목록으로
      </button>

      <TeacherHeader
        title={
          student
            ? `${getClassName()} ${student.number}번 ${student.name}`
            : '학생을 찾을 수 없어요'
        }
        onLogout={onLogout}
      />

      {student && <DiaryView entries={listEntriesByStudent(student.id)} />}
    </main>
  );
}
