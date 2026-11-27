import { GraduationCap } from 'lucide-react';

export default function Landing({ onTeacherMode }) {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="binder w-full max-w-md">
        <div className="diary-page page-teacher flex flex-col items-center gap-5 px-6 pt-10 pb-8 text-center">
          <span className="tape tape-pink" aria-hidden="true" />
          <span className="sticker size-24 -rotate-6 bg-white text-5xl" aria-hidden="true">
            📒
          </span>
          <div className="space-y-2">
            <h1 className="text-3xl">우리 반 비밀 칭찬 다이어리</h1>
            <p className="text-sm text-stone-700">
              학생은 선생님이 보내 준 나만의 링크로 들어와 주세요.
            </p>
          </div>
          <button type="button" onClick={onTeacherMode} className="btn btn-primary px-7 py-3 text-base">
            <GraduationCap className="size-5" aria-hidden="true" />
            선생님 모드
          </button>
        </div>
      </div>
    </main>
  );
}
