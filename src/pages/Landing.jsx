import { BookHeart, GraduationCap } from 'lucide-react';

export default function Landing({ onTeacherMode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6 text-center">
      <BookHeart className="size-20 text-amber-500" aria-hidden="true" />
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">우리 반 비밀 칭찬 다이어리</h1>
        <p className="text-stone-600">
          학생은 선생님이 보내 준 나만의 링크로 들어와 주세요.
        </p>
      </div>
      <button
        type="button"
        onClick={onTeacherMode}
        className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-bold text-white shadow hover:bg-amber-600"
      >
        <GraduationCap className="size-5" aria-hidden="true" />
        선생님 모드
      </button>
    </main>
  );
}
