import { useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { getSticker } from '../lib/stickers.js';

/** 저장된 칭찬. `onEdit`/`onDelete`가 없으면 읽기 전용이다. */
export default function PraiseCard({ entry, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const { emoji, label, color } = getSticker(entry.stickerId);

  return (
    <article className="space-y-3">
      <div className="flex flex-col items-center gap-1">
        <span
          className="sticker size-20 -rotate-6 text-4xl"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        >
          {emoji}
        </span>
        <strong className="rounded-full bg-white px-3 py-0.5 font-display font-normal shadow-sm">
          {label}
        </strong>
      </div>

      <div className="rounded-2xl bg-white/75 p-4">
        <p className="leading-8 break-words whitespace-pre-wrap">{entry.content}</p>
        <time dateTime={entry.date} className="mt-2 block text-right text-xs text-stone-600">
          {entry.date}
        </time>
      </div>

      {(onEdit || onDelete) &&
        (confirming && onDelete ? (
          <div role="group" className="flex flex-wrap items-center justify-end gap-2">
            <span className="text-sm font-bold text-red-700">이 칭찬을 지울까요?</span>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={() => setConfirming(false)}
            >
              취소
            </button>
            <button type="button" onClick={onDelete} className="btn btn-danger btn-small">
              지우기
            </button>
          </div>
        ) : (
          <div className="flex justify-end gap-2">
            {onEdit && (
              <button type="button" className="btn btn-secondary btn-small" onClick={onEdit}>
                <Pencil className="size-3.5" aria-hidden="true" />
                수정
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="btn btn-secondary btn-small"
                onClick={() => setConfirming(true)}
              >
                <Trash2 className="size-3.5" aria-hidden="true" />
                삭제
              </button>
            )}
          </div>
        ))}
    </article>
  );
}
