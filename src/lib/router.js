// URL 쿼리 기반의 작은 라우터.
//   /                              랜딩
//   /?student={accessToken}        학생 다이어리
//   /?view=teacher                 교사 홈
//   /?view=teacher&diary={id}      교사가 보는 학생 다이어리
//   /?view=teacher&page=settings   교사 설정
//   /?view=teacher&page=report     기간별 모아 보기
import { useEffect, useState } from 'react';

const CHANGE_EVENT = 'praise:navigate';

// 앱이 놓인 경로. 내 PC에서는 `/`, GitHub Pages에서는 `/저장소이름/`이다.
const ROOT = window.location.pathname;

export const paths = {
  landing: ROOT,
  teacherHome: `${ROOT}?view=teacher`,
  teacherSettings: `${ROOT}?view=teacher&page=settings`,
  teacherReport: `${ROOT}?view=teacher&page=report`,
  teacherDiary: (studentId) => `${ROOT}?view=teacher&diary=${encodeURIComponent(studentId)}`,
};

function parseRoute(search) {
  const params = new URLSearchParams(search);

  // student 파라미터가 있으면 다른 값과 상관없이 항상 학생 화면이다.
  if (params.has('student')) {
    return { name: 'student', accessToken: params.get('student') };
  }
  if (params.get('view') === 'teacher') {
    if (params.get('page') === 'settings') return { name: 'teacherSettings' };
    if (params.get('page') === 'report') return { name: 'teacherReport' };
    const studentId = params.get('diary');
    return studentId ? { name: 'teacherDiary', studentId } : { name: 'teacherHome' };
  }
  return { name: 'landing' };
}

export function navigate(path, { replace = false } = {}) {
  window.history[replace ? 'replaceState' : 'pushState'](null, '', path);
  window.dispatchEvent(new Event(CHANGE_EVENT));
  window.scrollTo(0, 0);
}

export function useRoute() {
  const [search, setSearch] = useState(window.location.search);

  useEffect(() => {
    const sync = () => setSearch(window.location.search);
    window.addEventListener('popstate', sync);
    window.addEventListener(CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(CHANGE_EVENT, sync);
    };
  }, []);

  return parseRoute(search);
}
