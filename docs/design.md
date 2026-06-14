# UI/UX Design Guide

# HobbyFind

---

# 1. Design System Overview

## 디자인 방향

HobbyFind는 Airbnb 스타일을 참고하여 **따뜻하고 직관적인 탐색형 웹서비스**로 설계한다.

Airbnb의 핵심 디자인 특징은 다음과 같다.

| 항목   | 디자인 방향                |
| ---- | --------------------- |
| 분위기  | 따뜻함, 친근함, 깔끔함         |
| 레이아웃 | 넓은 여백과 카드형 콘텐츠        |
| 컬러   | 화이트 배경 + 강한 포인트 컬러    |
| 인터랙션 | 부드러운 Hover, 명확한 선택 상태 |
| UX   | 탐색 중심, 직관적인 카테고리 이동   |

---

## 브랜드 아이덴티티

### 서비스 인상

```text
새로운 취미를 쉽고 편안하게 발견하는 서비스
```

### 키워드

```text
심플함
친근함
탐색
선택
가벼움
라이프스타일
```

---

## UI 키 비주얼 가이드

| 요소     | 가이드                        |
| ------ | -------------------------- |
| 카드     | 둥근 모서리, 은은한 그림자, 넓은 이미지 영역 |
| 버튼     | Pill 형태, 명확한 포인트 컬러        |
| 필터     | Airbnb 카테고리 탭처럼 가로 정렬      |
| 여백     | 답답하지 않게 넉넉하게 사용            |
| 타이포그래피 | 굵은 제목 + 읽기 쉬운 본문           |

---

# 2. Color Palette for TailwindCSS

## 컬러 전략

Airbnb의 대표 포인트 컬러 감성을 참고하여 **코랄 핑크 계열**을 Primary로 사용한다. 배경은 화이트와 연한 그레이를 사용하여 카드 콘텐츠가 돋보이도록 한다.

---

## TailwindCSS Theme 예시

```js
theme: {
  extend: {
    colors: {
      brand: {
        50: "#FFF1F2",
        100: "#FFE4E6",
        200: "#FECDD3",
        300: "#FDA4AF",
        400: "#FB7185",
        500: "#FF385C",
        600: "#E31C5F",
        700: "#C13515",
        800: "#9F1239",
        900: "#881337"
      },
      secondary: {
        50: "#FFF7ED",
        100: "#FFEDD5",
        200: "#FED7AA",
        300: "#FDBA74",
        400: "#FB923C",
        500: "#F97316",
        600: "#EA580C",
        700: "#C2410C",
        800: "#9A3412",
        900: "#7C2D12"
      },
      accent: {
        50: "#F0FDFA",
        100: "#CCFBF1",
        200: "#99F6E4",
        300: "#5EEAD4",
        400: "#2DD4BF",
        500: "#14B8A6",
        600: "#0D9488",
        700: "#0F766E",
        800: "#115E59",
        900: "#134E4A"
      },
      neutral: {
        50: "#FFFFFF",
        100: "#F7F7F7",
        200: "#EBEBEB",
        300: "#DDDDDD",
        400: "#B0B0B0",
        500: "#717171",
        600: "#5E5E5E",
        700: "#484848",
        800: "#222222",
        900: "#000000"
      }
    }
  }
}
```

---

## 색상 사용 규칙

| 용도            | 색상                      | 사용 예시             |
| ------------- | ----------------------- | ----------------- |
| 브랜드 Primary   | `brand-500 #FF385C`     | CTA, 활성 필터, 강조 요소 |
| Primary Hover | `brand-600 #E31C5F`     | 버튼 Hover          |
| 서브 컬러         | `secondary-500 #F97316` | 운동형 보조 강조         |
| 포인트 컬러        | `accent-500 #14B8A6`    | 지능형/예술형 보조 포인트    |
| 배경            | `neutral-50 #FFFFFF`    | 전체 배경             |
| 섹션 배경         | `neutral-100 #F7F7F7`   | Hero, 카드 영역       |
| 경계선           | `neutral-200 #EBEBEB`   | 카드, Top Bar       |
| 본문 텍스트        | `neutral-700 #484848`   | 설명 텍스트            |
| 제목 텍스트        | `neutral-800 #222222`   | 제목, 카드명           |

---

# 3. Typography

## 폰트

```css
font-family: "Pretendard", "Inter", sans-serif;
```

## 타입 스케일

| 용도            | Desktop | Mobile | Weight |
| ------------- | ------: | -----: | -----: |
| Hero Title    |    48px |   32px |    700 |
| Page Title    |    40px |   28px |    700 |
| Section Title |    28px |   24px |    700 |
| Card Title    |    20px |   18px |    600 |
| Body          |    16px |   15px |    400 |
| Caption       |    14px |   13px |    400 |

---

# 4. Page Implementations

---

# 4-1. 루트페이지

## Route

```text
/
```

## 핵심 목적

사용자가 전체 취미 목록을 탐색하고, 원하는 카테고리 페이지로 이동하게 한다.

---

## 레이아웃 구조

```text
Top Bar
↓
Hero Section
↓
Category Filter
↓
Hobby Grid
↓
Footer
```

---

## Top Bar

### 구성

```text
HobbyFind

운동형
지능형
예술형
```

### Tailwind 예시

```tsx
<header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
  <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
    <div className="text-xl font-bold text-neutral-800">HobbyFind</div>
    <nav className="flex gap-3">
      <button className="rounded-full px-5 py-2 text-sm font-medium hover:bg-neutral-100">운동형</button>
      <button className="rounded-full px-5 py-2 text-sm font-medium hover:bg-neutral-100">지능형</button>
      <button className="rounded-full px-5 py-2 text-sm font-medium hover:bg-neutral-100">예술형</button>
    </nav>
  </div>
</header>
```

---

## Hero Section

### 목적

서비스 목적을 명확하게 전달한다.

### UI 문구

```text
새로운 취미를 발견해보세요.

운동형, 지능형, 예술형 취미를
한곳에서 쉽고 편하게 탐색할 수 있습니다.
```

### 디자인 규칙

| 항목  | 규칙                           |
| --- | ---------------------------- |
| 배경  | `neutral-100`                |
| 모서리 | `rounded-3xl`                |
| 정렬  | 중앙 정렬                        |
| 높이  | Desktop 360px / Mobile 280px |
| 문구  | 짧고 명확하게                      |

### Tailwind 예시

```tsx
<section className="mx-auto mt-8 max-w-7xl rounded-3xl bg-neutral-100 px-6 py-20 text-center">
  <h1 className="text-4xl font-bold tracking-tight text-neutral-800 md:text-5xl">
    새로운 취미를 발견해보세요.
  </h1>
  <p className="mx-auto mt-4 max-w-2xl text-base text-neutral-600 md:text-lg">
    운동형, 지능형, 예술형 취미를 한곳에서 쉽고 편하게 탐색할 수 있습니다.
  </p>
</section>
```

---

## Category Filter

### 목적

카테고리별 페이지로 이동한다.

### 상태

| 상태     | 스타일               |
| ------ | ----------------- |
| 기본     | 흰 배경, 회색 테두리      |
| Hover  | 연한 회색 배경          |
| Active | 브랜드 컬러 배경, 흰색 텍스트 |

### UI 텍스트

```text
운동형
지능형
예술형
```

### Tailwind 예시

```tsx
<div className="flex flex-wrap gap-3">
  <button className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
    운동형
  </button>
  <button className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-600">
    지능형
  </button>
</div>
```

---

## Hobby Grid

### 목적

고정된 취미 목록을 카드 형태로 보여준다.

### Grid 규칙

| 해상도     | 컬럼 |
| ------- | -- |
| Mobile  | 1열 |
| Tablet  | 2열 |
| Desktop | 3열 |
| Wide    | 4열 |

### Tailwind 예시

```tsx
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  <article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <span className="text-sm font-medium text-brand-500">운동형</span>
    <h3 className="mt-3 text-xl font-semibold text-neutral-800">조깅/러닝</h3>
  </article>
</div>
```

---

# 4-2. 운동형 페이지

## Route

```text
/category/sports
```

## 핵심 목적

운동형 취미만 모아 보여준다.

## 상단 문구

```text
운동형 취미

활동적이고 건강한 라이프스타일을 위한 취미 모음
```

## 표시 취미

```text
조깅/러닝
요가
수영
자전거
클라이밍
댄스
```

## 레이아웃

```text
Top Bar
↓
Category Header
↓
Hobby Grid
↓
Footer
```

---

# 4-3. 지능형 페이지

## Route

```text
/category/intellectual
```

## 핵심 목적

지능형 취미만 모아 보여준다.

## 상단 문구

```text
지능형 취미

생각하고 배우며 성장할 수 있는 취미 모음
```

## 표시 취미

```text
독서
퍼즐
체스
프로그래밍
외국어 학습
사진 촬영
```

---

# 4-4. 예술형 페이지

## Route

```text
/category/art
```

## 핵심 목적

예술형 취미만 모아 보여준다.

## 상단 문구

```text
예술형 취미

창의력과 감성을 표현할 수 있는 취미 모음
```

## 표시 취미

```text
그림 그리기
악기 연주
요리
서예
도자기 만들기
정원 가꾸기
```

---

# 5. Layout Components

## 5-1. Header / Top Bar

| 항목      | 규칙                       |
| ------- | ------------------------ |
| 위치      | 상단 Sticky                |
| 높이      | 80px                     |
| 배경      | White                    |
| Border  | `border-neutral-200`     |
| Desktop | 로고 좌측, 카테고리 우측           |
| Mobile  | 로고 상단, 카테고리 하단 또는 가로 스크롤 |

---

## 5-2. Footer

## 포함 요소

```text
HobbyFind

운동형 · 지능형 · 예술형 취미를 탐색해보세요.

© HobbyFind
```

### Tailwind 예시

```tsx
<footer className="mt-20 border-t border-neutral-200 bg-white px-6 py-10 text-center text-sm text-neutral-500">
  <p className="font-semibold text-neutral-800">HobbyFind</p>
  <p className="mt-2">운동형 · 지능형 · 예술형 취미를 탐색해보세요.</p>
  <p className="mt-4">© HobbyFind</p>
</footer>
```

---

## 5-3. HobbyCard

| 요소             | 설명              |
| -------------- | --------------- |
| Category Label | 운동형 / 지능형 / 예술형 |
| Hobby Name     | 취미명             |
| Container      | Rounded Card    |
| Interaction    | Hover 강조        |

### Tailwind 기본 클래스

```tsx
<article className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
  <span className="text-sm font-semibold text-brand-500">운동형</span>
  <h3 className="mt-3 text-xl font-bold text-neutral-800">조깅/러닝</h3>
</article>
```

---

## 5-4. CategoryHeader

```tsx
<section className="mx-auto max-w-7xl px-6 py-16">
  <p className="text-sm font-semibold text-brand-500">CATEGORY</p>
  <h1 className="mt-2 text-4xl font-bold text-neutral-800">운동형 취미</h1>
  <p className="mt-4 text-lg text-neutral-600">
    활동적이고 건강한 라이프스타일을 위한 취미 모음
  </p>
</section>
```

---

# 6. Interaction Patterns

## 버튼 Hover

```css
hover:bg-neutral-100
```

## 활성 필터

```css
bg-brand-500 text-white
```

## 카드 Hover

```css
hover:-translate-y-1 hover:shadow-xl
```

## 페이지 전환

```css
transition duration-200 ease-out
```

## 모바일 동작

| 요소        | 동작                    |
| --------- | --------------------- |
| Top Bar   | 카테고리 메뉴 줄바꿈 또는 가로 스크롤 |
| Card Grid | 1열 배치                 |
| Touch     | 최소 터치 영역 44px 이상      |
| Hover 효과  | 모바일에서는 클릭/터치 피드백 중심   |

---

# 7. Breakpoints

## TailwindCSS 기준

| 구분      | Tailwind |           해상도 | 레이아웃             |
| ------- | -------- | ------------: | ---------------- |
| Mobile  | 기본       |   320px~639px | 1열               |
| Small   | sm       |   640px~767px | 1~2열             |
| Tablet  | md       |  768px~1023px | 2열               |
| Desktop | lg       | 1024px~1279px | 3열               |
| Large   | xl       | 1280px~1535px | 4열               |
| Wide    | 2xl      |     1536px 이상 | 최대 폭 1280~1440px |

---

## 반응형 Grid 예시

```tsx
<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {/* HobbyCard */}
</div>
```

---

# 8. 최종 디자인 기준

| 항목    | 기준                           |
| ----- | ---------------------------- |
| 스타일   | Airbnb Inspired Lifestyle UI |
| 분위기   | 따뜻함, 직관적, 깔끔함                |
| 주요 컬러 | `#FF385C`                    |
| 레이아웃  | Hero + Card Grid             |
| 네비게이션 | Top Bar                      |
| 기능 범위 | 루트페이지 + 카테고리 페이지 3개          |
| 추가 기능 | 포함하지 않음                      |

```
```
