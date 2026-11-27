// 백업 파일 검사. 잘못된 파일이 현재 기록을 덮어쓰지 않도록 전부 확인한 뒤 통과시킨다.
import { isDateKey } from './date.js';
import { checkStudentFields, normalizeName } from './roster.js';

const isText = (value) => typeof value === 'string' && value.trim() !== '';
const isObject = (value) => typeof value === 'object' && value !== null;

function fail(reason) {
  throw new Error(`백업 파일을 읽을 수 없어요. ${reason}`);
}

function assertUnique(set, value, reason) {
  if (set.has(value)) fail(reason);
  set.add(value);
}

/** 백업 파일 내용(JSON 문자열)을 검사해 알려진 항목만 담은 데이터를 돌려준다. */
export function parseBackup(text) {
  let raw;
  try {
    raw = JSON.parse(text.replace(/^﻿/, ''));
  } catch {
    fail('JSON 형식이 아니에요.');
  }

  const config = raw?.teacherConfig;
  if (!isText(config?.pin) || !isText(config?.className)) {
    fail('교사 설정(비밀번호, 학급명)이 없어요.');
  }
  if (!Array.isArray(raw.students) || !Array.isArray(raw.entries)) {
    fail('학생 또는 칭찬 목록이 없어요.');
  }

  const ids = new Set();
  const tokens = new Set();
  const numbers = new Set();
  const students = raw.students.map((student, index) => {
    const where = `${index + 1}번째 학생`;
    if (!isObject(student) || !isText(student.id) || !isText(student.accessToken)) {
      fail(`${where}의 정보가 빠져 있어요.`);
    }
    const name = isText(student.name) ? normalizeName(student.name) : '';
    const problem = checkStudentFields(student.number, name);
    if (problem) fail(`${where}: ${problem}`);
    assertUnique(ids, student.id, `${where}의 ID가 중복돼요.`);
    assertUnique(tokens, student.accessToken, `${where}의 링크 토큰이 중복돼요.`);
    assertUnique(numbers, student.number, `${where}의 출석 번호가 중복돼요.`);
    return {
      id: student.id,
      number: student.number,
      name,
      accessToken: student.accessToken,
      createdAt: String(student.createdAt ?? ''),
    };
  });

  const entryIds = new Set();
  const slots = new Set();
  const entries = raw.entries.map((entry, index) => {
    const where = `${index + 1}번째 칭찬`;
    if (
      !isObject(entry) ||
      !isText(entry.id) ||
      !isText(entry.content) ||
      !isText(entry.stickerId) ||
      !isDateKey(entry.date) ||
      !['teacher', 'student'].includes(entry.authorRole)
    ) {
      fail(`${where}의 정보가 올바르지 않아요.`);
    }
    if (!ids.has(entry.studentId)) fail(`${where}의 학생이 명단에 없어요.`);
    assertUnique(entryIds, entry.id, `${where}의 ID가 중복돼요.`);
    assertUnique(
      slots,
      `${entry.studentId}|${entry.date}|${entry.authorRole}`,
      `${where}: 같은 날짜에 칭찬이 두 개예요.`,
    );
    return {
      id: entry.id,
      studentId: entry.studentId,
      date: entry.date,
      authorRole: entry.authorRole,
      stickerId: entry.stickerId,
      content: entry.content,
      updatedAt: String(entry.updatedAt ?? ''),
    };
  });

  return {
    teacherConfig: { pin: config.pin, className: config.className.trim() },
    students,
    entries,
  };
}
