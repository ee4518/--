// 역할별·날짜별 편집 권한. 화면(버튼 표시)과 데이터 모듈(저장·삭제)이 같은 규칙을 쓴다.
import { isDateKey } from './date.js';

/**
 * @param {'teacher'|'student'} role 지금 보고 있는 사람
 * @param {'teacher'|'student'} authorRole 칭찬의 작성자
 * @param {string} date 칭찬 날짜 `YYYY-MM-DD`
 * @param {string} today 오늘 날짜 `YYYY-MM-DD`
 */
export function canEditEntry({ role, authorRole, date, today }) {
  // 자기 몫의 칭찬만 편집할 수 있고, 미래 날짜는 누구도 편집할 수 없다.
  if (role !== authorRole || !isDateKey(date) || date > today) return false;
  if (role === 'teacher') return true; // 오늘 + 과거(소급)
  if (role === 'student') return date === today;
  return false;
}
