import { getSticker } from '../lib/stickers.js';

export default function PraiseCard({ entry }) {
  if (!entry) {
    return <p className="py-3 text-sm text-stone-500">아직 작성된 칭찬이 없어요.</p>;
  }

  const { Icon, label, className } = getSticker(entry.stickerId);

  return (
    <article className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold ${className}`}
        >
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </span>
        <time dateTime={entry.date} className="text-xs text-stone-500">
          {entry.date}
        </time>
      </div>
      <p className="leading-relaxed whitespace-pre-wrap">{entry.content}</p>
    </article>
  );
}
