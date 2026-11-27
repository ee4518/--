import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatKoreanDate, isDateKey, shiftDateKey } from '../lib/date.js';

/** 조회 날짜 이동. 오늘보다 미래인 날짜로는 갈 수 없다. */
export default function DateNavigator({ date, today, onChange }) {
  const move = (next) => {
    // 달력에 직접 입력한 값은 max를 넘을 수 있으므로 여기서 한 번 더 막는다.
    if (isDateKey(next) && next <= today) onChange(next);
  };

  return (
    <nav aria-label="날짜 이동" className="card space-y-3 p-4 text-center">
      <h2 aria-live="polite" className="flex items-center justify-center gap-2 text-xl">
        {formatKoreanDate(date)}
        {date === today && (
          <span className="rounded-full bg-[#ffd6e0] px-2.5 py-0.5 text-sm">오늘</span>
        )}
      </h2>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => move(shiftDateKey(date, -1))}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          이전 날
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => move(today)}
          disabled={date === today}
        >
          오늘로 이동
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => move(shiftDateKey(date, 1))}
          disabled={date >= today}
        >
          다음 날
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
        <input
          type="date"
          aria-label="달력에서 날짜 선택"
          value={date}
          max={today}
          onChange={(event) => move(event.target.value)}
          className="field w-auto py-1.5 text-sm"
        />
      </div>
    </nav>
  );
}
