import { useState } from 'react';
import { NotebookPen, PencilLine } from 'lucide-react';
import { findEntry } from '../data/store.js';
import { canEditEntry } from '../lib/permissions.js';
import { useToday } from '../lib/useToday.js';
import DateNavigator from './DateNavigator.jsx';
import PraiseSection from './PraiseSection.jsx';

const SIDES = [
  { authorRole: 'teacher', title: '선생님의 칭찬', Icon: NotebookPen },
  { authorRole: 'student', title: '나의 셀프 칭찬', Icon: PencilLine },
];

/**
 * 학생 한 명의 하루치 다이어리(선생님 / 학생 양면).
 * @param {'teacher'|'student'} role 지금 보고 있는 사람
 */
export default function DiaryView({ studentId, role }) {
  const today = useToday();
  const [date, setDate] = useState(today);

  return (
    <div className="space-y-4">
      <DateNavigator date={date} today={today} onChange={setDate} />
      <div className="grid overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm md:grid-cols-2 md:divide-x-4 md:divide-dotted md:divide-amber-200">
        {SIDES.map(({ authorRole, title, Icon }) => (
          <section
            key={authorRole}
            aria-label={title}
            className="p-5 max-md:not-last:border-b max-md:not-last:border-amber-200"
          >
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-800">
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
        ))}
      </div>
    </div>
  );
}
