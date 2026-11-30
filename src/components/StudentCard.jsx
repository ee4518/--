import { BookOpen, Check, Eye, Link, Minus, Pencil, Trash2 } from 'lucide-react';
import { studentUrl } from '../lib/links.js';
import { capturePages } from '../lib/pageTurn.js';
import { navigate, paths } from '../lib/router.js';

function StatusBadge({ done, label, shortLabel, doneClassName }) {
  const Icon = done ? Check : Minus;
  const text = `${label} ${done ? '완료' : '미작성'}`;
  return (
    <span
      title={text}
      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
        done ? doneClassName : 'bg-stone-100 text-stone-600'
      }`}
    >
      <Icon className="size-3" aria-hidden="true" />
      <span aria-hidden="true">{shortLabel}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

/** 속지 한 페이지에 3칸씩 놓는 작은 학생 카드 */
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
    <li className="card flex min-w-0 flex-col justify-between gap-1 rounded-2xl p-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="sticker size-8 border-2 bg-[#fff1b8] font-display text-sm">
          {student.number}
        </span>
        <h2 className="min-w-14 flex-1 truncate text-base" title={student.name}>
          <span className="sr-only">{student.number}번 </span>
          {student.name}
        </h2>
        <span className="ml-auto flex">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`${who} 정보 수정`}
            title="번호·이름 수정"
            className="rounded-full p-1 text-stone-500 hover:bg-binder"
          >
            <Pencil className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`${who} 삭제`}
            title="전출 학생 삭제"
            className="rounded-full p-1 text-stone-500 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="size-3.5" aria-hidden="true" />
          </button>
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-1">
        <StatusBadge
          done={teacherDone}
          label="선생님 칭찬"
          shortLabel="선생님"
          doneClassName="bg-[#ffe8ec] text-rose-800"
        />
        <StatusBadge
          done={studentDone}
          label="셀프 칭찬"
          shortLabel="셀프"
          doneClassName="bg-[#d5f1ee] text-teal-900"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          capturePages();
          navigate(paths.teacherDiary(student.id));
        }}
        aria-label={`${who} 다이어리 열기`}
        className="btn btn-primary btn-small py-1"
      >
        <BookOpen className="size-3.5" aria-hidden="true" />
        다이어리 열기
      </button>
      <div className="grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={onCopyLink}
          aria-label={`${who} 링크 복사`}
          className="btn btn-secondary btn-small gap-1 px-1 py-1 whitespace-nowrap"
        >
          <Link className="size-3" aria-hidden="true" />
          링크 복사
        </button>
        <a
          href={studentUrl(student.accessToken)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${who} 학생 화면 미리보기 (새 탭)`}
          title="학생 화면 미리보기"
          className="btn btn-secondary btn-small gap-1 px-1 py-1 whitespace-nowrap"
        >
          <Eye className="size-3" aria-hidden="true" />
          미리보기
        </a>
      </div>
    </li>
  );
}
