import { useEffect, useState } from 'react';
import { toDateKey } from './date.js';

/** 오늘 날짜. 화면을 켜 둔 채 자정이 지나도 갱신된다. */
export function useToday() {
  const [today, setToday] = useState(() => toDateKey());

  useEffect(() => {
    const sync = () => setToday(toDateKey());
    const timer = setInterval(sync, 15_000);
    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return today;
}
