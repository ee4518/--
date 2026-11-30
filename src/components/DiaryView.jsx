import { useState } from 'react';
import { NotebookPen, PencilLine } from 'lucide-react';
import { findEntry } from '../data/store.js';
import { canEditEntry } from '../lib/permissions.js';
import { useToday } from '../lib/useToday.js';
import DateNavigator from './DateNavigator.jsx';
import PraiseSection from './PraiseSection.jsx';

export const SIDES = [
  {
    authorRole: 'teacher',
    title: '선생님의 칭찬',
    Icon: NotebookPen,
    pageClassName: 'page-teacher',
    tapeClassName: 'tape-pink',
  },
  {
    authorRole: 'student',
    title: '나의 셀프 칭찬',
    Icon: PencilLine,
    pageClassName: 'page-student',
    tapeClassName: 'tape-mint',
  },
];

const RING_COUNT = 8;

/** 다이어리 한쪽 면: 한 작성자의 하루치 칭찬. `side`는 `SIDES`의 항목이다. */
export function DiarySide({ side, studentId, date, today, role }) {
  const { authorRole, title, Icon, pageClassName, tapeClassName } = side;

  return (
    <section aria-label={title} className={`diary-page ${pageClassName}`}>
      <span className={`tape ${tapeClassName}`} aria-hidden="true" />
      <h3 className="mb-4 flex items-center justify-center gap-2 text-lg">
        <Icon className="size-4" aria-hidden="true" />
        {title}
      </h3>
      {/* key: 날짜를 옮기면 작성 중이던 상태를 새로 시작한다. */}
      <PraiseSection
        key={`${studentId}-${date}-${authorRole}`}
        entry={findEntry(studentId, date, authorRole)}
        studentId={studentId}
        date={date}
        today={today}
        role={role}
        authorRole={authorRole}
        editable={canEditEntry({ role, authorRole, date, today })}
      />
    </section>
  );
}

/**
 * 학생 한 명의 하루치 다이어리. 펼친 책처럼 왼쪽은 선생님의 칭찬, 오른쪽은 나의 셀프 칭찬. 아주 좁은 화면만 위아래로 쌓는다.
 * @param {'teacher'|'student'} role 지금 보고 있는 사람
 */
export default function DiaryView({ studentId, role }) {
  const today = useToday();
  const [date, setDate] = useState(today);

  return (
    <div className="space-y-5">
      <DateNavigator date={date} today={today} onChange={setDate} />
      <div className="binder book-in">
        <div className="grid sm:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)]">
          {SIDES.map((side, index) => (
            <div key={side.authorRole} className="contents">
              {index === 1 && (
                <div className="spine" aria-hidden="true">
                  {Array.from({ length: RING_COUNT }, (_, ring) => (
                    <span key={ring} className="ring" />
                  ))}
                </div>
              )}
              <DiarySide
                side={side}
                studentId={studentId}
                date={date}
                today={today}
                role={role}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
