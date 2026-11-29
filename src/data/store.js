// 데이터 접근은 모두 이 모듈을 거친다.
// 나중에 Supabase/Firebase로 바꿀 때는 이 파일의 구현만 교체하면 된다.
import { parseBackup } from '../lib/backup.js';
import { toDateKey } from '../lib/date.js';
import { createAccessToken, createEntryId, createStudentId } from '../lib/ids.js';
import { canEditEntry } from '../lib/permissions.js';
import { checkNewPin, isWeakPin } from '../lib/pin.js';
import { checkStudentFields, normalizeName } from '../lib/roster.js';
import { createSeedData } from './seed.js';

export { MIN_PIN_LENGTH } from '../lib/pin.js';
export const MAX_CLASS_NAME_LENGTH = 20;

export const STORAGE_KEY = 'praise_diary_v1';
const CHANGE_EVENT = 'praise:data-changed';

function isValidData(data) {
  return (
    typeof data?.teacherConfig?.pin === 'string' &&
    Array.isArray(data.students) &&
    Array.isArray(data.entries)
  );
}

function writeData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * 저장된 데이터를 읽는다. 키가 없을 때만 샘플 데이터를 만든다.
 * 손상된 데이터는 덮어쓰지 않고 오류를 던진다(기록 유실 방지).
 */
export function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (raw === null) {
    const seed = createSeedData();
    writeData(seed);
    return seed;
  }

  const data = JSON.parse(raw);
  if (!isValidData(data)) {
    throw new Error('저장된 데이터의 형식이 올바르지 않습니다.');
  }
  return data;
}

/** 데이터가 바뀌면(이 탭 또는 다른 탭) `listener`를 부른다. 구독 해제 함수를 돌려준다. */
export function subscribe(listener) {
  const onStorage = (event) => {
    if (event.key === STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener('storage', onStorage);
  };
}

function commit(data) {
  try {
    writeData(data);
  } catch (error) {
    console.error(error);
    throw new Error('저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.');
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function verifyTeacherPin(pin) {
  return pin === loadData().teacherConfig.pin;
}

/** 저장된 비밀번호가 처음 값(1234)이거나 너무 짧아서 바꿔야 하는지 */
export function isTeacherPinWeak() {
  return isWeakPin(loadData().teacherConfig.pin);
}

export function getClassName() {
  return loadData().teacherConfig.className;
}

/** 출석 번호 오름차순 학생 목록 (교사 화면 전용) */
export function listStudents() {
  return [...loadData().students].sort((a, b) => a.number - b.number);
}

export function findStudentById(studentId) {
  return loadData().students.find((student) => student.id === studentId) ?? null;
}

/** 토큰이 정확히 일치하는 학생 한 명만 반환한다. */
export function findStudentByToken(accessToken) {
  if (!accessToken) return null;
  return loadData().students.find((student) => student.accessToken === accessToken) ?? null;
}

export function listEntriesByDate(date) {
  return loadData().entries.filter((entry) => entry.date === date);
}

/** `start`~`end`(양 끝 포함) 사이의 모든 칭찬. 날짜 키는 문자열 비교가 곧 날짜 순서다. */
export function listEntriesInRange(start, end) {
  return loadData().entries.filter((entry) => entry.date >= start && entry.date <= end);
}

/** 한 학생의 특정 날짜에 해당 작성자가 쓴 칭찬(하루 1개) */
export function findEntry(studentId, date, authorRole) {
  return (
    loadData().entries.find(
      (entry) =>
        entry.studentId === studentId &&
        entry.date === date &&
        entry.authorRole === authorRole,
    ) ?? null
  );
}

function assertCanEdit(role, date) {
  // 화면이 오래 열려 있었을 수 있으므로 저장하는 순간의 날짜로 다시 확인한다.
  if (!canEditEntry({ role, authorRole: role, date, today: toDateKey() })) {
    throw new Error('이 날짜의 칭찬은 바꿀 수 없어요.');
  }
}

const isSameSlot = (entry, studentId, date, role) =>
  entry.studentId === studentId && entry.date === date && entry.authorRole === role;

/**
 * 칭찬을 새로 쓰거나(`entryId` 없음) 고친다(`entryId` 있음).
 * 작성자는 항상 `role` 본인이다.
 */
export function saveEntry({ role, studentId, date, entryId, content }) {
  assertCanEdit(role, date);

  const text = content.trim();
  if (!text) throw new Error('칭찬 내용을 적어 주세요.');

  const data = loadData();
  if (!data.students.some((student) => student.id === studentId)) {
    throw new Error('학생 정보를 찾을 수 없어요.');
  }

  const fields = {
    content: text,
    updatedAt: new Date().toISOString(),
  };
  const existing = data.entries.find((entry) => isSameSlot(entry, studentId, date, role));

  if (entryId) {
    if (existing?.id !== entryId) {
      throw new Error('이미 삭제된 칭찬이에요. 새로고침해 주세요.');
    }
    Object.assign(existing, fields);
  } else {
    if (existing) throw new Error('이 날짜에는 이미 칭찬이 있어요.');
    data.entries.push({
      id: createEntryId(new Set(data.entries.map((entry) => entry.id))),
      studentId,
      date,
      authorRole: role,
      ...fields,
    });
  }

  commit(data);
}

export function deleteEntry({ role, studentId, date }) {
  assertCanEdit(role, date);

  const data = loadData();
  data.entries = data.entries.filter((entry) => !isSameSlot(entry, studentId, date, role));
  commit(data);
}

// ─── 아래는 교사 화면 전용 ───

/** 학생 여러 명을 한 번에 등록한다. 하나라도 문제가 있으면 아무도 등록하지 않는다. */
export function addStudents(list) {
  const data = loadData();
  const ids = new Set(data.students.map((student) => student.id));
  const tokens = new Set(data.students.map((student) => student.accessToken));
  const numbers = new Set(data.students.map((student) => student.number));
  const createdAt = new Date().toISOString();

  for (const item of list) {
    const name = normalizeName(item.name);
    const problem = checkStudentFields(item.number, name);
    if (problem) throw new Error(problem);
    if (numbers.has(item.number)) throw new Error(`${item.number}번은 이미 등록되어 있어요.`);
    numbers.add(item.number);
    data.students.push({
      id: createStudentId(ids),
      number: item.number,
      name,
      accessToken: createAccessToken(tokens),
      createdAt,
    });
  }

  commit(data);
  return list.length;
}

/** 번호·이름만 바꾼다. 고유 링크와 기록은 그대로다. */
export function updateStudent(studentId, { number, name }) {
  const data = loadData();
  const student = data.students.find((item) => item.id === studentId);
  if (!student) throw new Error('학생 정보를 찾을 수 없어요.');

  const nextName = normalizeName(name);
  const problem = checkStudentFields(number, nextName);
  if (problem) throw new Error(problem);
  if (data.students.some((item) => item.id !== studentId && item.number === number)) {
    throw new Error(`${number}번은 다른 학생이 쓰고 있어요.`);
  }

  Object.assign(student, { number, name: nextName });
  commit(data);
}

/** 전출 학생 삭제. 그 학생의 칭찬 기록도 함께 지운다. */
export function deleteStudent(studentId) {
  const data = loadData();
  data.students = data.students.filter((student) => student.id !== studentId);
  data.entries = data.entries.filter((entry) => entry.studentId !== studentId);
  commit(data);
}

export function countEntries(studentId) {
  return loadData().entries.filter((entry) => entry.studentId === studentId).length;
}

export function updateClassName(className) {
  const next = className.trim().replace(/\s+/g, ' ');
  if (!next) throw new Error('학급명을 적어 주세요.');
  if (next.length > MAX_CLASS_NAME_LENGTH) {
    throw new Error(`학급명은 ${MAX_CLASS_NAME_LENGTH}자까지 적을 수 있어요.`);
  }
  const data = loadData();
  data.teacherConfig.className = next;
  commit(data);
}

export function changeTeacherPin(currentPin, nextPin) {
  const data = loadData();
  if (currentPin !== data.teacherConfig.pin) throw new Error('현재 비밀번호가 맞지 않아요.');
  const problem = checkNewPin(nextPin);
  if (problem) throw new Error(problem);
  if (nextPin === currentPin) throw new Error('지금 비밀번호와 다른 비밀번호를 만들어 주세요.');
  data.teacherConfig.pin = nextPin;
  commit(data);
}

/** 백업 파일에 담을 JSON 문자열 */
export function exportBackup() {
  return JSON.stringify(loadData(), null, 2);
}

/** 현재 데이터를 백업 내용으로 통째로 바꾼다. */
export function restoreBackup(text) {
  commit(parseBackup(text));
}

export function resetToSampleData() {
  commit(createSeedData());
}
