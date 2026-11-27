import { useRef, useState } from 'react';
import { Database, Download, KeyRound, RotateCcw, School, Upload } from 'lucide-react';
import BackButton from '../components/BackButton.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import TeacherHeader from '../components/TeacherHeader.jsx';
import Toast, { useToast } from '../components/Toast.jsx';
import {
  changeTeacherPin,
  exportBackup,
  getClassName,
  MAX_CLASS_NAME_LENGTH,
  MIN_PIN_LENGTH,
  resetToSampleData,
  restoreBackup,
  updateClassName,
} from '../data/store.js';
import { parseBackup } from '../lib/backup.js';
import { toDateKey } from '../lib/date.js';

const MAX_BACKUP_BYTES = 5 * 1024 * 1024;

function Section({ title, Icon, children }) {
  return (
    <section className="card space-y-3">
      <h2 className="flex items-center gap-2 text-lg">
        <Icon className="size-5 text-[#d98a3d]" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function ErrorText({ children }) {
  return children ? (
    <p role="alert" className="text-sm text-red-700">
      {children}
    </p>
  ) : null;
}

function ClassNameForm({ onSaved }) {
  const [value, setValue] = useState(getClassName);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    try {
      updateClassName(value);
      setValue(getClassName());
      onSaved('학급명을 바꿨어요.');
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label htmlFor="class-name" className="block text-sm font-medium">
        학급명
      </label>
      <div className="flex gap-2">
        <input
          id="class-name"
          value={value}
          maxLength={MAX_CLASS_NAME_LENGTH}
          onChange={(event) => {
            setValue(event.target.value);
            setError('');
          }}
          className="field"
        />
        <button type="submit" disabled={!value.trim()} className="btn btn-primary shrink-0">
          저장
        </button>
      </div>
      <ErrorText>{error}</ErrorText>
    </form>
  );
}

const PIN_FIELDS = [
  ['current', '현재 비밀번호'],
  ['next', `새 비밀번호 (${MIN_PIN_LENGTH}자 이상)`],
  ['confirm', '새 비밀번호 확인'],
];

const EMPTY_PINS = { current: '', next: '', confirm: '' };

function PinForm({ onSaved }) {
  const [pins, setPins] = useState(EMPTY_PINS);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (pins.next !== pins.confirm) {
      setError('새 비밀번호 두 칸이 서로 달라요.');
      return;
    }
    try {
      changeTeacherPin(pins.current, pins.next);
      setPins(EMPTY_PINS);
      onSaved('비밀번호를 바꿨어요.');
    } catch (cause) {
      setError(cause.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      {PIN_FIELDS.map(([key, label]) => (
        <div key={key}>
          <label htmlFor={`pin-${key}`} className="mb-1 block text-sm font-medium">
            {label}
          </label>
          <input
            id={`pin-${key}`}
            type="password"
            autoComplete="off"
            value={pins[key]}
            onChange={(event) => {
              setPins({ ...pins, [key]: event.target.value });
              setError('');
            }}
            className="field"
          />
        </div>
      ))}
      <ErrorText>{error}</ErrorText>
      <button
        type="submit"
        disabled={!pins.current || !pins.next || !pins.confirm}
        className="btn btn-primary"
      >
        비밀번호 변경
      </button>
    </form>
  );
}

export default function TeacherSettings({ onLogout }) {
  const fileRef = useRef(null);
  const [toast, showToast] = useToast();
  const [error, setError] = useState('');
  const [pendingRestore, setPendingRestore] = useState(null);
  const [confirmingReset, setConfirmingReset] = useState(false);
  // 복원·초기화 뒤에는 입력 칸을 새 값으로 다시 만든다.
  const [formVersion, setFormVersion] = useState(0);

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportBackup()], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `praise-diary-backup-${toDateKey()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('백업 파일을 내려받았어요.');
  };

  const chooseFile = async (event) => {
    const file = event.target.files[0];
    event.target.value = ''; // 같은 파일을 다시 고를 수 있게 비운다.
    if (!file) return;
    setError('');
    try {
      if (file.size > MAX_BACKUP_BYTES) throw new Error('백업 파일이 너무 커요 (최대 5MB).');
      const text = await file.text();
      // 덮어쓰기 전에 검사해서, 확인 창에 내용을 요약해 보여준다.
      setPendingRestore({ fileName: file.name, text, data: parseBackup(text) });
    } catch (cause) {
      setError(cause.message);
    }
  };

  const finishReplace = (message) => {
    setPendingRestore(null);
    setConfirmingReset(false);
    setFormVersion((version) => version + 1);
    showToast(message);
  };

  return (
    <main className="mx-auto max-w-2xl space-y-5 p-4 pb-24 sm:p-8 sm:pb-24">
      <BackButton />
      <TeacherHeader title="교사 설정" onLogout={onLogout} />

      <Section title="학급 정보" Icon={School}>
        <ClassNameForm key={formVersion} onSaved={showToast} />
      </Section>

      <Section title="비밀번호 변경" Icon={KeyRound}>
        <PinForm key={formVersion} onSaved={showToast} />
      </Section>

      <Section title="백업과 복원" Icon={Database}>
        <p className="text-sm leading-relaxed text-stone-600">
          백업 파일에는 학생 이름, 고유 링크, 칭찬 내용, 교사 비밀번호가 모두 담겨 있어요.
          선생님만 볼 수 있는 곳에 보관해 주세요.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={download} className="btn btn-primary">
            <Download className="size-4" aria-hidden="true" />
            백업 파일 다운로드 (.json)
          </button>
          <button type="button" onClick={() => fileRef.current.click()} className="btn btn-secondary">
            <Upload className="size-4" aria-hidden="true" />
            백업 파일 업로드 (복원)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            onChange={chooseFile}
            aria-label="복원할 백업 파일"
            className="hidden"
          />
        </div>
        <ErrorText>{error}</ErrorText>
      </Section>

      <Section title="샘플 데이터 초기화" Icon={RotateCcw}>
        <p className="text-sm leading-relaxed text-stone-600">
          모든 학생과 칭찬 기록을 지우고 처음의 가상 학생 3명 상태로 되돌려요.
        </p>
        <button type="button" onClick={() => setConfirmingReset(true)} className="btn btn-danger">
          <RotateCcw className="size-4" aria-hidden="true" />
          샘플 데이터 초기화
        </button>
      </Section>

      {pendingRestore && (
        <ConfirmModal
          title="백업 복원"
          confirmLabel="복원하기"
          onClose={() => setPendingRestore(null)}
          onConfirm={() => {
            restoreBackup(pendingRestore.text);
            finishReplace('백업을 복원했어요.');
          }}
        >
          <p className="break-all">
            <strong>{pendingRestore.fileName}</strong>
          </p>
          <p>
            {pendingRestore.data.teacherConfig.className} · 학생{' '}
            {pendingRestore.data.students.length}명 · 칭찬 {pendingRestore.data.entries.length}건
          </p>
          <p>
            지금 저장된 데이터는 모두 이 내용으로 바뀌고, 교사 비밀번호도 백업 당시의 것으로
            바뀌어요.
          </p>
        </ConfirmModal>
      )}

      {confirmingReset && (
        <ConfirmModal
          title="샘플 데이터 초기화"
          confirmLabel="초기화하기"
          onClose={() => setConfirmingReset(false)}
          onConfirm={() => {
            resetToSampleData();
            finishReplace('샘플 데이터로 초기화했어요.');
          }}
        >
          <p>지금의 학생 명단과 칭찬 기록이 모두 지워지고 되돌릴 수 없어요.</p>
          <p>
            학급명은 <strong>5학년 1반</strong>, 비밀번호는 <strong>1234</strong>로 돌아가요.
            필요하면 먼저 백업해 주세요.
          </p>
        </ConfirmModal>
      )}

      <Toast message={toast} />
    </main>
  );
}
