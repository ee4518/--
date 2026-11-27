import { addDays, toDateKey } from '../lib/date.js';

const SAMPLE_STUDENTS = [
  { id: 'stu_17000001', number: 1, name: '김민준', accessToken: 'mj-94a8b2' },
  { id: 'stu_17000002', number: 2, name: '이서연', accessToken: 'sy-3c71d9' },
  { id: 'stu_17000003', number: 3, name: '박도윤', accessToken: 'dy-b52e07' },
];

// [studentId, 며칠 전(0=오늘), 작성자, 스티커, 본문]
// 오늘 기록 중 일부는 비워 두어 "작성 완료/미작성" 상태를 모두 확인할 수 있게 한다.
const SAMPLE_ENTRIES = [
  ['stu_17000001', 1, 'teacher', 'kindness', '오늘 모둠 활동에서 친구 의견을 끝까지 잘 들어주는 모습이 정말 멋졌어!'],
  ['stu_17000001', 1, 'student', 'effort', '수학 익힘책 어려운 문제를 포기하지 않고 끝까지 풀어서 뿌듯하다.'],
  ['stu_17000001', 0, 'teacher', 'kindness','급식 시간에 뒤에 선 친구를 챙겨 주는 마음이 참 따뜻했어.'],
  ['stu_17000001', 0, 'student', 'courage', '발표할 때 떨렸지만 손을 들고 내 생각을 말했다.'],
  ['stu_17000002', 1, 'teacher', 'creativity', '미술 시간에 낸 아이디어가 새로워서 선생님도 감탄했어.'],
  ['stu_17000002', 1, 'student', 'cooperation', '청소할 때 친구들과 역할을 나눠서 빨리 끝냈다.'],
  ['stu_17000002', 0, 'teacher', 'honesty', '실수한 일을 먼저 솔직하게 말해 줘서 고마웠어.'],
  ['stu_17000003', 1, 'teacher', 'effort', '체육 시간에 줄넘기를 끝까지 연습하는 모습이 대단했어!'],
  ['stu_17000003', 1, 'student', 'growth', '어제보다 줄넘기를 열 번 더 넘었다.'],
  ['stu_17000003', 0, 'student', 'kindness', '짝꿍이 연필을 안 가져와서 내 것을 빌려주었다.'],
];

export function createSeedData(now = new Date()) {
  const createdAt = addDays(now, -3).toISOString();

  return {
    teacherConfig: { pin: '1234', className: '5학년 1반' },
    students: SAMPLE_STUDENTS.map((student) => ({ ...student, createdAt })),
    entries: SAMPLE_ENTRIES.map(
      ([studentId, daysAgo, authorRole, stickerId, content], index) => {
        const writtenAt = addDays(now, -daysAgo);
        return {
          id: `ent_${17000001 + index}`,
          studentId,
          date: toDateKey(writtenAt),
          authorRole,
          stickerId,
          content,
          updatedAt: writtenAt.toISOString(),
        };
      },
    ),
  };
}
