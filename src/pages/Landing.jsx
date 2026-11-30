import { useEffect, useState } from 'react';
import { APP_TITLE } from '../lib/appInfo.js';
import { PAGE_WIDTH, useBookScale } from '../lib/useBookScale.js';

// 표지가 먼저 넘어가고 속지 두 장이 뒤따라 넘어가는 데 걸리는 시간 (index.css의 전환과 맞춘다)
const OPEN_MS = 1400;
// 덮인 표지의 너비 (index.css의 .cover-book: 21rem)
const COVER_WIDTH = 336;

/**
 * 다이어리 표지. [선생님 모드]를 누르면 책장이 넘어가며 펼쳐지고, 이어서 로그인(또는 속지 화면)으로 넘어간다.
 * `modalOpen`은 열린 표지 위에 로그인 창이 떠 있는지를 알려 준다.
 */
export default function Landing({ onTeacherMode, modalOpen }) {
  // closed → opening(표지가 열리는 중) → open(열림)
  const [phase, setPhase] = useState(modalOpen ? 'open' : 'closed');
  const bookScale = useBookScale();

  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const timer = setTimeout(() => {
      setPhase('open');
      onTeacherMode();
    }, OPEN_MS);
    return () => clearTimeout(timer);
  }, [phase, onTeacherMode]);

  // 로그인 창을 닫으면 표지도 다시 덮는다.
  useEffect(() => {
    if (phase === 'open' && !modalOpen) setPhase('closed');
  }, [phase, modalOpen]);

  const isOpen = phase !== 'closed';
  // 펼친 한 페이지가 선생님 홈의 한 페이지와 같아지는 배율
  const openScale = bookScale ? (bookScale * PAGE_WIDTH) / COVER_WIDTH : 1;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden p-6">
      <div className="cover-scene relative">
        <div
          className={`cover-book ${isOpen ? 'is-open' : ''}`}
          style={{ '--open-scale': openScale }}
        >
          <div className="cover-inner sheet-paper binder-holes" aria-hidden="true">
            <p className="font-display text-2xl font-bold">{APP_TITLE}</p>
          </div>
          <div className="cover-leaf cover-leaf-second sheet-paper binder-holes" aria-hidden="true" />
          <div className="cover-leaf cover-leaf-first sheet-paper binder-holes" aria-hidden="true" />
          <div className="cover-flip">
            <div className="cover-face cover-front">
              <h1 className="cover-title">{APP_TITLE}</h1>
              <button
                type="button"
                onClick={() => setPhase('opening')}
                disabled={isOpen}
                className="btn cover-button px-6 py-2"
              >
                선생님 모드
              </button>
            </div>
            <div className="cover-face cover-back" aria-hidden="true">
              <div className="cover-endpaper sheet-paper binder-holes" />
            </div>
          </div>
        </div>
        <p
          className={`absolute top-full left-1/2 mt-6 w-max max-w-[90vw] -translate-x-1/2 text-center text-sm text-stone-700 transition-opacity ${
            isOpen ? 'opacity-0' : ''
          }`}
        >
          학생은 선생님이 보내 준 나만의 링크로 들어와 주세요.
        </p>
      </div>
    </main>
  );
}
