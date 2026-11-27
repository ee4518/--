import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';

/** 잠깐 보였다 사라지는 안내. `[message, show]`를 돌려준다. */
export function useToast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // 같은 문구를 연달아 띄워도 시간이 다시 시작되도록 객체로 보관한다.
  const show = useCallback((message) => setToast({ message }), []);

  return [toast?.message, show];
}

export default function Toast({ message }) {
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
      {message && (
        <p className="flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm text-white shadow-lg">
          <Check className="size-4" aria-hidden="true" />
          {message}
        </p>
      )}
    </div>
  );
}
