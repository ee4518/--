import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { getSticker } from '../lib/stickers.js';

const ACTION =
  'inline-flex items-center gap-1 rounded-lg border border-stone-300 px-3 py-1.5 text-sm hover:bg-stone-100';

/** 저장된 칭찬. `onEdit`/`onDelete`가 없으면 읽기 전용이다. */
export default function PraiseCard({ entry, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const { emoji, label, className } = getSticker(entry.stickerId);

  return (
    <article className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${className}`}
        >
          <span aria-hidden="true">{emoji}</span>
          {label}
        </span>
        <time dateTime={entry.date} className="text-xs text-stone-500">
          {entry.date}
        </time>
      </div>
      <p className="leading-relaxed break-words whitespace-pre-wrap">{entry.content}</p>

      {(onEdit || onDelete) &&
        (confirming && onDelete ? (
          <div role="group" className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <span className="text-sm text-red-700">이 칭찬을 지울까요?</span>
            <button type="button" className={ACTION} onClick={() => setConfirming(false)}>
              취소
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-bold text-white hover:bg-red-700"
            >
              지우기
            </button>
          </div>
        ) : (
          <div className="flex justify-end gap-2 pt-2">
            {onEdit && (
              <button type="button" className={ACTION} onClick={onEdit}>
                <Pencil className="size-4" aria-hidden="true" />
                수정
              </button>
            )}
            {onDelete && (
              <button type="button" className={ACTION} onClick={() => setConfirming(true)}>
                <Trash2 className="size-4" aria-hidden="true" />
                삭제
              </button>
            )}
          </div>
        ))}
    </article>
  );
}
