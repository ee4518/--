import { useId, useState } from 'react';
import { DEFAULT_STICKER_ID, getSticker, STICKERS } from '../lib/stickers.js';

/** 스티커 선택 + 본문 입력. `entry`가 있으면 수정 폼이다. */
export default function PraiseForm({ entry, placeholder, onSubmit, onCancel }) {
  const contentId = useId();
  const [stickerId, setStickerId] = useState(() =>
    entry ? getSticker(entry.stickerId).id : null,
  );
  const [content, setContent] = useState(entry?.content ?? '');
  const [error, setError] = useState('');
  const isBlank = !content.trim();
  const defaultSticker = getSticker(DEFAULT_STICKER_ID);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isBlank) return;
    try {
      onSubmit({ stickerId: stickerId ?? DEFAULT_STICKER_ID, content });
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">칭찬 스티커</legend>
        <div className="grid grid-cols-4 gap-2">
          {STICKERS.map((sticker) => {
            const selected = sticker.id === stickerId;
            return (
              <button
                key={sticker.id}
                type="button"
                aria-pressed={selected}
                // 한 번 더 누르면 선택이 풀린다.
                onClick={() => setStickerId(selected ? null : sticker.id)}
                className={`flex flex-col items-center gap-1 rounded-xl border-2 px-1 py-2 text-xs font-medium ${
                  selected
                    ? `border-amber-500 ${sticker.className}`
                    : 'border-transparent bg-stone-50 hover:bg-stone-100'
                }`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {sticker.emoji}
                </span>
                {sticker.label}
              </button>
            );
          })}
        </div>
        {!stickerId && (
          <p className="mt-2 text-xs text-stone-500">
            고르지 않으면 {defaultSticker.emoji} {defaultSticker.label} 스티커가 붙어요.
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor={contentId} className="mb-1 block text-sm font-medium">
          칭찬 내용
        </label>
        <textarea
          id={contentId}
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
            setError('');
          }}
          placeholder={placeholder}
          rows={4}
          className="w-full resize-y rounded-lg border border-stone-300 px-3 py-2 leading-relaxed focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-100"
          >
            취소
          </button>
        )}
        <button
          type="submit"
          disabled={isBlank}
          className="rounded-lg bg-amber-500 px-5 py-2 text-sm font-bold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          저장하기
        </button>
      </div>
    </form>
  );
}
