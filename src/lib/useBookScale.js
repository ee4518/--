import { useEffect, useState } from 'react';

// 펼친 책의 설계 크기. 한 페이지는 표지와 같은 3:4 비율이다. (index.css의 .open-book과 맞춘다)
export const PAGE_WIDTH = 600;
const PAGE_HEIGHT = 800;
const BOOK_FRAME = 8;
const SCREEN_MARGIN = 16;
const WIDE_QUERY = '(min-width: 48rem)';

function measure() {
  if (!window.matchMedia(WIDE_QUERY).matches) return null;
  const { clientWidth, clientHeight } = document.documentElement;
  const fit = Math.min(
    (clientWidth - SCREEN_MARGIN * 2) / (PAGE_WIDTH * 2 + BOOK_FRAME * 2),
    (clientHeight - SCREEN_MARGIN * 2) / (PAGE_HEIGHT + BOOK_FRAME * 2),
  );
  // 너무 작아져 글씨를 못 읽게 되기 전에 멈추고, 대신 화면을 스크롤하게 한다.
  return Math.min(1.25, Math.max(0.6, fit));
}

/** 펼친 책을 화면에 맞추는 배율. 좁은 화면(페이지를 위아래로 쌓음)에서는 `null`이다. */
export function useBookScale() {
  const [scale, setScale] = useState(measure);

  useEffect(() => {
    const update = () => setScale(measure());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return scale;
}
