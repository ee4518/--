import { LogOut } from 'lucide-react';

export default function TeacherHeader({ title, onLogout }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-2xl font-bold">{title}</h1>
      <button
        type="button"
        onClick={onLogout}
        className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm hover:bg-stone-100"
      >
        <LogOut className="size-4" aria-hidden="true" />
        로그아웃
      </button>
    </header>
  );
}
