# ui-atelier

Figma 디자인을 React 컴포넌트와 화면으로 옮기는 작은 작업실.

- **Vite + React + TypeScript**
- **Storybook** — 컴포넌트 카탈로그 · 화면 미리보기 · 스토리 시험
- **디자인 토큰** — Figma 변수를 `src/styles/tokens.css` 의 CSS 변수로
- **Claude Code 스킬** — `/figma-to-component`, `/figma-to-page`

## 시작하기

```sh
npm install
npx playwright install chromium   # 스토리 시험용 브라우저 (처음 한 번)

npm run dev          # 앱      http://localhost:5173
npm run storybook    # 카탈로그 http://localhost:6006
```

## 구조

```
src/
  styles/
    tokens.css       디자인 토큰 (값의 정본)
    global.css       기본값 정리
    Tokens.mdx       토큰 문서 (Storybook)
  components/
    Button/          공통 컴포넌트 본보기
  pages/
    Home/            화면 본보기
.claude/skills/
  figma-to-component/   Figma 컴포넌트 → React 컴포넌트
  figma-to-page/        Figma 화면 → React 화면
```

## 작업 흐름

1. Claude Code 에 Figma MCP 를 연결한다.
2. Figma 컴포넌트 링크로 `/figma-to-component` → `src/components/` 에 컴포넌트 · 스토리가 생긴다.
3. Figma 화면 링크로 `/figma-to-page` → 있는 컴포넌트를 조립해 `src/pages/` 에 화면이 생긴다.
4. Storybook 에서 확인하고 커밋한다.

## 명령

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 앱 개발 서버 |
| `npm run build` | 타입 검사 + 앱 빌드 |
| `npm run storybook` | Storybook |
| `npx storybook tools test run` | 모든 스토리 시험 |
| `npx storybook tools test run --changed` | 바뀐 스토리만 시험 |
