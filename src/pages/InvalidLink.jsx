/** 잘못된 학생 링크. 학생 정보나 다른 화면으로 가는 링크를 두지 않는다. */
export default function InvalidLink() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="card flex w-full max-w-md flex-col items-center gap-4 py-10 text-center">
        <span className="sticker size-20 bg-[#e8f4fd] text-4xl" aria-hidden="true">
          🔒
        </span>
        <h1 className="text-xl leading-relaxed">
          유효하지 않은 노트 주소입니다.
          <br />
          선생님께 새 링크를 요청해 주세요.
        </h1>
      </div>
    </main>
  );
}
