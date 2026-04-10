# Developer Web Resume - Roadmap

> 기술 스택: HTML, CSS, JavaScript, Tailwind CSS

---

## Phase 1: 프로젝트 초기 설정

- [ ] Git 저장소 초기화 및 `.gitignore` 설정
- [ ] 프로젝트 디렉토리 구조 생성
  ```
  /
  ├── index.html
  ├── css/
  │   └── style.css
  ├── js/
  │   └── main.js
  ├── assets/
  │   └── images/
  └── README.md
  ```
- [ ] Tailwind CSS CDN 또는 CLI 설치 및 설정
- [ ] 기본 `index.html` 보일러플레이트 작성

---

## Phase 2: 레이아웃 & 스타일 기반 구축

- [ ] 전체 페이지 색상 팔레트 및 폰트 결정
- [ ] 반응형 기준 설정 (모바일 우선)
- [ ] 공통 레이아웃 컨테이너 및 섹션 구조 마크업
- [ ] Tailwind 유틸리티 클래스 기반 글로벌 스타일 적용

---

## Phase 3: 섹션별 구현

### 3-1. Header & Navigation
- [ ] 고정 상단 네비게이션 바
- [ ] 각 섹션으로 이동하는 앵커 링크
- [ ] 모바일 햄버거 메뉴 (JavaScript 토글)

### 3-2. Hero Section
- [ ] 이름, 직함(e.g. "Frontend Developer")
- [ ] 한 줄 자기소개
- [ ] CTA 버튼 ("이력서 다운로드", "연락하기")

### 3-3. About Me
- [ ] 프로필 이미지
- [ ] 간단한 자기소개 텍스트 (3~4문장)

### 3-4. Skills
- [ ] 기술 스택 아이콘 또는 태그 목록
- [ ] 카테고리별 분류 (Frontend, Tools 등)

### 3-5. Experience
- [ ] 경력 타임라인 (회사명, 기간, 역할, 주요 업무)

### 3-6. Projects
- [ ] 프로젝트 카드 (제목, 설명, 사용 기술, GitHub/Demo 링크)

### 3-7. Contact
- [ ] 이메일, GitHub, LinkedIn 등 소셜 링크
- [ ] 간단한 문의 폼 (이름, 이메일, 메시지)

### 3-8. Footer
- [ ] 저작권 표시
- [ ] 맨 위로 이동 버튼

---

## Phase 4: 인터랙션 & 마무리

- [ ] 스크롤 시 섹션 진입 애니메이션 (Intersection Observer API)
- [ ] 부드러운 스크롤 (`scroll-behavior: smooth`)
- [ ] 다크 모드 / 라이트 모드 토글
- [ ] Favicon 및 OG 메타 태그 설정

---

## Phase 5: 배포

- [ ] GitHub Pages 또는 Netlify로 배포
- [ ] 커스텀 도메인 연결 (선택)
- [ ] Lighthouse 성능 및 접근성 점검
- [ ] README.md 작성

---

## 이력서 콘텐츠 (샘플)

```
이름: 홍길동
직함: Frontend Developer
소개: 사용자 경험을 중시하는 프론트엔드 개발자입니다.
      깔끔한 UI와 효율적인 코드를 추구합니다.

기술 스택:
  - Frontend: HTML, CSS, JavaScript, React, Tailwind CSS
  - Tools: Git, GitHub, VS Code, Figma

경력:
  - ABC 주식회사 | 프론트엔드 개발자 | 2023.03 ~ 현재
    · 자사 서비스 웹 프론트엔드 개발 및 유지보수
    · 반응형 UI 컴포넌트 설계

프로젝트:
  - 포트폴리오 웹사이트 | HTML, CSS, JS, Tailwind
    · 개인 이력서 및 프로젝트 소개 웹사이트 제작
  - 할 일 관리 앱 | JavaScript, LocalStorage
    · CRUD 기능을 갖춘 투두리스트 웹 앱

연락처:
  - Email: gildong@example.com
  - GitHub: github.com/gildong
  - LinkedIn: linkedin.com/in/gildong
```
