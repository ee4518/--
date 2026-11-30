import { useState } from 'react';
import { Printer } from 'lucide-react';
import BackButton from '../components/BackButton.jsx';
import TeacherHeader from '../components/TeacherHeader.jsx';
import { listEntriesInRange, listStudents } from '../data/store.js';
import { APP_TITLE } from '../lib/appInfo.js';
import {
  endOfMonthKey,
  formatKoreanDate,
  formatShortDate,
  isDateKey,
  shiftDateKey,
  startOfMonthKey,
  startOfWeekKey,
} from '../lib/date.js';
import { useToday } from '../lib/useToday.js';

const ALL = 'all';

/** 빠른 선택 버튼. 각 항목은 [시작, 끝] 날짜 키를 돌려준다. */
const PRESETS = [
  { id: 'week', label: '이번 주', range: (today) => [startOfWeekKey(today), today] },
  {
    id: 'lastWeek',
    label: '지난 주',
    range: (today) => {
      const start = shiftDateKey(startOfWeekKey(today), -7);
      return [start, shiftDateKey(start, 6)];
    },
  },
  { id: 'month', label: '이번 달', range: (today) => [startOfMonthKey(today), today] },
  {
    id: 'lastMonth',
    label: '지난 달',
    range: (today) => {
      const lastDay = shiftDateKey(startOfMonthKey(today), -1);
      return [startOfMonthKey(lastDay), lastDay];
    },
  },
];

function EntryText({ entry }) {
  if (!entry) return <span className="text-stone-500">—</span>;
  return <span className="break-words whitespace-pre-wrap">{entry.content}</span>;
}

/** 한 학생의 기간 내 기록. 칭찬이 있는 날만 날짜 순으로 보여 준다. */
function StudentReport({ student, entries }) {
  const byDate = new Map();
  for (const entry of entries) {
    const day = byDate.get(entry.date) ?? {};
    day[entry.authorRole] = entry;
    byDate.set(entry.date, day);
  }
  const dates = [...byDate.keys()].sort();

  return (
    <section className="report-student card space-y-3">
      <h2 className="text-xl">
        {student.number}번 {student.name}
      </h2>
      {dates.length === 0 ? (
        <p className="text-sm text-stone-600">이 기간에는 작성된 칭찬이 없어요.</p>
      ) : (
        <table className="w-full table-fixed border-collapse text-sm">
          <thead>
            <tr className="text-left">
              <th className="w-[22%] border-b-2 border-binder py-1.5 pr-2 font-bold">날짜</th>
              <th className="border-b-2 border-binder px-2 py-1.5 font-bold">선생님의 칭찬</th>
              <th className="border-b-2 border-binder px-2 py-1.5 font-bold">나의 셀프 칭찬</th>
            </tr>
          </thead>
          <tbody>
            {dates.map((date) => (
              <tr key={date} className="break-inside-avoid align-top">
                <td className="border-b border-binder py-2 pr-2">{formatShortDate(date)}</td>
                <td className="border-b border-binder px-2 py-2 leading-relaxed">
                  <EntryText entry={byDate.get(date).teacher} />
                </td>
                <td className="border-b border-binder px-2 py-2 leading-relaxed">
                  <EntryText entry={byDate.get(date).student} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default function TeacherReport({ onLogout }) {
  const today = useToday();
  const students = listStudents();
  const [start, setStart] = useState(() => startOfWeekKey(today));
  const [end, setEnd] = useState(today);
  const [studentId, setStudentId] = useState(ALL);

  const validRange = isDateKey(start) && isDateKey(end) && start <= end;
  const entries = validRange ? listEntriesInRange(start, end) : [];
  const targets = studentId === ALL ? students : students.filter((s) => s.id === studentId);
  const entriesOf = (id) => entries.filter((entry) => entry.studentId === id);
  // 전체 인쇄 때는 기록이 없는 학생을 빼서 종이를 아낀다.
  const shown =
    studentId === ALL ? targets.filter((student) => entriesOf(student.id).length > 0) : targets;
  const periodText = validRange
    ? `${formatKoreanDate(start)} ~ ${formatKoreanDate(end)}`
    : '';

  const applyPreset = (preset) => {
    const [from, to] = preset.range(today);
    setStart(from);
    setEnd(to);
  };

  return (
    <main className="mx-auto max-w-5xl space-y-5 p-4 pb-24 sm:p-8 sm:pb-24">
      <div className="no-print space-y-5">
        <BackButton />
        <TeacherHeader title="기간별 모아 보기" onLogout={onLogout}>
          <button
            type="button"
            onClick={() => window.print()}
            disabled={!validRange || shown.length === 0}
            className="btn btn-primary"
          >
            <Printer className="size-4" aria-hidden="true" />
            인쇄하기
          </button>
        </TeacherHeader>

        <section aria-label="기간 선택" className="card space-y-3">
          <div role="group" aria-label="빠른 기간 선택" className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const [from, to] = preset.range(today);
              const active = from === start && to === end;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applyPreset(preset)}
                  className={`btn btn-small ${active ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <label className="text-sm">
              <span className="mb-1 block font-medium">시작일</span>
              <input
                type="date"
                value={start}
                max={end}
                onChange={(event) => setStart(event.target.value)}
                className="field"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium">종료일</span>
              <input
                type="date"
                value={end}
                min={start}
                onChange={(event) => setEnd(event.target.value)}
                className="field"
              />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium">학생</span>
              <select
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                className="field"
              >
                <option value={ALL}>전체 학생</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.number}번 {student.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!validRange && (
            <p role="alert" className="text-sm text-red-700">
              시작일과 종료일을 확인해 주세요. 시작일이 종료일보다 늦을 수 없어요.
            </p>
          )}
        </section>
      </div>

      {validRange && (
        <>
          <header className="report-title text-center">
            <h2 className="text-2xl">{APP_TITLE}</h2>
            <p className="text-sm text-stone-700">{periodText}</p>
          </header>
          {shown.length === 0 ? (
            <p className="card py-10 text-center text-stone-600">
              이 기간에는 작성된 칭찬이 없어요.
            </p>
          ) : (
            <div className="space-y-5">
              {shown.map((student) => (
                <StudentReport
                  key={student.id}
                  student={student}
                  entries={entriesOf(student.id)}
                />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
