// 교사 인증 상태. sessionStorage라서 새로고침에는 유지되고, 탭을 닫으면 해제된다.
const SESSION_KEY = 'praise_diary_teacher_session';

export function isTeacherLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === 'true';
}

export function startTeacherSession() {
  sessionStorage.setItem(SESSION_KEY, 'true');
}

export function endTeacherSession() {
  sessionStorage.removeItem(SESSION_KEY);
}
