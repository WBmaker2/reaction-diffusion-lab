# 배포 직전 단계 계획 (reaction-diffusion-lab)

작성일: 2026-09-15. 상태: P0 구현 완료, 배포 전 다듬기 진행 중.
관련: [공통 원칙](../00-shared-design-principles.md) · [앱 설계](../05-reaction-diffusion-lab.md) · [PRODUCT](../PRODUCT.md)

## 역할 분담

- **이미지 12장**: [가이드](./image-guide-chatgpt.md) 프롬프트대로 생성해 `public/ref/`에 배치 완료(2026-09-17, Stage E). 다른 그림으로 바꾸려면 같은 파일명으로 교체하면 코드 수정 없이 반영된다. §6 육안 검수는 사람이 한다.
- **나머지 전부**: 주 에이전트가 구현·검증하고 단계별 기록을 이 폴더에 남김.

## 단계와 완료 조건

| 단계 | 내용 | 완료 조건 | 기록 |
|---|---|---|---|
| A | 검증 공백 메우기 | 일시정지·재개 동등성 테스트, Worker 경로 실브라우저 확인, 기록 저장·복원·가져오기 동작 확인, 키보드·다이얼로그 확인 | `stage-a-validation.md` |
| B | 성능 측정·최적화 | 목표 기기 명시, 초기 표시·입력 반응·계산 시간·메모리 기록, 목표(입력 100ms 내, 무거운 계산은 진행/취소) 충족 | `stage-b-performance.md` |
| C | 접근성·대체수단 | 대비 실측 4.5:1, 320px, reduced-motion, 수치표, 오류 복구 확인 | `stage-c-accessibility.md` |
| D | 배포 준비 | favicon·meta, README, 배포 체크리스트, 최종 빌드 | `stage-d-release.md` |
| IMG | 참고 이미지 삽입 | 12장 `public/ref/` 배치 완료(Stage E). §6 육안 검수만 남음 | `image-guide-chatgpt.md` §6 |
| E | 리디자인·완성 점검 | 파일 분리, 포커스 이동, 비교 경고, 미리보기 표시, alert 제거, 12장 배치 | `stage-e-polish.md` |

## 공통 규칙

- 한 단계당 화면 캡처는 1라운드로 묶는다 (데스크톱+모바일 함께).
- 설계 문서(00·05)와 어긋난 동작을 찾으면 코드가 아니라 **문서 검증을 먼저** 하고, 실측 근거와 함께 문서를 고친다 (v=0.5 사례와 동일).
- `npm run verify`(타입+테스트 6개 이상)와 `npm run build`가 매 단계 끝에 통과해야 한다.
