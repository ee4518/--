/** 칭찬 스티커 8종. `id`는 저장 데이터의 `stickerId`와 일치한다. */
export const STICKERS = [
  { id: 'clap', emoji: '👏', label: '참잘했어요', className: 'bg-amber-100 text-amber-800' },
  { id: 'kindness', emoji: '💖', label: '친절', className: 'bg-rose-100 text-rose-700' },
  { id: 'effort', emoji: '🔥', label: '노력', className: 'bg-orange-100 text-orange-700' },
  { id: 'courage', emoji: '⭐', label: '용기', className: 'bg-yellow-100 text-yellow-800' },
  { id: 'honesty', emoji: '💎', label: '정직', className: 'bg-sky-100 text-sky-700' },
  { id: 'cooperation', emoji: '🤝', label: '협동', className: 'bg-teal-100 text-teal-700' },
  { id: 'creativity', emoji: '💡', label: '창의', className: 'bg-violet-100 text-violet-700' },
  { id: 'growth', emoji: '🌱', label: '성장', className: 'bg-lime-100 text-lime-800' },
];

export const DEFAULT_STICKER_ID = 'clap';

// Milestone 1 샘플 데이터에 있던 '배려' 스티커는 '친절'로 보여준다.
const RENAMED_IDS = { caring: 'kindness' };

export function getSticker(stickerId) {
  const id = RENAMED_IDS[stickerId] ?? stickerId;
  return STICKERS.find((sticker) => sticker.id === id) ?? STICKERS[0];
}
