---
name: figma-to-component
description: Figma 컴포넌트(또는 컴포넌트 세트)를 이 프로젝트의 React 공통 컴포넌트로 옮긴다. 토큰 확인 → 컴포넌트 · CSS · 스토리 작성 → Figma 와 한 번 대조. Figma 링크와 함께 "컴포넌트로 만들어줘", "figma-to-component" 라고 하면 쓴다.
---

# Figma → React 컴포넌트

입력: Figma 링크(`node-id` 포함). 컴포넌트 세트라면 세트 전체를 가리키는 링크가 좋다.
결과: `src/components/<이름>/` 아래 컴포넌트 · CSS · 스토리 · index, 그리고 필요한 토큰.

## 1. Figma 읽기

Figma MCP 로 아래 셋을 가져온다. 화면 이미지는 이 단계에서 한 번만 받는다.

- `get_design_context` — 구조 · 스타일 값 (참고 자료다. 그대로 붙이지 않는다)
- `get_variable_defs` — 이 노드가 쓰는 Figma 변수
- `get_screenshot` — 대조용 정답 이미지

컴포넌트 세트라면 변형 속성(Variant · Size · State 등)과 값 목록을 표로 정리한다.

구조 데이터가 이미지와 다르면(테두리 · 면 · 그림자가 빠진 경우 등) **이미지를 정답으로** 보고, 다른 점을 보고에 적는다.

## 2. 토큰 맞추기

- Figma 변수마다 `src/styles/tokens.css` 에 같은 값의 변수가 있는지 찾는다.
- 있으면 그 변수를 쓴다. 없으면 이름 규칙(파일 머리 주석)에 맞춰 **추가**한다. 역할 변수(`--color-text-muted` 등)가 맞으면 원시값보다 역할 변수를 쓴다.
- 이미 있는 토큰의 값을 바꿔야 하면 바꾸지 말고 멈춰서 묻는다 (다른 컴포넌트가 같이 바뀐다).
- 컴포넌트 CSS 에 색 · 간격 · 모서리 · 글자 숫자를 직접 쓰지 않는다. 예외: 높이 · 아이콘 크기처럼 토큰이 없는 고정 치수.

## 3. 기존 컴포넌트 확인

`/component-docs` 로 비슷한 컴포넌트가 있는지 먼저 본다.

- 같은 부품의 새 모양이면 → **기존 컴포넌트에 변형(prop 값)을 추가**한다. 새 컴포넌트를 만들지 않는다.
- 다른 부품을 안에 쓰면(예: 입력창 안의 버튼) → 그 컴포넌트를 가져다 쓴다.

## 4. API 정하기

| Figma | React |
|---|---|
| Variant · Size · Type 같은 모양 속성 | prop (`variant`, `size` …), 마크업에서는 `data-variant` · `data-size` |
| State = Hover · Focus · Pressed | prop 아님. CSS `:hover` · `:focus-visible` · `:active` |
| State = Disabled | `disabled` (네이티브 속성) |
| State = Error · Selected · Checked | prop (`invalid`, `selected`, `checked`) + `aria-*` |
| 글자 · 아이콘 자리 | `children`, `leadingIcon` 같은 슬롯 prop |
| Boolean 속성(아이콘 보이기 등) | 해당 슬롯이 있으면 보이고 없으면 안 보임 |

애매한 속성(어느 쪽인지 모르겠는 것)은 조사로 메우지 말고 한 줄로 묻는다.

## 5. 만들기

`src/components/Button/` 을 본보기로 같은 모양으로 만든다.

```
src/components/<이름>/
  <이름>.tsx         함수 컴포넌트, props 타입 export, 기본값은 Figma 기본 변형
  <이름>.css         클래스 ua-<이름-케밥>, 변형은 [data-*] 선택자, 값은 토큰만
  <이름>.stories.tsx /write-stories 규칙대로
  index.ts           export
```

- 마크업은 의미에 맞는 요소를 쓴다(`button`, `a`, `label`, `input` …). `div` 클릭 금지.
- `src/components/index.ts` 에 한 줄 추가한다.
- CSS 맨 위 주석에 마크업 예시와 변형 목록을 적는다(카탈로그 역할).

## 6. 스토리

`/write-stories` 를 따른다. 추가로:

- 변형 · 크기 · 상태마다 스토리 1개
- `AllVariants` 스토리 — Figma 컴포넌트 세트와 같은 배치의 전체 표 (대조용)
- 누르는 부품은 `play` 로 클릭 · 키보드 동작 확인

## 7. 대조 (한 번만)

- Storybook `AllVariants` 와 1단계 Figma 이미지를 **같은 폭**으로 나란히 본다.
- 크기 · 간격 · 색 · 모서리 · 테두리가 맞는지 본다. 글자 렌더링 차이(3px 이하)는 넘어간다.
- 다른 곳은 한 번 고치고, 그래도 다르면 반복하지 말고 보고에 적는다.

## 8. 시험

```sh
npx storybook tools test run --changed
```

실패하면 고치고 한 번 더 돌린다. 그래도 실패하면 멈추고 보고한다.

## 9. 보고 (한국어, 짧게)

- 만든 · 고친 파일
- props 표 (Figma 속성 ↔ prop)
- 추가한 토큰
- 대조 결과 (맞음 / 다른 곳)
- 볼 곳: Storybook `components/<이름>` → `AllVariants`
- 커밋은 하지 않는다
