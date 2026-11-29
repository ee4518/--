import { useId, useState } from 'react';

/** 본문 입력. `entry`가 있으면 수정 폼이다. */
export default function PraiseForm({ entry, placeholder, onSubmit, onCancel }) {
  const contentId = useId();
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
