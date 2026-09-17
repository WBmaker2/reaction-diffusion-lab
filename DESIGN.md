---
name: 무늬가 태어나는 실험실
description: 밝은 법랑 실험대 위에서 반응·확산 무늬를 관찰하는 교실용 Operate 랩
colors:
  living-teal: "#0e7c7b"
  teal-deep: "#0a5f5e"
  ink: "#101418"
  ink-soft: "#2b353d"
  enamel-ground: "#f4f7f8"
  tray: "#ffffff"
  line: "#d5dde3"
  steel: "#8ba0aa"
  map-ink: "#06110f"
  map-mid: "#7fd1ae"
  map-pale: "#f4ffe9"
  warn-amber: "#9a4a00"
  danger: "#b42318"
typography:
  display:
    fontFamily: "Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 4vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.01em"
  measure:
    fontFamily: "'SF Mono', ui-monospace, 'JetBrains Mono', Menlo, Consolas, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  micro:
    fontFamily: "Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  tray: "14px"
  control: "10px"
  button: "12px"
  inner: "6px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "10px 18px"
  button-ghost:
    backgroundColor: "{colors.tray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
  input-field:
    backgroundColor: "{colors.tray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
  nav-pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  state-badge:
    backgroundColor: "{colors.tray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: 무늬가 태어나는 실험실

## Overview

**Creative North Star: "밝은 교실의 법랑 실험대"**

이 시스템은 학교 과학실의 법랑 트레이와 계측기 패널을 시각 언어로 쓴다. 무늬는 슬라이더 값이 아니라 현상 트레이 속에서 떠오르는 사건이므로, 농도 지도가 항상 고정된 자리에 있고 계측기는 그 옆에서 조용히 보조한다. 장식은 없다. 흰 에나멜, 잉크 블랙의 측정 타이포, 그리고 지도에만 헌신하는 살아있는 틸 한 색이 전부다.

밀도는 교실용이다. 본문 16px에 줄간격 1.65, 터치 대상은 44px을 밑돌지 않는다. 데스크톱에서는 지도와 계측기를 나란히 두고, 900px 아래에서는 지도→조건→실행→결과 순서로 쌓는다. 서명 모션은 새 실행·비교 버튼의 아우라 하나뿐이며, 모션 축소 환경에서는 정적 테두리로 바뀐다.

**Key Characteristics:**
- 고정된 자리: 지도·조건·기록 영역은 실행 중 절대 이동하지 않는다.
- 하나의 살아있는 색: 틸은 농도 지도와 그 진행에만 쓰인다.
- 상태는 모양+문자: 색만으로 상태를 말하지 않는다.
- 교실 빛 고정: 라이트 모드 하나, 다크 모드 없음.

## Colors

밝은 교실 빛을 가정한 고정 라이트 팔레트. 틸은 지도의 색이고, 크롬은 잉크와 회색으로 말한다.

### Primary
- **살아있는 틸** (#0e7c7b): 농도 지도의 중간값과 실행 중 상태, 포커스 링의 색. 화면의 30% 이하에만 쓴다.
- **깊은 틸** (#0a5f5e): 틸 위 텍스트·테두리가 대비를 확보해야 할 때의 진한 자리.

### Neutral
- **잉크** (#101418): 본문·주 버튼·완료 뱃지의 색. 흰 바탕에서 15:1 이상.
- **먹물 회색** (#2b353d): 보조 설명·단위·미세 글자의 색.
- **법랑 바탕** (#f4f7f8): 페이지 그라운드.
- **트레이 흰** (#ffffff): 모든 패널의 바탕.
- **실선 회색** (#d5dde3): 테두리·구분선의 색.
- **강철 회색** (#8ba0aa): 스크롤바 엄지 등 얇은 브라우저 표면의 색.

### Fixed map palette (농도 지도 고정색 — 실행별 재색칠 금지)
- **심연 먹색** (#06110f): v=0.00의 색.
- **살아있는 틸** (#0e7c7b): v=0.35의 색 (Primary와 공유).
- **연녹** (#7fd1ae): v=0.65의 색.
- **연두 흰** (#f4ffe9): v=1.00의 색.

### Named Rules (optional, powerful)
**The One Living Color Rule.** 틸 계열은 농도 지도와 실행 상태에만 쓴다. 장식 배너·아이콘·강조 텍스트에 틸을 쓰지 않는다.
**The Amber-Red Reserve Rule.** 앰버(#9a4a00)는 계산 불안정에, 레드(#b42318)는 파괴·삭제에만 예약한다. 경고 워시는 각각 #fdf1e0, #fdecea.

## Typography

**Display Font:** Pretendard, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, system-ui
**Body Font:** Display와 동일 (단일 서체 시스템)
**Label/Mono Font:** SF Mono, ui-monospace, JetBrains Mono, Menlo, Consolas (계측·수치 전용)

**Character:** 교과서 본문처럼 편안하고, 계측기 눈금처럼 정확하다. 장식용 서체는 쓰지 않는다.

### Hierarchy
- **Display** (800, clamp(1.7rem, 4vw, 2.6rem), 1.2): 실험실 이름 한 줄. 균형 줄바꿈.
- **Headline** (800, 1.4rem, 1.3): 각 화면의 이름 (실험대·비교대·기록 서랍).
- **Title** (700, 1.05rem, 1.4): 트레이의 이름 (농도 지도·조건 계측기).
- **Body** (400, 16px, 1.65): 설명과 기록. 줄 길이는 자연 흐름에 맡긴다.
- **Measure** (400, 0.9rem, 등폭·tabular-nums): 모형시간·평균·분산·범위·범례 숫자.
- **Micro** (400, 0.85rem): 단위·주석·범례 설명. 수치표 안은 0.75rem까지 허용.

### Scoped exceptions (위 목록 밖에서 쓰는, 의도된 크기)
- **Control glyph** (1.2rem): 조건 계측기 ± 버튼 안의 기호. 본문이 아니라 조작 표시라 계측 크기를 쓴다.
- **Table cell** (0.75rem): 수치표(16×16) 안의 값. 좁은 표에서 자리수를 맞추기 위한 하한이다.

### Named Rules (optional)
**The Tabular Readout Rule.** 변하는 숫자는 전부 등폭+tabular-nums로 찍어 자리수가 뛰지 않게 한다.
**The No Eyebrow Rule.** 제목 위에 작은 윗말(kicker)을 달지 않는다. 제목이 스스로 말한다.

## Layout

최대 폭 1120px의 단일 컬럼. 실험대는 지도 7 : 계측 5의 2열 그리드이며, 900px 아래에서 1열 적층(지도→조건→실행→결과 순)으로 바뀐다. 비교대는 항상 1:1 2열을 900px까지 유지하다 1열로 쌓는다. 스냅샷은 5열 그리드에서 900px 아래 2열로 접힌다. 간격 리듬은 8·12·16·20·28px이며, 제목 위 여백이 아래보다 크다. 320px에서도 가로 넘침이 없다.

## Elevation & Depth

입체감은 테두리가 맡고, 그림자는 주인공 트레이의 특권이다.

### Shadow Vocabulary (if applicable)
- **주인공 트레이** (`box-shadow: 0 14px 30px -18px rgb(16 20 24 / 0.35)`): 농도 지도 트레이에만 쓰는 오프셋+블러 그림자.

### Named Rules (optional)
**The One Shadow Rule.** 테두리(1px 실선)와 넓은 그림자를 한 표면에 겹치지 않는다. 주인공이 아닌 표면은 테두리만으로 선다.

## Shapes

모서리는 둥글되 장난스럽지 않다. 트레이 14px, 버튼 12px, 입력 10px, 작은 상태·내비는 완전한 알약(999px)이다. 스냅샷·수치표 같은 작은 내부 요소는 6px을 쓴다. 캔버스는 10px 안쪽 모서리에 1px 실선을 두르고, 픽셀은 살려 그린다(image-rendering: pixelated). 기하학적 마스크로 유기적 무늬를 흉내 내지 않는다.

## Components

### Buttons
- **Shape:** 둥근 버튼 (12px), 최소 높이 44px.
- **Primary:** 잉크 바탕에 흰 글자, 패딩 10px 18px. 새 실행·비교 버튼에는 틸 아우라가 돈다.
- **Hover / Focus:** 어두워지지 않고 아우라·외곽선으로 답한다. 포커스는 3px 깊은 틸 외곽선.
- **Secondary / Ghost:** 흰 바탕에 실선 테두리. 취소·내보내기·닫기에 쓴다.

### State badge
- **Style:** 알약 테두리뱃지. 실행 중은 깊은 틸 테두리, 멈춤은 앰버, 완료는 잉크 채움, 불안정은 빨강 워시.
- **State:** 기호+문자를 항상 함께 쓴다 (● 대기 / ▶ 실행 중 / ❚❚ 멈춤 / ■ 완료 / ⚠ 계산 불안정).

### Cards / Containers
- **Corner Style:** 트레이 14px.
- **Background:** 트레이 흰.
- **Shadow Strategy:** 주인공(농도 지도)만 그림자, 나머지는 실선.
- **Border:** 1px 실선 회색.
- **Internal Padding:** 18px (380px 아래 14px).

### Inputs / Fields
- **Style:** 흰 바탕, 실선, 10px 모서리, 최소 높이 44px. 숫자 입력은 ± 버튼과 방향키가 함께 간다.
- **Focus:** 3px 깊은 틸 외곽선.
- **Error / Disabled:** 오류는 빨강 워시 상자에 원인과 다음 행동을 문장으로. 비활성은 투명도 0.45+클릭 금지.

### Navigation
- 예측·실험·조건·비교·기록의 알약 행. 현재 위치는 잉크 채움+흰 글자, 나머지는 바탕색. 조건 탭은 실험 화면의 계측기로 스크롤·포커스 이동한다.

### Concentration map (signature component)
128×128 v 농도를 고정 범례(0 먹색 → 0.35 틸 → 0.65 연녹 → 1.0 연두)로 그린다. 실행마다 색을 다시 맞추지 않으며, 범례 아래에 그 약속을 문장으로 적는다. 지도 아래 평균·분산·범위를 등폭 숫자로 붙이고, 16×16 수치표가 대체 수단으로 접혀 있다.

## Do's and Don'ts

### Do:
- **Do** 같은 값에는 같은 색을 쓴다. 범례는 고정하고 실행별 자동 재색칠을 하지 않는다.
- **Do** 계산 상태와 생물 해석을 문장으로 분리한다 (“계산량 상한 도달”은 “평형”이 아니다).
- **Do** 다음 행동 하나에만 아우라를 준다 (새 실행·비교).
- **Do** 드래그·슬라이더마다 숫자 입력·버튼·방향키 대체 수단을 둔다.

### Don't:
- **Don't** 닮음을 증명으로 말하지 않는다 (“자연 무늬와 비슷하다”는 원인의 증거가 아니다).
- **Don't** 값을 무조건 자르지 않는다. 허용 밴드 밖 이탈은 ‘계산 불안정’으로 기록한다.
- **Don't** 실행 중 조건을 덮어쓰지 않는다. 기존 실행을 보존하고 새 실행으로 시작한다.
- **Don't** 모형 시간을 프레임 누락으로 건너뛰지 않는다. 탭이 숨겨지면 멈추고 재개를 묻는다.
