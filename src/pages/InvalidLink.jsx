import { ShieldAlert } from 'lucide-react';

/** 잘못된 학생 링크. 학생 정보나 다른 화면으로 가는 링크를 두지 않는다. */
export default function InvalidLink() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <ShieldAlert className="size-16 text-stone-400" aria-hidden="true" />
      <h1 className="max-w-md text-xl leading-relaxed font-bold">
        유효하지 않은 노트 주소입니다.
        <br />
        선생님께 새 링크를 요청해 주세요.
      </h1>
    </main>
  );
}
