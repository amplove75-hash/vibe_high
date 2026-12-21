# 다크패턴 박물관 사용 안내

| 파일 | 내용 |
|---|---|
| `teacher.html` | 선생님 화면 |
| `index.html` | 학생 화면 |
| `lessons.js` | 8차시 활동 이름, 토론 질문, 활동지 질문 (메모장으로 고칠 수 있어요) |
| `game1.js` | 1차시 게임 문구와 함정 |
| `lesson2.js` | 2차시 짝 맞추기 카드와 해설, 사례 제보 벽 |
| `lesson3.js` | 3차시 브랜드 카드, 부탁 문장, 화면 점검 항목 |
| `lesson4to8.js` | 4~8차시 부탁 문장, 역할, 증거 카드, 점검표, 스티커 |
| `database.rules.json` | Firebase에 붙여 넣을 보안 규칙 |

## 처음 한 번 할 일
1. Firebase 콘솔 > Realtime Database > 규칙에 `database.rules.json` 내용을 모두 붙여 넣고 게시해요.
2. Authentication > 로그인 방법에서 **익명**과 **Google**을 켜요.
3. 이 폴더의 파일을 GitHub 저장소에 올리고 Settings > Pages에서 켜요. `fonts`와 `lib` 폴더도 함께 올려요.
4. Authentication > 설정 > 승인된 도메인에 `내아이디.github.io`를 추가해요.

## 수업할 때
1. `주소/teacher.html`에서 로그인하고 방을 만들어요. 다음 차시에도 같은 방을 열어요.
2. 학생은 QR이나 주소로 들어와 방 번호와 닉네임을 넣어요. 다음 시간에도 같은 닉네임을 써요.
3. 설정에서 학생들이 쓸 AI 주소를 넣으면 학생 화면에 [AI 열기]가 생겨요.
4. Alt + 왼쪽/오른쪽 화살표로 활동을 넘길 수 있어요.
5. 수업이 모두 끝나면 활동지를 PDF로 저장하고, 설정에서 방을 지워요.

글꼴: Paperlogy (SIL Open Font License) / QR: qrcode-generator (MIT)
