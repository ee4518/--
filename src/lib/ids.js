// getRandomValues는 http(교실 내부망)에서도 동작한다. randomUUID는 보안 연결이 필요하다.
function randomHex(byteLength) {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** `taken`에 없는 값을 만든다. 만든 값은 `taken`에 추가한다. */
function createUnique(prefix, byteLength, taken) {
  let value;
  do {
    value = `${prefix}_${randomHex(byteLength)}`;
  } while (taken.has(value));
  taken.add(value);
  return value;
}

export const createStudentId = (taken) => createUnique('stu', 8, taken);

/** 학생 고유 링크에 쓰는 토큰. 추측하기 어렵도록 48비트 난수를 쓴다. */
export const createAccessToken = (taken) => createUnique('stu', 6, taken);

export const createEntryId = (taken) => createUnique('ent', 8, taken);
