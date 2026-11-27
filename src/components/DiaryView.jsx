import { NotebookPen, PencilLine } from 'lucide-react';
import { formatKoreanDate, toDateKey } from '../lib/date.js';
import PraiseCard from './PraiseCard.jsx';

const SIDES = [
  { role: 'teacher', title: '선생님의 칭찬', Icon: NotebookPen },
  { role: 'student', title: '나의 셀프 칭찬', Icon: PencilLine },
];

/** 학생 한 명의 기록을 날짜별 양면(선생님 / 학생)으로 보여준다. 현재는 읽기 전용. */
export default function DiaryView({ entries }) {
  const today = toDateKey();
  // 기록이 없어도 오늘 날짜는 항상 보여준다.
  const dates = [...new Set([today, ...entries.map((entry) => entry.date)])]
    .sort()
    .reverse();

  return (
    <div className="space-y-6">
      {dates.map((date) => (
        <section key={date} aria-label={formatKoreanDate(date)}>
          <h2 className="mb-2 flex items-center gap-2 font-bold">
            {formatKoreanDate(date)}
            {date === today && (
              <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs text-white">
                오늘
              </span>
            )}
          </h2>
          <div className="grid overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm md:grid-cols-2 md:divide-x-4 md:divide-dotted md:divide-amber-200">
            {SIDES.map(({ role, title, Icon }) => (
              <div key={role} className="p-5 max-md:not-last:border-b max-md:not-last:border-amber-200">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-amber-800">
                  <Icon className="size-4" aria-hidden="true" />
                  {title}
                </h3>
                <PraiseCard
                  entry={entries.find(
                    (entry) => entry.date === date && entry.authorRole === role,
                  )}
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
