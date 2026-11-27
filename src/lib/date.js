const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

const pad = (n) => String(n).padStart(2, '0');

/** 기기의 현지 시간 기준 `YYYY-MM-DD`. toISOString()은 UTC라서 오전에 날짜가 밀린다. */
export function toDateKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

/** `YYYY-MM-DD`를 현지 시간 자정의 Date로 바꾼다. */
function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(2000, 0, 1);
  date.setFullYear(year, month - 1, day); // 100년 미만 연도도 그대로 해석한다.
  return date;
}

/** 실제로 존재하는 날짜의 `YYYY-MM-DD` 문자열인지 확인한다. */
export function isDateKey(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && toDateKey(parseDateKey(value)) === value;
}

export function shiftDateKey(dateKey, amount) {
  return toDateKey(addDays(parseDateKey(dateKey), amount));
}

/** `2026-11-27` → `2026년 11월 27일 (금)` */
export function formatKoreanDate(dateKey) {
  const date = parseDateKey(dateKey);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${WEEKDAYS[date.getDay()]})`;
}
