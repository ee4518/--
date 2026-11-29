import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { getClassName } from '../data/store.js';

const OPEN_MS = 900;

/**
 * 다이어리 표지. [선생님 모드]를 누르면 표지가 열리고, 이어서 로그인(또는 속지 화면)으로 넘어간다.
 * `modalOpen`은 열린 표지 위에 로그인 창이 떠 있는지를 알려 준다.
 */
export default function Landing({ onTeacherMode, modalOpen }) {
  // closed → opening(표지가 열리는 중) → open(열림)
  const [phase, setPhase] = useState(modalOpen ? 'open' : 'closed');

  useEffect(() => {
    if (phase !== 'opening') return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(
      () => {
        setPhase('open');
        onTeacherMode();
      },
      reduced ? 0 : OPEN_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, onTeacherMode]);

  // 로그인 창을 닫으면 표지도 다시 덮는다.
  useEffect(() => {
    if (phase === 'open' && !modalOpen) setPhase('closed');
  }, [phase, modalOpen]);

  const isOpen = phase !== 'closed';

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden p-6">
      <div className="cover-scene">
        <div className={`cover-book ${isOpen ? 'is-open' : ''}`}>
          <div className="cover-inner" aria-hidden="true">
            <p className="font-display text-xl">{getClassName()}</p>
            <p className="text-sm text-stone-600">칭찬 다이어리</p>
          </div>
          <div className="cover-flip">
            <div className="cover-face cover-front">
              <div className="cover-label space-y-1">
                <p className="text-sm">우리 반</p>
                <h1 className="text-2xl leading-snug">
                  비밀 칭찬
                  <br />
                  다이어리
                </h1>
              </div>
              <span className="relative z-10 text-5xl" aria-hidden="true">
                📒
              </span>
              <button
                type="button"
                onClick={() => setPhase('opening')}
                disabled={isOpen}
                className="btn btn-primary relative z-10 px-7 py-3 text-base"
              >
                <GraduationCap className="size-5" aria-hidden="true" />
                선생님 모드
              </button>
            </div>
            <div className="cover-face cover-back" aria-hidden="true" />
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-stone-700">
        학생은 선생님이 보내 준 나만의 링크로 들어와 주세요.
      </p>
    </main>
  );
}
