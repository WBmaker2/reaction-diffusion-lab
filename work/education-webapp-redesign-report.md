# 최종 보고서 — education-webapp-redesign (무늬가 태어나는 실험실)

- 실행일: 2026-09-17 · 모드: `full` · 대상: `/Volumes/ External Drive 256G/Dev2/codex/reaction-diffusion-lab`
- 계획: [education-webapp-redesign-plan.md](./education-webapp-redesign-plan.md) · 감사: [education-webapp-redesign-audit.md](./education-webapp-redesign-audit.md) · 자산: [education-webapp-redesign-assets.md](./education-webapp-redesign-assets.md) · Stage 0: [education-webapp-redesign-stage0-report.md](./education-webapp-redesign-stage0-report.md) · UI UX: [education-webapp-redesign-uiux-report.json](./education-webapp-redesign-uiux-report.json)

## 0. 이번 실행이 한 일

이 앱은 2026-09-15에 `DESIGN.md`(법랑 실험대)와 함께 P0가 완성된 상태였다. 그래서 새 시각 세계로 갈아엎지 않고 **보존형 개선**으로 진행했다. 남아 있던 유일한 공식 과제였던 **참고 도감 12장**(predeploy 계획의 IMG 단계)을 실제 자산으로 채우고, 초기 감사에서 확인된 접근성·정직성 결함을 코드로 고쳤다. 커밋·푸시·배포·HVC 등록은 하지 않았다(별도 승인 경계).

## 1. 실행한 역할

| 역할 | 상태 | 증거 |
|---|---|---|
| `$impeccable` (초기·최종 검수) | `runtime-loaded` + 실행 | `context.mjs` 실행, 기계 감지기 실행(warning 0건), 감사 문서 |
| `$ui-ux-pro-max` (디자인 시스템) | `runtime-loaded` → `runtime-cli` 실행 | `status=success`, `masterFile` 존재. **토큰은 채택하지 않음**(아래 §4) |
| `$redesign-existing-projects` | `runtime-loaded` + 실행 | 기존 스택 유지, 기능 보존, 작은 단위 수정 |
| `$imagegen` (Asset Designer) | `runtime-loaded` + 12회 실행 | Codex 내장 `image_gen`, 자산 기록 |

## 2. 변경 파일

### 새로 만든 화면 모듈 (한 파일 500줄 미만 유지)

| 파일 | 줄 | 역할 |
|---|---|---|
| `src/ui/appState.ts` | 47 | 공유 상태·`$` 조회·BASE_PARAMS·상태 문구·예언 저장 |
| `src/ui/screenNav.ts` | 67 | 화면 전환 + 포커스 이동 + 내비 바인딩 |
| `src/ui/labView.ts` | 250 | 조건 입력·실행 제어·농도 지도·스냅샷·수치표 |
| `src/ui/comparePanel.ts` | 92 | 비교 선택·경고·판정 표시 |
| `src/ui/recordsPanel.ts` | 144 | 기록 저장·내보내기·가져오기·복원 |
| `src/ui/changelogPanel.ts` | 27 | 업데이트 내역·확대 다이얼로그 |
| `src/ui/notify.ts` | 26 | `alert` 대체 화면 안 알림 |
| `tests/comparison.spec.ts` | 84 | 비교 정직성 규칙 테스트 5개 |

### 수정

| 파일 | 변경 |
|---|---|
| `src/ui/app.ts` | 520 → **31줄**. 초기화·연결만 남김 |
| `src/ui/RunComparison.ts` | 문장 생성(`compareText`)과 캔버스 그리기 분리, 같은 실행·같은 조건 경고 추가 |
| `src/ui/referenceGallery.ts` | 확대 이미지를 열 때 생성(빈 `src`/`alt` 이미지 제거) |
| `src/ui/store.ts` | 업데이트 내역 7건, 저장된 캐시가 새 항목을 가리는 버그 수정(병합) |
| `src/styles.css` | `img` 폭 제한, 도감 카드 이미지 크기, 320px 비교 선택 폭, 알림 문장 스타일, 스크롤바 반경 6px, 스냅샷 캡션 0.85rem |
| `index.html` | `#appNotice`(role=alert), `#liveBtn`, `#compareVerdict` role=status, 확대 이미지 슬롯 |
| `DESIGN.md` | `Scoped exceptions`(계측 ±글리프 1.2rem, 수치표 0.75rem) |
| `public/ref/*.webp` (12개) | 신규 배치 640×640 WebP q80, 합계 992KB |
| `public/ref/안내문.txt` | 출처·규격·남은 확인 항목으로 갱신 |
| `README.md`, `docs/00-predeploy-plan.md` | 개선 기록 링크·IMG 단계 상태 갱신 |
| `docs/stage-e-polish.md` | 이번 단계 기록(프로젝트 기존 형식) |
| `design-system/default/MASTER.md` | 도구 생성물. 상단에 “채택하지 않음” 판정 명시 |
| `work/ref-source/*.png` (12개) | 생성 원본 1024² 보존(교체·재압축 대비) |

## 3. 검증 결과 (증거 등급 분리)

### 자동 — 통과
- `npm run verify`(tsc --noEmit + vitest): **12 테스트 통과**(엔진 7 + 비교 5), exit 0.
- `npm run build`: exit 0. `dist/index.html` 12.97kB, JS 31.46kB(gzip 11.55kB), CSS 9.40kB. `dist/ref/`에 12장 복사 확인.
- impeccable 기계 감지기: **warning 0건**, advisory 5건(문서화된 타입 램프 밖 리터럴 크기).
- lint 스크립트는 package.json에 **없음** → 실행하지 않았다.

### 실브라우저 — 통과 (Chromium, ego-browser, `vite dev` :5183)
- 학습자 흐름: 예측 → 시작 → 기준 실행 완주(모형시간 3000, 스냅샷 5개) → F를 0.035→0.045로 바꾼 두 번째 실행 → 비교 → 기록 저장·복원.
- 콘솔 오류 0건(`window.onerror`·`unhandledrejection` 수집).
- 레이아웃: 실험·비교·기록 **세 화면 × 320/375/768/1280 = 12조합 모두** `scrollWidth === clientWidth`, 넘침 요소 0개.
- 도감: 카드 12/12 실제 이미지 렌더(`naturalWidth 640`), 확대 다이얼로그 열림·닫힘, 캡션 고정 문구 표시.
- Worker: 상태줄에 “·백그라운드” 표시(백그라운드 계산 실동작).

### 키보드·접근성 — 통과
- 화면 전환 후 포커스: 시작 → `#labTitle`, 비교 탭 → `#compareTitle`, 기록 복원 → `#labTitle`, 조건 탭 → `#conditionPanel`.
- 탭 순서: 건너뛰기 → 업데이트 내역 → 단계 내비 → 화면 내용 순.
- 비교 결과는 `role="status"`, 저장·오류는 `role="alert"` 문장으로 알림.
- reduced-motion: 아우라 `animation-name: none`, 정적 3px 테두리 유지.

### 사람이 별도로 확인해야 하는 것 — pending
- 도감 12장 **육안 검토**(문자·워터마크·실존 종 특징·조명 일관성). 이번 세션은 이미지 판독 수단이 없어 통과로 주장하지 않는다.
- 교과 검토(교사·전문가): 테스트 통과와 수업 효과는 별개다.
- 배포 후 공개 URL·하위 경로 동작, 저사양 교실 기기 실측.
- VoiceOver·TTS는 설계상 제외 범위.

## 4. 디자인 시스템 판정 (중요)

`ui-ux-pro-max` CLI 실행은 `status=success`, `masterFile=design-system/default/MASTER.md`로 성공했다. 그러나 생성된 내용은 **신뢰 블루 #2563EB + 오렌지 CTA #EA580C, Outfit/Work Sans, Google Fonts `@import`, Category: General**으로, 이 프로젝트의 `DESIGN.md`(살아있는 틸 1색·잉크/회색 크롬·단일 서체·고정 농도 범례)와 `00-shared-design-principles.md`(외부 의존 최소화)에 정면으로 충돌한다.

**토큰·서체·팔레트는 채택하지 않았고, 디자인 기준 정본은 `DESIGN.md`를 유지했다.** 생성 파일은 실행 증거로만 보존하며, 상단에 그 판정과 이유를 명시해 이후 작업자가 잘못 적용하지 않게 했다.

## 5. 미해결 (pending)

1. 도감 12장 육안 검토 — `docs/image-guide-chatgpt.md` §6 체크리스트.
2. 교과 검토(사람).
3. 배포 후 공개 URL·하위 경로 확인.
4. 저사양 교실 기기 성능 실측.
5. 이미지 모델 표기: `PRODUCT.md`가 지정한 “image 2.5”의 사용 가능 여부를 확인하지 못해 Codex 내장 `image_gen`을 썼다. 조용히 대체하지 않기 위해 자산 기록에 모델명을 남겼고, 파일명을 가이드와 동일하게 유지해 사용자가 ChatGPT에서 만든 같은 이름의 파일로 교체할 수 있게 했다.

## 6. 롤백

- 변경 전 파일: `work/backup-2026-09-17/`(`app.ts`, `index.html`, `store.ts`, `RunComparison.ts`, `styles.css`).
- 이미지 자산은 신규 파일이므로 `public/ref/ref-*.webp`를 지우면 도감이 “준비 중” 빈자리로 돌아가고 앱은 정상 동작한다.
- 생성 원본은 `work/ref-source/`에 남아 있어 다른 규격으로 다시 압축할 수 있다.
