# education-webapp-redesign 계획 — 무늬가 태어나는 실험실

- 작성일: 2026-09-17
- 대상: `/Volumes/ External Drive 256G/Dev2/codex/reaction-diffusion-lab`
- 실행 모드: `full` (사용자가 plan-only/audit-only를 지정하지 않음)
- 상위 Skill: `/Users/kimhongnyeon/.agents/skills/education-webapp-redesign/SKILL.md`

## 1. 우선순위 문서 (읽은 순서와 경로)

| 순위 | 문서 | 상태 | 비고 |
|---|---|---|---|
| 1 | 프로젝트 `AGENTS.md` | 없음 | 저장소 루트에 없음(전역 AGENTS.md만 적용). 없다고 기록하고 추측하지 않음 |
| 1 | `EDUCATION_DESIGN.md` | 없음 | 대신 `00-shared-design-principles.md`·`05-reaction-diffusion-lab.md`가 교육 설계 문서 역할 |
| 2 | `00-shared-design-principles.md` | 있음 | 공통 설계·검증 원칙 |
| 2 | `05-reaction-diffusion-lab.md` | 있음 | 앱 설계(모델·화면·검증 기준) |
| 2 | `PRODUCT.md` | 있음 | impeccable product-schema 1 |
| 3 | `design-system/MASTER.md` | 없음 → 이번 단계에서 생성 | 프로젝트의 실제 디자인 시스템은 `DESIGN.md` (impeccable 스키마) |
| 3 | `DESIGN.md` | 있음 | **이 프로젝트의 디자인 시스템 정본** |
| 부속 | `.impeccable/surfaces/index-html.md`, `docs/00-predeploy-plan.md`, `docs/stage-a~d` | 있음 | 직전 검증 기록 |

## 2. 하위 Skill 가용성 (실제 확인 시점 기록)

| 역할 | 요청 이름 | 런타임 목록 | 읽은 `SKILL.md` | 판정 |
|---|---|---|---|---|
| 검수자 | `$impeccable` | 있음 | `/Users/kimhongnyeon/.codex/skills/impeccable/SKILL.md` (2026-09-17) | `runtime-loaded` |
| 디자인 시스템 | `$ui-ux-pro-max` | 있음 | `/Users/kimhongnyeon/.codex/skills/ui-ux-pro-max/SKILL.md` (2026-09-17) | `runtime-loaded` → `runtime-cli` 실행 |
| 기존 코드 구현자 | `$redesign-existing-projects` | 있음 | `/Users/kimhongnyeon/.codex/skills/redesign-existing-projects/SKILL.md` (2026-09-17) | `runtime-loaded` |
| Asset Designer | `$imagegen` | 있음 | `/Users/kimhongnyeon/.codex/skills/.system/imagegen/SKILL.md` 경유 도구 `image_gen__imagegen` | `runtime-loaded` |

Stage 0 실행 결과: `work/education-webapp-redesign-stage0-report.md` — 4개 자원 모두 `available`, `runtimeRefreshRequired: no`, exit 0.

## 3. 현재 상태 요약 (실측)

- 프레임워크: Vite 6 + TypeScript 5.6 + Vitest 2, 정적 웹앱(바닐라 DOM, React 아님). 패키지 매니저 npm.
- 진입: `index.html`(191줄) → `src/main.ts` → `src/ui/app.ts`.
- 학습자 흐름: 예측 → 실험(기준 실행) → 조건(F·k·seed) → 비교(동일 모형시간) → 기록(저장·복원·내보내기).
- 엔진: `src/engine/*` 순수 함수 7모듈(렌더러 비의존), 테스트 7개 통과.
- 기존 검증 기록: `docs/stage-a`(검증 공백), `stage-b`(성능 FCP 56ms·입력 90ms·계산 3.7초), `stage-c`(대비·320px·키보드·모션 축소), `stage-d`(배포 준비).
- 남은 공식 과제: `docs/00-predeploy-plan.md`의 **IMG 단계 — 참고 이미지 12장 배치**, 교과 검토(사람), 배포 후 공개 URL 확인.
- git 저장소 아님 → `git status` 불가. 관련 없는 변경 보존 문제는 발생하지 않지만, 되돌리기는 파일 단위 백업으로 대체한다.

## 4. 목표와 범위

### 목표
1. 초기 감사에서 확인된 P1 결함을 실제 코드로 고친다(포커스 소실, 동일 실행 비교, 520줄 파일).
2. 수업 5단계의 마지막 재료인 **참고 도감 12장**을 실제 자산으로 채운다.
3. 앱의 `업데이트 내역`에 이번 개선을 실제대로 기록한다.
4. `npm run verify`·`build`와 실브라우저 학습자 흐름으로 검증하고, 증거 등급을 분리해 보고한다.

### 범위에 넣지 않는 것
- 새로운 시각 세계로의 전면 교체. 이 앱은 2일 전 `DESIGN.md`(법랑 실험대)로 완성된 결과이므로 **보존형 개선**으로 진행한다(impeccable: "Refinement preserves; redesign replaces").
- 계산 엔진 수치·모델 파라미터·학습 콘텐츠 문구의 의미 변경.
- 커밋·푸시·배포·HVC 등록·정적 갤러리 동기화(별도 승인 경계).
- VoiceOver 구현·검증, TTS·음성 녹음(설계상 제외).
- P1 기능(경계 조건·곡면·해상도 탐구) 추가.

## 5. 디자인 시스템 판정 (중요)

`scripts/uiux_design_system.py` 실행 결과: `status=success`, `masterFile=design-system/default/MASTER.md`, `masterExists=true`, `executionMode=runtime-cli`, `runtimeStatus=available`.
증거 파일: `work/education-webapp-redesign-uiux-report.json`.

다만 생성된 `MASTER.md`는 **신뢰 블루 #2563EB + 오렌지 CTA #EA580C, Outfit/Work Sans, Google Fonts import, Category: General**을 제안한다. 이는 다음 프로젝트 최우선 규칙과 충돌한다.

- `DESIGN.md`: 살아있는 틸 1색(`#0e7c7b`)만 지도와 실행 상태에 쓰고, 크롬은 잉크·회색으로 말한다. 단일 서체 시스템(장식 서체 금지).
- `PRODUCT.md`: 색만으로 상태를 말하지 않는다. 밝은 한국어 UI.
- `00-shared-design-principles.md`: 외부 의존성을 늘리지 않는다. 고정 농도 범례.
- Google Fonts `@import`는 외부 네트워크 의존을 추가하므로 교실 오프라인 환경과 정적 하위경로 배포에 불리하다.

**판정: 생성 `MASTER.md`는 "실행 증거"로 보존하되, 토큰·서체·팔레트는 채택하지 않는다. 디자인 기준 정본은 `DESIGN.md`를 유지한다.** 파일 상단에 이 판정을 명시해 이후 작업자가 신뢰 블루를 잘못 적용하지 않게 한다. 이 결정과 근거는 감사·보고서에 남긴다.

## 6. 수정 대상 파일 후보

| 파일 | 변경 | 이유 |
|---|---|---|
| `src/ui/app.ts` | 520줄 → 500줄 미만으로 분리 | 규칙: 파일 500줄 미만. 화면 전환·비교·기록·변경내역을 기능 단위 모듈로 분리 |
| `src/ui/screenNav.ts` (신규) | 화면 전환 + 포커스 이동 | P1-1 포커스 소실 |
| `src/ui/comparePanel.ts` (신규) | 비교 선택·경고·판정 | P1-2 + 분리 |
| `src/ui/recordsPanel.ts` (신규) | 기록 목록·저장·가져오기·내보내기 | 분리 + `alert()` 대체 |
| `src/ui/changelog.ts` (신규) | 업데이트 내역 다이얼로그 | 분리 |
| `src/ui/labView.ts` (신규) | 실험 화면 렌더(지도·스냅샷·수치표·상태) | 분리 |
| `src/ui/liveRegion.ts` (신규) | 화면 내 오류/알림 문장 표시 | `alert()` 대체 |
| `src/ui/RunComparison.ts` | 동일 실행 비교 주의 추가 | P1-2 |
| `src/ui/store.ts` | 변경내역 항목 추가 | AGENTS.md 4 |
| `index.html` | 안내 문장 노드 최소 추가 | 즉시 알림 표시용 |
| `public/ref/*.webp` (12개 신규) | 참고 도감 자산 | IMG 단계 |
| `docs/`, `README.md` | 개선 기록 추가 | 기록 규칙 |

## 7. 자산 판정 규칙 (asset-safety 준수)

- 12장은 `docs/image-guide-chatgpt.md`가 "가상의 가상 생물 표면"으로 규정한 **일반 개념 일러스트**다. 실존 종·과학 표본·실측 자료가 아니며 앱이 이미 "생성한 비교 이미지 — 실제 생물의 원인을 증명하지 않습니다"를 표시한다 → **생성 후보**로 분류한다.
- 계산 지도(Canvas)는 코드가 만든 결과이므로 이미지로 대체하지 않는다.
- 파일은 원본을 덮지 않는 신규 파일(`ref-a1.webp` … `ref-d3.webp`)이며, 기존 파일이 없으므로 버전 접미사가 필요 없다. 이후 대체본은 `ref-a1-v2.webp` 규칙을 따른다.
- 프롬프트는 `docs/image-guide-chatgpt.md` §3 고정문 + §4 개별 문장을 그대로 쓴다(문자·수치·워터마크·실존 종 금지).
- 생성 결과에 글자·숫자·워터마크·실존 동물 특징이 보이면 폐기하고 3회 실패 시 중단 후 사용자와 협의한다.
- **모델 표기 주의**: `PRODUCT.md`/`05`는 이미지 모델을 "image 2.5"로 지정하고 "다른 모델로 조용히 대체하지 않는다"고 적었다. 이번 생성은 Codex 내장 `imagegen`으로 수행하며, 그 사실과 사용 모델을 `work/education-webapp-redesign-assets.md`에 그대로 기록한다(조용한 대체 금지 준수). 파일명을 가이드와 동일하게 유지해 사용자가 ChatGPT에서 만든 같은 이름의 파일로 언제든 교체할 수 있게 한다.

## 8. 수용 기준

1. `src/ui/app.ts`가 500줄 미만이고, 분리된 모듈이 기능 단위로 동작한다.
2. 화면 전환 후 `document.activeElement`가 새 화면 안(제목 또는 상태줄)에 있다 — 시작 버튼, 조건 복원, 단계 내비 모두.
3. 같은 실행을 양쪽에 놓으면 비교 주의 문구가 뜨고, 실행이 2개 이상이면 기본 선택이 서로 다르다.
4. `alert()` 호출이 사라지고 오류가 화면 안에 문장으로 표시된다.
5. `public/ref/`에 WebP 12장이 있고, 비교 화면 도감 12칸이 모두 실제 이미지를 렌더한다(`naturalWidth > 0`).
6. `업데이트 내역`에 최초 개발일과 이번 개선일이 함께 있다.
7. `npm run verify`(tsc + vitest)와 `npm run build`가 통과한다.
8. 320/375/768/1280에서 `scrollWidth === clientWidth`, 콘솔 오류 0.
9. reduced-motion에서 아우라 애니메이션이 `none`이고 정적 테두리가 유지된다.

## 9. 테스트·검증 명령 (package.json에 실제 존재하는 것만)

```
npm run verify   # tsc --noEmit && vitest run
npm run build    # tsc --noEmit && vite build
npm run dev -- --port 5183   # ego-browser 실측용
```

lint 스크립트 없음 → 실행하지 않고 "없음"으로 보고한다.

## 10. 수동 확인 항목

- 시작 → 계산 → 스냅샷 5개 → 비교 → 기록 저장·복원 실제 흐름
- 키보드 Tab 순서와 화면 전환 후 포커스 위치
- 모션 축소·320px 적층·수치표 대체 수단
- 새 도감 12장이 계산 지도와 "다른 매체"로 읽히는지(가이드 §6 체크리스트)

## 11. 롤백

- git 저장소가 아니므로 변경 전 파일을 `work/backup-2026-09-17/`에 복사해 두고, 문제가 생기면 그 복사본으로 되돌린다.
- 이미지 자산은 신규 파일이므로 삭제만으로 원상복구되며, 앱은 "준비 중" 빈자리로 돌아간다.

## 12. 실패 처리

- 같은 실패를 3회 반복하면 더 시도하지 않고, 증거·원인 후보·안전한 대안·필요한 결정을 보고한다.
- 수치·사실·출처가 걸린 자산은 자동 생성·교체하지 않고 `human review required`로 남긴다.

