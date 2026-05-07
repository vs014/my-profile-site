# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

황용현의 개인 프로필/포트폴리오 웹사이트 프로젝트. 순수 HTML, CSS, JavaScript와 Tailwind CSS CDN을 사용하여 개발된 모던한 단일 페이지 애플리케이션(SPA)입니다.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어(코드 표준 준수)

## 파일 구조

```
my-profile-site/
├── index.html          # 마크업 + Tailwind CDN + 설정
├── style.css           # 커스텀 CSS (애니메이션, 배경, 스크롤바)
├── main.js             # 모든 JavaScript 로직
└── CLAUDE.md          # 이 파일
```

## 개발 환경 및 명령어

### 프로젝트 실행

웹팩, npm, 빌드 도구가 필요 없습니다. 브라우저에서 직접 열면 됩니다:

```bash
# 파일 시스템에서 직접 열기
start index.html  # Windows
open index.html   # macOS
xdg-open index.html  # Linux

# VS Code Live Server 사용 (권장)
# 확장: Live Server 설치 후 우클릭 → Open with Live Server
```

### 코드 검사

현재 린팅 도구 없음. 수동으로 다음 사항을 확인하세요:

- HTML 유효성: W3C HTML Validator (https://validator.w3.org/)
- CSS 유효성: W3C CSS Validator (https://jigsaw.w3.org/css-validator/)
- JavaScript 콘솔 오류 없음 (브라우저 개발자 도구 F12)

## 아키텍처

### 기술 스택

- **마크업**: HTML5 시맨틱 태그
- **스타일**: Tailwind CSS v4 Play CDN + 커스텀 CSS
- **스크립트**: Vanilla JavaScript (ES6+)
- **다크모드**: Tailwind `darkMode: 'class'` + localStorage

### 주요 컴포넌트

#### 1. Navigation (`#navbar`)
- 고정 상단 네비게이션 바
- 스크롤 80px 이상 시 `glassmorphism` 효과 (backdrop-blur)
- 활성 섹션 감지로 링크 하이라이트
- 모바일 햄버거 메뉴 토글
- 다크모드 토글 버튼

#### 2. Hero 섹션 (`#home`)
- 타이핑 애니메이션 (3가지 직함 순환)
- Fade-in-up 스크롤 애니메이션
- CTA 버튼 2개 (프로젝트 보기, 연락하기)
- 배경 그리드 패턴

#### 3. About 섹션 (`#about`)
- 통계 카드 4개 (경력, 프로젝트, 기술, 열정)
- 카운터 애니메이션 (IntersectionObserver)
- 소개 텍스트 블록

#### 4. Skills 섹션 (`#skills`)
- JavaScript 데이터 기반 동적 렌더링
- 3개 카테고리: Frontend, Tools & DevOps, Research
- 프로그레스 바 애니메이션 (width 0% → 100%)

#### 5. Projects 섹션 (`#projects`)
- JavaScript 데이터 기반 카드 그리드 (3컬럼 → 1컬럼)
- 카테고리 필터 (Web, Research, All)
- 6개 샘플 프로젝트 포함

#### 6. Contact 섹션 (`#contact`)
- 이메일/회사/위치 정보
- 폼 유효성 검사 (이름, 이메일, 메시지)
- 토스트 알림 (성공/오류)

### 핵심 JavaScript 함수

| 함수 | 역할 |
|------|------|
| `initDarkMode()` | 다크모드 토글 + localStorage 관리 |
| `initNavbar()` | 네비바 glassmorphism, 섹션 감지, 모바일 메뉴 |
| `typeEffect()` | 타이핑 애니메이션 (재귀 호출) |
| `renderSkills()` | Skills 섹션 동적 렌더링 |
| `renderProjects(filter)` | Projects 섹션 동적 렌더링 + 필터링 |
| `initProjectFilters()` | 프로젝트 필터 버튼 이벤트 |
| `animateCounters()` | About 통계 카운터 애니메이션 |
| `initScrollAnimations()` | IntersectionObserver 기반 스크롤 진입 애니메이션 |
| `initContactForm()` | 폼 유효성 검사 + 토스트 표시 |
| `showToast(message, type)` | 토스트 알림 표시 |

### CSS 커스터마이징 포인트

| 요소 | 파일 | 설정 |
|------|------|------|
| 스크롤바 | `style.css` | `::-webkit-scrollbar-*` |
| 배경 패턴 | `style.css` | `.bg-grid-pattern` (SVG data URI) |
| 타이핑 커서 | `style.css` | `.typing-cursor::after` keyframe |
| 스킬 프로그레스 | `style.css` | `.skill-bar-fill` transition |
| 토스트 알림 | `style.css` | `.toast` slideIn/slideOut keyframes |

## 데이터 관리

### Skills 데이터 (`main.js`)

```javascript
const skillsData = [
  {
    category: '카테고리명',
    icon: '이모지',
    items: [
      { name: '기술명', level: 90 }  // level은 프로그레스 바 %
    ]
  }
]
```

### Projects 데이터 (`main.js`)

```javascript
const projectsData = [
  {
    id: 1,
    title: '프로젝트명',
    description: '설명',
    tags: ['태그1', '태그2'],
    category: 'Web' | 'Research',
    gradient: 'from-blue-500 to-cyan-400',  // Tailwind 그라디언트
    featured: boolean
  }
]
```

새로운 스킬이나 프로젝트 추가 시 데이터 배열만 수정하면 자동으로 렌더링됩니다.

## 주요 애니메이션

| 애니메이션 | 트리거 | 설정 |
|-----------|--------|------|
| fade-in-up | 페이지 로드 | `[data-animate]` 클래스 |
| 타이핑 | 페이지 로드 | `typeEffect()` 함수 (2초 대기 후 반복) |
| 카운터 | 섹션 진입 | `animateCounters()` IntersectionObserver |
| 프로그레스 바 | 섹션 진입 | `initScrollAnimations()` 1초 transition |
| 글래스모피즘 | 스크롤 80px+ | `navbar.classList.add('scrolled')` |

## 다크모드

- **토글**: 우측 상단 버튼 (🌙/☀️)
- **저장소**: `localStorage.theme`
- **초기값**: 시스템 prefers-color-scheme 또는 저장된 값
- **적용**: `<html class="dark">` 클래스 + Tailwind `dark:` prefix

## 반응형 디자인

Tailwind 기본 브레이크포인트 사용:

- **mobile-first**: 기본 스타일은 모바일 (< 640px)
- **sm**: 640px+ (일부 2컬럼)
- **md**: 768px+ (2컬럼 기준, 데스크톱 네비)
- **lg**: 1024px+ (프로젝트 3컬럼)
- **xl**: 1280px+ (최대 너비 `max-w-6xl`)

## 접근성

- 시맨틱 HTML: `<header>`, `<nav>`, `<section>`, `<footer>` 사용
- ARIA 속성: `aria-label`, `aria-current="page"` 등
- 키보드 내비게이션: Tab 키로 모든 인터랙티브 요소 접근 가능
- 포커스 스타일: `focus-visible:ring-2 focus-visible:ring-blue-500`
- 동작 감소: `@media (prefers-reduced-motion: reduce)` 애니메이션 비활성화
- 색상 대비: WCAG AA 기준 준수

## 성능 고려사항

- **CDN 의존성**: Tailwind, Google Fonts, 로컬 호스팅 없음 → 네트워크 필수
- **번들 크기**: 전체 < 50KB (HTML + CSS + JS)
- **렌더링**: 동적 DOM 조작 최소화 (초기 로드 시만 렌더링)
- **IntersectionObserver**: 불필요한 애니메이션 반복 방지

## 자주 수정되는 영역

### 프로필 정보 수정
- **이름/직급**: `index.html` Hero 섹션
- **소개**: `index.html` About 섹션
- **연락처**: `index.html` Contact 섹션 + `main.js` (이메일 링크)

### 스킬/프로젝트 추가/수정
- **스킬**: `main.js` `skillsData` 배열
- **프로젝트**: `main.js` `projectsData` 배열

### 디자인 변경
- **색상**: Tailwind CDN 설정 (`index.html` script 태그) 또는 `style.css`
- **폰트**: `index.html` Google Fonts 링크 또는 Tailwind theme
- **애니메이션 속도**: `style.css` keyframes duration 또는 `index.html` Tailwind config

## 브라우저 호환성

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- IE 미지원 (ES6+ 문법 사용)

## 향후 확장 가능성

- **백엔드 통합**: Contact 폼을 실제 이메일 서비스 연결 (Formspree, EmailJS 등)
- **블로그 섹션**: 마크다운 파일 로드 및 동적 렌더링
- **다국어**: `lang` 속성 + 데이터 배열 기반 언어 전환
- **정적 사이트 생성기**: Jekyll/Hugo로 빌드 및 배포 자동화
