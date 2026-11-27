// 데이터 접근은 모두 이 모듈을 거친다.
// 나중에 Supabase/Firebase로 바꿀 때는 이 파일의 구현만 교체하면 된다.
import { createSeedData } from './seed.js';

export const STORAGE_KEY = 'praise_diary_v1';

function isValidData(data) {
  return (
    typeof data?.teacherConfig?.pin === 'string' &&
    Array.isArray(data.students) &&
    Array.isArray(data.entries)
  );
}

export function saveData(data) {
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
    saveData(seed);
    return seed;
  }

  const data = JSON.parse(raw);
  if (!isValidData(data)) {
    throw new Error('저장된 데이터의 형식이 올바르지 않습니다.');
  }
  return data;
}

export function verifyTeacherPin(pin) {
  return pin === loadData().teacherConfig.pin;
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

/** 한 학생의 기록만 반환한다. 최신 날짜가 앞에 온다. */
export function listEntriesByStudent(studentId) {
  return loadData()
    .entries.filter((entry) => entry.studentId === studentId)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function listEntriesByDate(date) {
  return loadData().entries.filter((entry) => entry.date === date);
}
