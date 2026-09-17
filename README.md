# 무늬가 태어나는 실험실 (reaction-diffusion-lab)

두 가상 물질의 반응·확산(Gray–Scott 교육용 모형)으로 공간 패턴이 태어나는 과정을 관찰하는 교실용 웹앱.
설계: [공통 원칙](./00-shared-design-principles.md) · [앱 설계](./05-reaction-diffusion-lab.md) · [PRODUCT](./PRODUCT.md) · [DESIGN](./DESIGN.md)

**배포:** <https://wbmaker2.github.io/reaction-diffusion-lab/> — `main`에 푸시하면 검증(타입·테스트)·빌드 후 GitHub Pages로 자동 배포됩니다([deploy-pages.yml](./.github/workflows/deploy-pages.yml)).

## 개발 순서

1. `npm install` — 의존성 설치
2. `npm run dev` — 개발 서버
3. `npm test` — 수치 검증 (균일 유지·질량 보존·seed 재현·dt 수렴·일시정지 동등성·초기조건 생존)
4. `npm run build` — 타입 검사 + 배포 산출물(`dist/`, 상대경로라 하위 경로 배포 안전)
5. `npm run preview` — 배포 산출물 확인
6. 참고 이미지 12장 — `public/ref/`에 배치 완료(640×640 WebP). 다른 그림으로 바꾸려면 [이미지 가이드](./docs/image-guide-chatgpt.md) §6 검수를 거쳐 같은 파일명으로 교체
7. 배포 → [배포 체크리스트](./docs/stage-d-release.md)

## 구현 기록 (배포 전 다듬기)

- [계획](./docs/00-predeploy-plan.md) · [A 검증](./docs/stage-a-validation.md) · [B 성능](./docs/stage-b-performance.md) · [C 접근성](./docs/stage-c-accessibility.md) · [D 배포](./docs/stage-d-release.md) · [E 리디자인](./docs/stage-e-polish.md) · [교과 검토](./docs/curriculum-review.md)

## 구조

```
index.html              첫 화면(예측) + 실험/조건/비교/기록 화면
src/main.ts             진입점
src/styles.css          법랑 실험대 디자인 토큰·레이아웃
src/engine/             순수 계산 (DOM 의존 없음)
  laplacian.ts          5점 라플라시안, 주기 경계
  grayScott.ts          Gray–Scott Euler 스텝, 초기조건, 통계
  stability.ts          확산 안정 조건·파라미터 검사
  rng.ts                seed 재현 난수
  runner.ts             상태머신(ready→running→paused/completed/error)
  simulationWorker.ts   백그라운드 계산 Worker
src/ui/                 화면
  app.ts                초기화·모듈 연결 (31줄)
  appState.ts           공유 상태(실행 목록·미리보기)·공통 상수
  screenNav.ts          화면 전환·포커스 이동
  labView.ts            조건 입력·실행 제어·지도·스냅샷·수치표
  comparePanel.ts       비교 선택·경고·판정
  recordsPanel.ts       기록 저장·내보내기·가져오기·복원
  changelogPanel.ts     업데이트 내역·확대 다이얼로그
  notify.ts             alert 대체 화면 안 알림
  PatternCanvas.ts      고정 범례 농도 지도
  RunComparison.ts      동일 시점 비교(문장 규칙은 순수 함수)
  referenceGallery.ts   자연 무늬 참고 도감
  refManifest.ts        도감 12장 목록
  store.ts              localStorage 기록·가져오기·내보내기
public/ref/             참고 이미지 12장 (640×640 WebP)
tests/engine.spec.ts    수치 검증 7개
tests/comparison.spec.ts 비교 정직성 규칙 5개
```

## 기록 포맷

`schemaVersion, appId, createdAt, scenarioId, parameters, seed, observations, prediction, explanation`.
개인 식별 정보는 저장하지 않는다. 저장 불가 시 JSON 내려받기로 대체한다.
