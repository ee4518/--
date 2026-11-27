/** 학생에게 전달하는 고유 링크 (현재 접속 주소 기준) */
export function studentUrl(accessToken) {
  const { origin, pathname } = window.location;
  return `${origin}${pathname}?student=${encodeURIComponent(accessToken)}`;
}

/** `번호 / 이름 / 고유 URL` 한 줄씩 */
export function formatAllLinks(students) {
  return students
    .map((student) => `${student.number} / ${student.name} / ${studentUrl(student.accessToken)}`)
    .join('\n');
}
