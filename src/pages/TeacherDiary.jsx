import BackButton from '../components/BackButton.jsx';
import DiaryView from '../components/DiaryView.jsx';
import TeacherHeader from '../components/TeacherHeader.jsx';
import { findStudentById, getClassName } from '../data/store.js';

export default function TeacherDiary({ studentId, onLogout }) {
  const student = findStudentById(studentId);

  return (
    <main className="mx-auto max-w-5xl space-y-5 p-4 sm:p-8">
      <BackButton />
      <TeacherHeader
        title={
          student
            ? `${getClassName()} ${student.number}번 ${student.name}`
            : '학생을 찾을 수 없어요'
        }
        onLogout={onLogout}
      />
      {student && <DiaryView key={student.id} studentId={student.id} role="teacher" />}
    </main>
  );
}
