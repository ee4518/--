# 우리 반 비밀 칭찬 다이어리

담임교사와 학생이 1:1로 칭찬을 주고받는 웹 다이어리입니다. 요구사항은 [PRD.md](PRD.md)에 있습니다.

## 실행

```powershell
npm.cmd install
```

```powershell
npm.cmd run dev
```

실행 후 http://localhost:5173 을 엽니다.

## 확인용 주소 (샘플 데이터)

| 화면 | 주소 |
| --- | --- |
| 랜딩 / 선생님 모드 (비밀번호 `1234`) | http://localhost:5173/ |
| 1번 김민준 | http://localhost:5173/?student=mj-94a8b2 |
| 2번 이서연 | http://localhost:5173/?student=sy-3c71d9 |
| 3번 박도윤 | http://localhost:5173/?student=dy-b52e07 |
| 잘못된 링크 | http://localhost:5173/?student=wrong |

샘플 데이터를 다시 만들려면 브라우저 개발자 도구에서 `localStorage`의 `praise_diary_v1` 항목을 지우고 새로고침합니다.

## 한계 (Phase 1 프로토타입)

* 데이터는 **각 브라우저의 `localStorage`에만** 저장됩니다. 교사 PC에서 만든 기록과 학생 링크는 다른 기기에 전달되지 않습니다.
* 교사 비밀번호와 학생 링크 차단은 화면 수준의 보호입니다. 같은 브라우저에서 개발자 도구를 쓰면 데이터를 볼 수 있으므로 실제 학생 정보를 넣기 전에 서버 기반 인증이 필요합니다.
