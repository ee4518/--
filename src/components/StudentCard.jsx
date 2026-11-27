import { BookOpen, Check, Eye, Link, Minus, Pencil, Trash2 } from 'lucide-react';
import { studentUrl } from '../lib/links.js';
import { navigate, paths } from '../lib/router.js';

function StatusBadge({ done, label, doneClassName }) {
  const Icon = done ? Check : Minus;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
        done ? doneClassName : 'bg-stone-100 text-stone-600'
      }`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label} {done ? '완료' : '미작성'}
    </span>
  );
}

export default function StudentCard({
  student,
  teacherDone,
  studentDone,
  onCopyLink,
  onEdit,
  onDelete,
}) {
  const who = `${student.number}번 ${student.name}`;

  return (
    <li className="card flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="sticker size-12 bg-[#fff1b8] font-display text-lg">
          {student.number}
        </span>
        <h2 className="min-w-0 flex-1 text-xl break-words">
          <span className="sr-only">{student.number}번 </span>
          {student.name}
        </h2>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`${who} 정보 수정`}
          title="번호·이름 수정"
          className="rounded-full p-2 text-stone-500 hover:bg-binder"
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={`${who} 삭제`}
          title="전출 학생 삭제"
          className="rounded-full p-2 text-stone-500 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <StatusBadge
          done={teacherDone}
          label="선생님 칭찬"
          doneClassName="bg-[#ffe8ec] text-rose-800"
        />
        <StatusBadge
          done={studentDone}
          label="셀프 칭찬"
          doneClassName="bg-[#d5f1ee] text-teal-900"
        />
      </div>

      <button
        type="button"
        onClick={() => navigate(paths.teacherDiary(student.id))}
        aria-label={`${who} 다이어리 열기`}
        className="btn btn-primary mt-auto"
      >
        <BookOpen className="size-4" aria-hidden="true" />
        다이어리 열기
      </button>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onCopyLink}
          aria-label={`${who} 링크 복사`}
          className="btn btn-secondary btn-small"
        >
          <Link className="size-3.5" aria-hidden="true" />
          링크 복사
        </button>
        <a
          href={studentUrl(student.accessToken)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${who} 학생 화면 미리보기 (새 탭)`}
          className="btn btn-secondary btn-small"
        >
          <Eye className="size-3.5" aria-hidden="true" />
          학생 화면 미리보기
        </a>
      </div>
    </li>
  );
}
