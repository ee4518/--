import { useId, useState } from 'react';
import { Lightbulb, RefreshCw } from 'lucide-react';
import { pickSuggestions } from '../lib/suggestions.js';

/**
 * 본문 입력. `entry`가 있으면 수정 폼이다.
 * `suggestions`(문장 목록)를 주면 [칭찬 문장 추천] 버튼이 나타난다.
 */
export default function PraiseForm({ entry, placeholder, suggestions, onSubmit, onCancel }) {
  const contentId = useId();
  const [picks, setPicks] = useState(null);
  const [content, setContent] = useState(entry?.content ?? '');
  const [error, setError] = useState('');
  const isBlank = !content.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isBlank) return;
    try {
      onSubmit({ content });
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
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
          className="field resize-y leading-relaxed"
        />
      </div>

      {suggestions && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-expanded={picks !== null}
              onClick={() => setPicks(picks ? null : pickSuggestions(suggestions))}
              className="btn btn-secondary btn-small"
            >
              <Lightbulb className="size-3.5" aria-hidden="true" />
              칭찬 문장 추천
            </button>
            {picks && (
              <button
                type="button"
                onClick={() => setPicks(pickSuggestions(suggestions, 3, picks))}
                className="btn btn-secondary btn-small"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                다른 문장 보기
              </button>
            )}
          </div>
          {picks && (
            <>
              <p className="text-xs text-stone-600">
                마음에 드는 문장을 누르면 칭찬 내용에 들어가요. 내 이야기로 고쳐 써도 좋아요!
              </p>
              <ul className="space-y-1.5">
                {picks.map((text) => (
                  <li key={text}>
                    <button
                      type="button"
                      onClick={() => {
                        setContent((current) => (current.trim() ? `${current.trimEnd()}\n${text}` : text));
                        setError('');
                      }}
                      className="w-full rounded-xl border-2 border-dashed border-[#e6d5bc] bg-white/80 px-3 py-2 text-left text-sm leading-relaxed hover:bg-white"
                    >
                      {text}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            취소
          </button>
        )}
        <button type="submit" disabled={isBlank} className="btn btn-primary">
          저장하기
        </button>
      </div>
    </form>
  );
}
