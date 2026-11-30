// 책장 한 장을 넘기려면 넘기기 전의 두 페이지가 필요하다. 화면을 바꾸기 직전에 복사해 둔다.
let snapshot = null;

/** 지금 펼쳐진 두 페이지를 복사해 둔다. 다음에 열리는 책이 이 모습에서 한 장을 넘긴다. */
export function capturePages() {
  const left = document.querySelector('.open-book > .page-left');
  const right = document.querySelector('.open-book > .page-right');
  snapshot = left && right ? { left: left.cloneNode(true), right: right.cloneNode(true) } : null;
}

export function peekPages() {
  return snapshot;
}

export function clearPages() {
  snapshot = null;
}
