import { useState } from 'react';
import { CalendarRange, ClipboardCopy, LogOut, Settings, UserPlus } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Modal from '../components/Modal.jsx';
import RosterModal from '../components/RosterModal.jsx';
import StudentCard from '../components/StudentCard.jsx';
import StudentEditModal from '../components/StudentEditModal.jsx';
import Toast, { useToast } from '../components/Toast.jsx';
import { countEntries, deleteStudent, listEntriesByDate, listStudents } from '../data/store.js';
import { APP_TITLE, CLASS_SIZE } from '../lib/appInfo.js';
import { copyText } from '../lib/clipboard.js';
import { formatKoreanDate } from '../lib/date.js';
import { formatAllLinks, studentUrl } from '../lib/links.js';
import { navigate, paths } from '../lib/router.js';
import { useBookScale } from '../lib/useBookScale.js';
import { useToday } from '../lib/useToday.js';

const FILTER_KEY = 'praise_diary_teacher_filter';

const FILTERS = [
  { id: 'all', label: '전체 학생' },
  { id: 'pending', label: '오늘 칭찬 미작성 학생' },
];

const SUMMARY_COLORS = ['bg-[#fff8db]', 'bg-[#ffe8ec]', 'bg-[#e6f7f5]'];

// 왼쪽 페이지는 현황이 자리를 차지해 3줄(9명), 나머지는 오른쪽 페이지에 놓는다.
const LEFT_PAGE_SLOTS = 9;

/** 1번부터 학급 인원까지의 칸을 만들고, 그보다 큰 번호의 학생도 빠뜨리지 않는다. */
function classSlots(students) {
  const byNumber = new Map(students.map((student) => [student.number, student]));
  const numbers = new Set([
    ...Array.from({ length: CLASS_SIZE }, (_, index) => index + 1),
    ...byNumber.keys(),
  ]);
  return [...numbers]
    .sort((a, b) => a - b)
    .map((number) => ({ number, student: byNumber.get(number) }));
}

export default function TeacherHome({ onLogout }) {
  const today = useToday();
  const students = listStudents();
  const todayEntries = listEntriesByDate(today);
  const writtenBy = (role) =>
    new Set(
      todayEntries.filter((entry) => entry.authorRole === role).map((entry) => entry.studentId),
    );
  const teacherDone = writtenBy('teacher');
  const studentDone = writtenBy('student');
  const pending = students.filter((student) => !teacherDone.has(student.id));

  // 다이어리를 보고 돌아와도 고른 필터를 유지한다.
  const [filter, setFilter] = useState(() => sessionStorage.getItem(FILTER_KEY) ?? 'all');
  const [modal, setModal] = useState(null);
  const [toast, showToast] = useToast();
  const bookScale = useBookScale();
  const closeModal = () => setModal(null);

  const chooseFilter = (next) => {
    sessionStorage.setItem(FILTER_KEY, next);
    setFilter(next);
  };

  const copy = async (text, message) => {
    if (await copyText(text)) showToast(message);
    else setModal({ type: 'copy', text });
  };

  const summary = [
    ['전체 학생 수', students.length],
    ['선생님 칭찬 완료 수', students.filter((student) => teacherDone.has(student.id)).length],
    ['학생 셀프 칭찬 완료 수', students.filter((student) => studentDone.has(student.id)).length],
  ];

  const slots =
    filter === 'pending'
      ? pending.map((student) => ({ number: student.number, student }))
      : classSlots(students);

  const cardList = (items) => (
    <ul className="grid auto-rows-[minmax(9rem,auto)] grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map(({ number, student }) =>
        student ? (
          <StudentCard
            key={student.id}
            student={student}
            teacherDone={teacherDone.has(student.id)}
            studentDone={studentDone.has(student.id)}
            onCopyLink={() =>
              copy(studentUrl(student.accessToken), `${student.name} 학생의 링크를 복사했어요.`)
            }
            onEdit={() => setModal({ type: 'edit', student })}
            onDelete={() => setModal({ type: 'delete', student })}
          />
        ) : (
          <li key={`empty-${number}`} className="flex">
            <button
              type="button"
              onClick={() => setModal({ type: 'roster' })}
              aria-label={`${number}번 학생 등록하기`}
              className="flex flex-1 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#e6d5bc] text-xs text-stone-600 hover:bg-white"
            >
              <span className="sticker size-8 border-2 bg-[#fff1b8] font-display text-sm">
                {number}
              </span>
              이름 등록하기
            </button>
          </li>
        ),
      )}
    </ul>
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-3 md:p-4">
      <div
        className="open-book w-full max-w-xl md:w-auto md:max-w-none"
        style={bookScale ? { zoom: bookScale } : undefined}
      >
        <div className="inner-sheet sheet-paper page-left">
          <div className="page-content">
            <h1 className="text-3xl">{APP_TITLE}</h1>

            <section aria-label="오늘 현황" className="card space-y-2 p-3">
              <p className="text-sm">
                오늘 <time dateTime={today}>{today}</time>
                <span className="text-stone-600"> · {formatKoreanDate(today)}</span>
              </p>
              <dl className="grid grid-cols-3 gap-2">
                {summary.map(([label, value], index) => (
                  <div
                    key={label}
                    className={`flex flex-col items-center justify-between rounded-2xl p-2 text-center ${SUMMARY_COLORS[index]}`}
                  >
                    <dt className="text-xs font-medium">{label}</dt>
                    <dd className="font-display text-2xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div role="group" aria-label="학생 필터" className="flex flex-wrap gap-2">
              {FILTERS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => chooseFilter(id)}
                  className={`btn ${filter === id ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {label}
                  <span className="rounded-full bg-white/80 px-2 text-xs">
                    {id === 'all' ? students.length : pending.length}
                  </span>
                </button>
              ))}
            </div>

            {slots.length === 0 ? (
              <p className="card py-10 text-center text-stone-600">
                {students.length === 0
                  ? '등록된 학생이 없어요. [명단 일괄 등록]으로 시작해 주세요.'
                  : '🎉 오늘은 모든 학생에게 칭찬을 적었어요!'}
              </p>
            ) : (
              cardList(slots.slice(0, LEFT_PAGE_SLOTS))
            )}
          </div>
        </div>

        <div className="inner-sheet sheet-paper page-right">
          <div className="page-content">
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate(paths.teacherReport)}
                className="btn btn-secondary"
              >
                <CalendarRange className="size-4" aria-hidden="true" />
                기간별 모아 보기
              </button>
              <button
                type="button"
                onClick={() => navigate(paths.teacherSettings)}
                className="btn btn-secondary"
              >
                <Settings className="size-4" aria-hidden="true" />
                설정
              </button>
              <button type="button" onClick={onLogout} className="btn btn-secondary">
                <LogOut className="size-4" aria-hidden="true" />
                로그아웃
              </button>
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setModal({ type: 'roster' })}
                className="btn btn-secondary"
              >
                <UserPlus className="size-4" aria-hidden="true" />
                명단 일괄 등록
              </button>
              <button
                type="button"
                disabled={students.length === 0}
                onClick={() =>
                  copy(formatAllLinks(students), `${students.length}명의 링크를 복사했어요.`)
                }
                className="btn btn-secondary"
              >
                <ClipboardCopy className="size-4" aria-hidden="true" />
                전체 링크 일괄 복사
              </button>
            </div>

            {cardList(slots.slice(LEFT_PAGE_SLOTS))}

            <p className="mt-auto text-xs text-stone-600">
              지금은 시험판이라 학생 링크는 이 기기의 같은 브라우저에서만 열려요.
            </p>
          </div>
        </div>
      </div>

      {modal?.type === 'roster' && (
        <RosterModal
          onClose={closeModal}
          onDone={(count) => {
            closeModal();
            showToast(`학생 ${count}명을 등록했어요.`);
          }}
        />
      )}
      {modal?.type === 'edit' && (
        <StudentEditModal
          student={modal.student}
          onClose={closeModal}
          onDone={() => {
            closeModal();
            showToast('학생 정보를 수정했어요.');
          }}
        />
      )}
      {modal?.type === 'delete' && (
        <ConfirmModal
          title="학생 삭제"
          confirmLabel="삭제하기"
          onClose={closeModal}
          onConfirm={() => {
            deleteStudent(modal.student.id);
            closeModal();
            showToast(`${modal.student.name} 학생을 삭제했어요.`);
          }}
        >
          <p>
            <strong>
              {modal.student.number}번 {modal.student.name}
            </strong>{' '}
            학생을 삭제할까요?
          </p>
          <p>
            칭찬 기록 {countEntries(modal.student.id)}건도 함께 지워지고, 고유 링크는 더 이상
            열리지 않아요. 되돌릴 수 없으니 필요하면 [설정]에서 먼저 백업해 주세요.
          </p>
        </ConfirmModal>
      )}
      {modal?.type === 'copy' && (
        <Modal title="직접 복사해 주세요" onClose={closeModal} wide>
          <p className="mb-2 text-sm">
            자동 복사가 막혀 있어요. 아래 내용을 선택해서 복사해 주세요.
          </p>
          <textarea
            readOnly
            data-autofocus
            aria-label="복사할 링크"
            value={modal.text}
            rows={8}
            onFocus={(event) => event.target.select()}
            className="field text-xs"
          />
        </Modal>
      )}

      <Toast message={toast} />
    </main>
  );
}
