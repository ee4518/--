import { useEffect, useState } from 'react';
import { clearPages, peekPages } from '../lib/pageTurn.js';
import { useBookScale } from '../lib/useBookScale.js';

/** 넘기기 전의 모습: 왼쪽 페이지는 그대로 두고, 오른쪽 페이지를 한 장 들어 왼쪽으로 넘긴다. */
function PageTurn({ pages, onDone }) {
  const place = (page) => (element) => element?.replaceChildren(page);

  return (
    <div
      className="turn-overlay"
      inert
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onDone();
      }}
    >
      <div className="turn-old-left turn-snapshot" ref={place(pages.left)} />
      <div className="turn-sheet">
        <div className="turn-face turn-snapshot" ref={place(pages.right)} />
        <div className="turn-face turn-back inner-sheet sheet-paper page-left" />
      </div>
    </div>
  );
}

/**
 * 선생님 화면의 펼친 책. 직전에 `capturePages()`를 불렀으면 책장 한 장을 넘기며 나타난다.
 * `children`(알림 창 등)은 확대·축소되는 책 바깥에 놓인다.
 */
export default function OpenBook({ left, right, children }) {
  const bookScale = useBookScale();
  const [turnedIn] = useState(peekPages);
  const [pages, setPages] = useState(turnedIn);
  useEffect(clearPages, []);

  return (
    // overflow-clip: 넘어가는 낱장이 화면 밖으로 나가도 스크롤 막대가 생기지 않게 한다.
    <main className="flex min-h-screen flex-col items-center justify-center overflow-clip p-3 md:p-4">
      <div
        className={`open-book w-full max-w-xl md:w-auto md:max-w-none ${turnedIn ? 'turned-in' : ''}`}
        style={bookScale ? { zoom: bookScale } : undefined}
      >
        <div className="inner-sheet sheet-paper page-left">
          <div className="page-content">{left}</div>
        </div>
        <div className="inner-sheet sheet-paper page-right">
          <div className="page-content">{right}</div>
        </div>
        {pages && bookScale && <PageTurn pages={pages} onDone={() => setPages(null)} />}
      </div>
      {children}
    </main>
  );
}
