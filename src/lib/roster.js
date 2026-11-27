// 학생 번호·이름 규칙과 `번호 이름` 명단 파싱.

export const MAX_NUMBER = 999;
export const MAX_NAME_LENGTH = 20;

export function isValidNumber(number) {
  return Number.isInteger(number) && number >= 1 && number <= MAX_NUMBER;
}

/** 앞뒤 공백을 없애고, 이름 안의 연속 공백은 한 칸으로 줄인다. */
export function normalizeName(name) {
  return String(name).trim().replace(/\s+/g, ' ');
}

/** 번호·이름이 올바르지 않으면 이유를, 올바르면 `null`을 돌려준다. */
export function checkStudentFields(number, name) {
  if (!isValidNumber(number)) return `번호는 1부터 ${MAX_NUMBER}까지의 숫자여야 해요.`;
  if (!name) return '이름을 적어 주세요.';
  if (name.length > MAX_NAME_LENGTH) return `이름은 ${MAX_NAME_LENGTH}자까지 적을 수 있어요.`;
  // "1 김민준 2 이서연"처럼 한 줄에 두 명을 적은 경우
  if (/(^|\s)\d+(\s|$)/.test(name)) return '한 줄에는 한 명만 적어 주세요.';
  return null;
}

/**
 * 붙여넣은 명단을 해석한다. 빈 줄은 건너뛴다.
 * @param {string} text 줄마다 `번호 이름`
 * @param {number[]} takenNumbers 이미 등록된 출석 번호
 * @returns {{ students: {number:number,name:string}[], errors: {line:number,text:string,reason:string}[] }}
 */
export function parseRoster(text, takenNumbers = []) {
  const registered = new Set(takenNumbers);
  const seen = new Map(); // 번호 → 줄 번호
  const students = [];
  const errors = [];

  text.split(/\r?\n/).forEach((rawLine, index) => {
    const line = index + 1;
    const trimmed = rawLine.trim();
    if (!trimmed) return;

    const fail = (reason) => errors.push({ line, text: trimmed, reason });
    const match = trimmed.match(/^(\d+)\s+(.+)$/);
    if (!match) {
      fail('"번호 이름" 형식이 아니에요. 번호와 이름 사이를 띄어 주세요.');
      return;
    }

    const number = Number(match[1]);
    const name = normalizeName(match[2]);
    const problem = checkStudentFields(number, name);
    if (problem) fail(problem);
    else if (registered.has(number)) fail(`${number}번은 이미 등록되어 있어요.`);
    else if (seen.has(number)) fail(`${seen.get(number)}번째 줄과 번호가 같아요.`);
    else {
      seen.set(number, line);
      students.push({ number, name });
    }
  });

  return { students, errors };
}
