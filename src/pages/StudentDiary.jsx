import DiaryView from '../components/DiaryView.jsx';
import { findStudentByToken, getClassName } from '../data/store.js';
import { APP_TITLE } from '../lib/appInfo.js';
import InvalidLink from './InvalidLink.jsx';

/** 학생 화면. 다른 학생 정보나 다른 화면으로 가는 내비게이션을 두지 않는다. */
export default function StudentDiary({ accessToken }) {
  const student = findStudentByToken(accessToken);

  if (!student) return <InvalidLink />;

  return (
    <main className="mx-auto max-w-5xl space-y-5 p-4 sm:p-8">
      <header className="text-center">
        <p className="text-sm text-stone-600">📒 {APP_TITLE}</p>
        <h1 className="text-2xl sm:text-3xl">
          {getClassName()} {student.number}번 {student.name}
        </h1>
      </header>
      <DiaryView studentId={student.id} role="student" />
    </main>
  );
}
