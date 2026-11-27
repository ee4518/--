import DiaryView from '../components/DiaryView.jsx';
import { findStudentByToken, getClassName, listEntriesByStudent } from '../data/store.js';
import InvalidLink from './InvalidLink.jsx';

/** 학생 화면. 다른 학생 정보나 다른 화면으로 가는 내비게이션을 두지 않는다. */
export default function StudentDiary({ accessToken }) {
  const student = findStudentByToken(accessToken);

  if (!student) return <InvalidLink />;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-8">
      <header>
        <p className="text-sm text-stone-600">나의 비밀 칭찬 다이어리</p>
        <h1 className="text-2xl font-bold">
          {getClassName()} {student.number}번 {student.name}
        </h1>
      </header>
      <DiaryView entries={listEntriesByStudent(student.id)} />
    </main>
  );
}
