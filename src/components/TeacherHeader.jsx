import { LogOut } from 'lucide-react';

/** 교사 화면 머리말. `children`은 로그아웃 옆에 놓이는 추가 버튼이다. */
export default function TeacherHeader({ title, onLogout, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl sm:text-3xl">{title}</h1>
      <div className="flex flex-wrap gap-2">
        {children}
        <button type="button" onClick={onLogout} className="btn btn-secondary">
          <LogOut className="size-4" aria-hidden="true" />
          로그아웃
        </button>
      </div>
    </header>
  );
}
