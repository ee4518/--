import { TriangleAlert } from 'lucide-react';

export default function DataError() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <TriangleAlert className="size-16 text-amber-500" aria-hidden="true" />
      <h1 className="text-xl font-bold">저장된 데이터를 읽을 수 없어요.</h1>
      <p className="max-w-md text-stone-600">
        브라우저의 저장 공간 사용이 막혀 있거나 데이터가 손상되었어요. 기록을 보호하기 위해
        덮어쓰지 않았어요. 선생님께 알려 주세요.
      </p>
    </main>
  );
}
