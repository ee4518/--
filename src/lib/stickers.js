import {
  Flame,
  HandHeart,
  Handshake,
  Heart,
  Lightbulb,
  ShieldCheck,
  Sprout,
  Star,
} from 'lucide-react';

/** 칭찬 스티커 8종. `id`는 저장 데이터의 `stickerId`와 일치한다. */
export const STICKERS = [
  { id: 'kindness', label: '친절', Icon: Heart, className: 'bg-rose-100 text-rose-700' },
  { id: 'effort', label: '노력', Icon: Flame, className: 'bg-orange-100 text-orange-700' },
  { id: 'courage', label: '용기', Icon: Star, className: 'bg-yellow-100 text-yellow-800' },
  { id: 'honesty', label: '정직', Icon: ShieldCheck, className: 'bg-sky-100 text-sky-700' },
  { id: 'cooperation', label: '협동', Icon: Handshake, className: 'bg-teal-100 text-teal-700' },
  { id: 'caring', label: '배려', Icon: HandHeart, className: 'bg-pink-100 text-pink-700' },
  { id: 'creativity', label: '창의', Icon: Lightbulb, className: 'bg-violet-100 text-violet-700' },
  { id: 'growth', label: '성장', Icon: Sprout, className: 'bg-lime-100 text-lime-800' },
];

export function getSticker(stickerId) {
  return STICKERS.find((sticker) => sticker.id === stickerId) ?? STICKERS[0];
}
