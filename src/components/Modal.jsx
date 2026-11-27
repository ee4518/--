import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * 네이티브 <dialog> 모달. 포커스 가두기와 Esc 닫기는 브라우저가 처리한다.
 * 처음 포커스를 줄 요소에는 `data-autofocus`를 붙인다.
 */
export default function Modal({ title, Icon, onClose, wide = false, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('[data-autofocus]')?.focus();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl border-4 border-binder bg-cream p-6 text-cocoa shadow-xl backdrop:bg-cocoa/50 ${
        wide ? 'max-w-lg' : 'max-w-sm'
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id={titleId} className="flex items-center gap-2 text-xl">
          {Icon && <Icon className="size-5 text-[#d98a3d]" aria-hidden="true" />}
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="rounded-full p-1 text-stone-500 hover:bg-binder"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
