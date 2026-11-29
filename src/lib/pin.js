// 교사 비밀번호 규칙과 로그인 실패 잠금.
// 이 앱은 서버가 없어서 브라우저 안에서만 막는다. 같은 PC를 쓰는 사람의 우발적인 접근을 줄이는 용도다.

export const DEFAULT_PIN = '1234';
export const MIN_PIN_LENGTH = 6;

export const PIN_RULE_TEXT = `공백 없이 ${MIN_PIN_LENGTH}자 이상, 같은 글자 반복(111111)이나 연속 숫자(123456)는 쓸 수 없어요.`;

/** 연속된 숫자·문자(123456, 654321, abcdef)인지 확인한다. */
function isSequence(pin) {
  const codes = [...pin].map((char) => char.charCodeAt(0));
  const step = codes[1] - codes[0];
  return Math.abs(step) === 1 && codes.every((code, i) => i === 0 || code - codes[i - 1] === step);
}

/** 새 비밀번호로 쓸 수 없으면 이유를, 괜찮으면 빈 문자열을 돌려준다. */
export function checkNewPin(pin) {
  if (/\s/.test(pin) || pin.length < MIN_PIN_LENGTH) return PIN_RULE_TEXT;
  if (pin === DEFAULT_PIN) return '처음 비밀번호(1234)는 다시 쓸 수 없어요.';
  if (new Set(pin).size === 1 || isSequence(pin)) return PIN_RULE_TEXT;
  return '';
}

/** 저장된 비밀번호가 지금 규칙에 못 미치면(예: 처음 값 1234) 바꾸도록 안내한다. */
export function isWeakPin(pin) {
  return checkNewPin(pin) !== '';
}

// ─── 로그인 실패 잠금 ───
const LOCK_KEY = 'praise_diary_login_lock';
export const MAX_FAILS = 5;
export const LOCK_SECONDS = 60;

function readLock() {
  try {
    const value = JSON.parse(localStorage.getItem(LOCK_KEY));
    return { fails: Number(value?.fails) || 0, lockedUntil: Number(value?.lockedUntil) || 0 };
  } catch {
    return { fails: 0, lockedUntil: 0 };
  }
}

function writeLock(lock) {
  try {
    localStorage.setItem(LOCK_KEY, JSON.stringify(lock));
  } catch {
    // 저장이 막힌 브라우저에서는 잠금 없이 계속한다.
  }
}

/** 지금 잠겨 있으면 남은 초를, 아니면 0을 돌려준다. */
export function lockSecondsLeft(now = Date.now()) {
  return Math.max(0, Math.ceil((readLock().lockedUntil - now) / 1000));
}

/** 비밀번호가 틀렸을 때 부른다. 연속으로 MAX_FAILS번 틀리면 잠근다. */
export function recordLoginFailure(now = Date.now()) {
  const lock = readLock();
  const fails = lock.fails + 1;
  if (fails >= MAX_FAILS) {
    writeLock({ fails: 0, lockedUntil: now + LOCK_SECONDS * 1000 });
  } else {
    writeLock({ fails, lockedUntil: lock.lockedUntil });
  }
  return { remainingTries: Math.max(0, MAX_FAILS - fails), lockedFor: lockSecondsLeft(now) };
}

export function clearLoginFailures() {
  writeLock({ fails: 0, lockedUntil: 0 });
}
