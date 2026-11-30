import { useEffect, useReducer, useState } from 'react';
import { isTeacherLoggedIn, endTeacherSession, startTeacherSession } from './auth/session.js';
import PinSetupModal from './components/PinSetupModal.jsx';
import TeacherLoginModal from './components/TeacherLoginModal.jsx';
import { isTeacherPinWeak, loadData, subscribe } from './data/store.js';
import { navigate, paths, useRoute } from './lib/router.js';
import DataError from './pages/DataError.jsx';
import Landing from './pages/Landing.jsx';
import StudentDiary from './pages/StudentDiary.jsx';
import TeacherDiary from './pages/TeacherDiary.jsx';
import TeacherHome from './pages/TeacherHome.jsx';
import TeacherReport from './pages/TeacherReport.jsx';
import TeacherSettings from './pages/TeacherSettings.jsx';

/** 최초 실행 시 샘플 데이터를 만들고, 저장소를 읽을 수 있는지 확인한다. */
function checkStorage() {
  try {
    loadData();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export default function App() {
  const [storageReady] = useState(checkStorage);
  const [loggedIn, setLoggedIn] = useState(
    // 비밀번호가 쉬운 상태(처음 값 등)면 이전에 로그인했어도 다시 확인한다.
    () => storageReady && isTeacherLoggedIn() && !isTeacherPinWeak(),
  );
  const [loginRequested, setLoginRequested] = useState(false);
  // 비밀번호를 새로 만드는 중이면, 방금 로그인에 쓴 비밀번호가 들어 있다.
  const [pinSetup, setPinSetup] = useState(null);
  // 비밀번호가 맞아 표지를 넘기는 중
  const [opening, setOpening] = useState(false);
  const route = useRoute();
  const [, refresh] = useReducer((version) => version + 1, 0);

  // 저장·삭제(다른 탭 포함)가 일어나면 화면이 저장소를 다시 읽는다.
  useEffect(() => subscribe(refresh), []);

  if (!storageReady) return <DataError />;

  if (route.name === 'student') {
    return <StudentDiary key={route.accessToken} accessToken={route.accessToken} />;
  }

  const isTeacherRoute = route.name.startsWith('teacher');

  // 표지의 [선생님 모드]는 로그인한 적이 있어도 항상 비밀번호부터 확인한다.
  const openTeacherMode = () => {
    endTeacherSession();
    setLoggedIn(false);
    setLoginRequested(true);
  };

  // 비밀번호 확인이 끝나면 표지를 먼저 넘긴다. 속지는 다 넘긴 뒤(`showInnerPages`)에 보여준다.
  const finishLogin = () => {
    startTeacherSession();
    setLoginRequested(false);
    setPinSetup(null);
    setOpening(true);
  };

  const showInnerPages = () => {
    setOpening(false);
    setLoggedIn(true);
    if (!isTeacherRoute) navigate(paths.teacherHome);
  };

  const handleLoginSuccess = (pin) => {
    if (isTeacherPinWeak()) setPinSetup(pin);
    else finishLogin();
  };

  const handleLoginCancel = () => {
    setLoginRequested(false);
    setPinSetup(null);
    if (isTeacherRoute) navigate(paths.landing, { replace: true });
  };

  const handleLogout = () => {
    endTeacherSession();
    setLoggedIn(false);
    navigate(paths.landing, { replace: true });
  };

  if (isTeacherRoute && loggedIn) {
    if (route.name === 'teacherDiary') {
      return <TeacherDiary studentId={route.studentId} onLogout={handleLogout} />;
    }
    if (route.name === 'teacherReport') return <TeacherReport onLogout={handleLogout} />;
    if (route.name === 'teacherSettings') return <TeacherSettings onLogout={handleLogout} />;
    return <TeacherHome onLogout={handleLogout} />;
  }

  // 로그인하지 않고 교사 주소로 들어오면 랜딩 위에 인증 창을 띄운다.
  const showModal =
    !opening &&
    (isTeacherRoute || (route.name === 'landing' && loginRequested) || pinSetup !== null);

  return (
    <>
      <Landing onTeacherMode={openTeacherMode} opening={opening} onOpened={showInnerPages} />
      {showModal &&
        (pinSetup !== null ? (
          <PinSetupModal
            currentPin={pinSetup}
            onDone={finishLogin}
            onCancel={handleLoginCancel}
          />
        ) : (
          <TeacherLoginModal onSuccess={handleLoginSuccess} onCancel={handleLoginCancel} />
        ))}
    </>
  );
}
