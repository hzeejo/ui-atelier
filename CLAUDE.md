# ui-atelier

Figma 디자인을 React 컴포넌트와 화면으로 옮기는 개인 작업실.
Vite + React + TypeScript, 카탈로그는 Storybook.

@AGENTS.md

## 보고 형식
- 항상 한국어로 답한다. 자동 요약 뒤에도, 영어 자료를 읽은 뒤에도 마찬가지다. 코드 · 명령 · 파일명 · 오류 원문만 영어로 둔다
- 짧게. 결론 먼저, 근거는 필요한 만큼만
- 커밋 · push 는 내가 하라고 할 때만. 커밋 메시지에 Co-Authored-By 줄은 넣지 않는다
- 커밋 메시지 형식: 첫 줄 `[구분] 제목` (구분: 컴포넌트 · 화면 · 토큰 · 설정 · 문서), 빈 줄, 그 아래 변경 내용을 "- " 목록으로

## 구조
- `src/styles/tokens.css` — 디자인 토큰(CSS 변수). 값의 정본
- `src/styles/global.css` — 기본값 정리 + 토큰 불러오기
- `src/components/<이름>/` — 공통 컴포넌트 (본보기: `Button`)
- `src/pages/<이름>/` — 화면 (본보기: `Home`)
- 스토리는 각 파일 옆 `*.stories.tsx`, 토큰 문서는 `src/styles/Tokens.mdx`

## 작업 방식
- Figma → 컴포넌트: `/figma-to-component`
- Figma → 화면: `/figma-to-page` (없는 부품이 있으면 멈추고 `/figma-to-component` 먼저)
- CSS 에 색 · 간격 · 모서리 · 글자 값을 직접 쓰지 않는다. tokens.css 변수만
- 클래스는 `ua-<컴포넌트>` (화면은 `<화면>__<구역>`), 변형은 `data-*` 속성
- 이미 있는 토큰 값 · 공통 컴포넌트 기본 모양을 바꿔야 하면 먼저 묻는다

## 확인 작업
- 여기 적힌 확인만 한다. 필요해 보이는 추가 확인은 먼저 한 줄로 묻는다
- Figma 대조는 스킬의 대조 단계에서 같은 폭으로 한 번만. 글자 렌더링 차이(3px 이하)는 넘어간다
- 시험 시점
  - 모양만 바꾼 수정(글자 크기 · 여백 · 색 · 위치)은 시험을 돌리지 않는다
  - 컴포넌트 props · 마크업 구조를 바꾸면 `npx storybook tools test run --changed`
  - 커밋 전에는 `npm run build` 와 `npx storybook tools test run` 을 한 번
- 화면을 눈으로 보는 확인은 내가 직접 한다. 끝나면 볼 곳(Storybook 경로 · 뷰포트)만 알려준다
- 판단이 애매하면 조사로 메우지 말고 한 줄로 묻는다
- 한 단계가 5분을 넘길 것 같으면 시작 전에 알린다
