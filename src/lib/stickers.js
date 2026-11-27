/** 칭찬 스티커 8종. `id`는 저장 데이터의 `stickerId`와 일치한다. */
export const STICKERS = [
  { id: 'best', emoji: '🌟', label: '최고야', color: '#FFF1B8' },
  { id: 'kindness', emoji: '💖', label: '친절왕', color: '#FFD6E0' },
  { id: 'effort', emoji: '💪', label: '노력왕', color: '#FFDFC4' },
  { id: 'creativity', emoji: '💡', label: '아이디어', color: '#E8DCFF' },
  { id: 'cooperation', emoji: '🤝', label: '협동왕', color: '#CDEFE8' },
  { id: 'smile', emoji: '😊', label: '미소천사', color: '#FFE9C9' },
  { id: 'diligence', emoji: '📚', label: '성실왕', color: '#D3E8FB' },
  { id: 'clap', emoji: '👏', label: '참잘했어요', color: '#DCF2C8' },
];

export const DEFAULT_STICKER_ID = 'clap';

// 이전 단계에서 저장한 스티커는 가장 가까운 새 스티커로 보여준다.
const RENAMED_IDS = {
  caring: 'kindness',
  courage: 'best',
  honesty: 'best',
  growth: 'effort',
};

export function getSticker(stickerId) {
  const id = RENAMED_IDS[stickerId] ?? stickerId;
  return (
    STICKERS.find((sticker) => sticker.id === id) ??
    STICKERS.find((sticker) => sticker.id === DEFAULT_STICKER_ID)
  );
}
