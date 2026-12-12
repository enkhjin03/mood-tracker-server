```markdown
# Mood Tracker (감정 기록 웹 서비스)

## 1. 프로젝트 소개
Mood Tracker는 사용자가 매일 자신의 감정과 일상을 기록하고,
통계를 통해 감정의 변화를 확인할 수 있는 웹 서비스입니다.

## 2. 서비스 URL
https://mood-tracker-server-xppu.onrender.com

## 3. 개발 환경
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Authentication: express-session, bcryptjs
- Data Storage: JSON
- Chart: Chart.js
- Version Control: Git, GitHub
- Cloud Deployment: Render
- IDE: Visual Studio Code

## 4. 주요 기능
- 로그인 및 로그아웃
- 사용자별 감정 데이터 관리
- 5단계 감정 선택
- 날짜별 감정 및 일상 기록
- 감정 기록 수정 및 삭제
- 감정에 영향을 준 활동 태그 선택
- 월별 감정 통계 및 그래프
- 요일별 평균 감정 분석
- 활동 태그별 감정 분석
- 연간 감정 히트맵
- 기록 검색 및 필터링
- JSON 데이터 가져오기 및 내보내기
- 한국어, 영어, 몽골어 지원
- 자동 다크 모드 및 반응형 디자인

## 5. 테스트 계정

| 구분 | 아이디 | 비밀번호 |
| --- | --- | --- |
| 일반 사용자 | test | test1234 |
| 관리자 | admin | admin1234 |

위 계정은 프로젝트 시연을 위한 테스트 계정입니다.

## 6. 프로젝트 구조

	mood-tracker-server/
	├── data/
	│   ├── admin.json
	│   └── test.json
	├── public/
	│   ├── index.html
	│   └── login.html
	├── server.js
	├── package.json
	├── package-lock.json
	├── .gitignore
	└── README.md

## 7. 데이터 처리 및 저장
Node.js와 Express를 이용하여 서버를 구현하였습니다.
사용자별 감정 기록은 JSON 파일에 저장되며,
로그인한 계정에 따라 해당 데이터를 불러옵니다.

초기 서버 배포 시 기본 감정 데이터를 제공하여
사용자가 서비스의 주요 기능을 바로 확인할 수 있도록 하였습니다.

비밀번호는 bcryptjs를 이용하여 해시 처리하고,
express-session을 이용하여 로그인 상태를 관리합니다.

## 8. 실행 방법

	npm install
	npm start

로컬 접속 주소:

	http://localhost:3000

## 9. 구현 과정
1. 프로젝트 주제 선정 및 기능 설계
2. HTML, CSS, JavaScript 기반 화면 구현
3. 감정 기록 및 통계 기능 구현
4. 빈티지 스타일의 UI 디자인 적용
5. 다국어 지원 기능 구현
6. Node.js 및 Express 서버 구축
7. 로그인 및 사용자별 데이터 저장 기능 구현
8. 기능 테스트 및 오류 수정
9. GitHub 소스 코드 관리
10. Render 클라우드 서버 배포

## 10. AI 활용 내용

### AI를 활용한 부분
- 기능 설계 및 코드 작성 지원
- JavaScript 기능 구현 지원
- Node.js 및 Express 서버 코드 작성 지원
- 로그인 및 데이터 저장 기능 구현 지원
- 오류 원인 분석 및 해결 방법 안내
- GitHub 및 Render 배포 방법 안내

### 본인이 수행한 부분
- 프로젝트 주제 및 주요 기능 선정
- UI 디자인 선택 및 수정
- 개발 환경 설치 및 설정
- 코드 적용 및 실행
- 기능별 동작 확인
- 오류 확인 및 수정 과정 수행
- GitHub 저장소 생성 및 코드 업로드
- Render 클라우드 배포 및 실행 확인

## 11. 제한 사항 및 향후 개선 방향
현재 JSON 파일을 이용하여 데이터를 관리합니다.
Render 무료 서버의 특성상 서버 재시작 또는 재배포 시
변경된 데이터가 초기화될 수 있습니다.

또한 메모리 기반 세션과 공용 테스트 계정은
시연용으로 사용하며 실제 서비스 운영에는 적합하지 않습니다.

향후 데이터베이스 연동, 회원가입, 세션 저장소 개선,
보안 강화 및 개인별 감정 분석 기능을 추가할 수 있습니다.
```
