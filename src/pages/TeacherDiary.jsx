import { useState } from 'react';
import { LogOut } from 'lucide-react';
import BackButton from '../components/BackButton.jsx';
import DateNavigator from '../components/DateNavigator.jsx';
import { DiarySide, SIDES } from '../components/DiaryView.jsx';
import OpenBook from '../components/OpenBook.jsx';
import { findStudentById, getClassName } from '../data/store.js';
import { useToday } from '../lib/useToday.js';

/** 선생님이 보는 학생 다이어리. 왼쪽 페이지는 선생님의 칭찬, 오른쪽 페이지는 셀프 칭찬이다. */
export default function TeacherDiary({ studentId, onLogout }) {
  const student = findStudentById(studentId);
  const today = useToday();
  const [date, setDate] = useState(today);
  const [teacherSide, studentSide] = SIDES;

  const sideOf = (side) => (
    <DiarySide side={side} studentId={student.id} date={date} today={today} role="teacher" />
  );

  return (
    <OpenBook
      key={studentId}
      left={
        <>
          <div className="flex items-center justify-between gap-2">
            <BackButton />
            <button type="button" onClick={onLogout} className="btn btn-secondary btn-small">
              <LogOut className="size-4" aria-hidden="true" />
              로그아웃
            </button>
          </div>
          <h1 className="text-2xl break-words">
            {student
              ? `${getClassName()} ${student.number}번 ${student.name}`
              : '학생을 찾을 수 없어요'}
          </h1>
          {student && (
            <>
              <DateNavigator date={date} today={today} onChange={setDate} />
              {sideOf(teacherSide)}
            </>
          )}
        </>
      }
      right={student && sideOf(studentSide)}
    />
  );
}
