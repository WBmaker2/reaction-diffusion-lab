# Stage E 기록 — 리디자인·완성 점검 (2026-09-17)

도구: `$education-webapp-redesign`(full). 계획·감사·자산·최종 보고서는 `work/`에 있다.

## 코드 수정

1. **파일 분리**: `src/ui/app.ts` 520줄 → 31줄. 화면 전환·포커스, 실험 화면, 비교, 기록, 변경내역, 알림을 각각 모듈로 나눴다. 가장 큰 파일은 `labView.ts` 250줄.
2. **포커스 이동**(접근성): 화면을 옮기면 새 화면 제목으로 포커스를 옮긴다. 이전에는 시작 버튼이나 “이 조건 복원”을 누르면 포커스가 `body`로 사라졌다.
3. **비교 정직성**: 같은 실행이나 같은 조건(F·k·seed)을 양쪽에 놓으면 경고하고, 판정 문장도 “통제된 비교가 아님”을 말한다. 실행이 2개 이상이면 기본 선택을 서로 다르게 잡는다. 문장 규칙은 순수 함수 `compareText`로 분리해 테스트 5개를 붙였다.
4. **스냅샷 미리보기 분리**: 실행 중 과거 스냅샷을 보면 상태줄이 “스냅샷 미리보기(모형시간 N)를 보는 중”을 덧붙이고, `라이브 지도로` 버튼으로 최신 계산에 돌아온다.
5. **`alert` 제거**: 저장·가져오기 오류와 처리 결과를 화면 안 문장(`#appNotice`, `role="alert"`)으로 알린다.
6. **업데이트 내역 버그**: localStorage에 캐시된 내역이 새 항목을 가리고 있었다. 코드 내역과 병합하도록 고치고 7건으로 갱신했다.
7. **레이아웃**: `img` 폭 제한(도감 카드가 640px 원본 크기로 렌더되던 문제), 320px 비교 화면 `<select>` 넘침 수정.

## 자산 (IMG 단계 완료)

- `public/ref/`에 WebP 12장 배치(640×640, q80, 합계 992KB). 원본 1024² PNG는 `work/ref-source/`.
- 생성 프롬프트는 `docs/image-guide-chatgpt.md` §3 고정문 + §4 문장 그대로. 모델은 Codex 내장 `image_gen`(지정 모델 “image 2.5” 사용 가능 여부는 미확인 — 자산 기록 참조).
- **남은 것**: 가이드 §6 육안 검수(문자·워터마크·실존 종 특징·조명 일관성). 자동 검사로 대체할 수 없다.

## 검증

| 항목 | 결과 |
|---|---|
| `npm run verify` | 통과 — 엔진 7 + 비교 5 = 12 테스트 |
| `npm run build` | 통과 — JS 31.46kB(gzip 11.55kB), CSS 9.40kB, `dist/ref/` 12장 |
| 실브라우저 흐름 | 예측→기준 실행→F 변경 실행→비교→기록 저장·복원 완주, 콘솔 오류 0 |
| 320/375/768/1280 | 실험·비교·기록 세 화면 모두 `scrollWidth === clientWidth` |
| 키보드·포커스 | 화면 전환 후 제목으로 포커스, 탭 순서 논리적 |
| reduced-motion | 아우라 정지 + 정적 테두리 |
| 기계 감지기(impeccable) | warning 0건, advisory 5건(문서화된 타입 램프 밖 크기) |

## 남은 과제

- 가이드 §6 육안 검수(사람), 교과 검토(교사), 배포 후 공개 URL·하위 경로 확인, 저사양 기기 실측.
- VoiceOver·TTS는 설계상 제외 유지.

## 배포 (2026-09-17)

GitHub: <https://github.com/WBmaker2/reaction-diffusion-lab> (공개), 첫 커밋 `bc0ca85`.
Pages: <https://wbmaker2.github.io/reaction-diffusion-lab/> — 워크플로 `Deploy to GitHub Pages`(실행 `35215975276`, build 19s · deploy 11s). `main` 푸시마다 `npm ci` → `npm run verify` → `npm run build` → Pages 배포.
하위 경로 실측: 문서 200, `./assets/index-*.js`·`index-*.css` 200, `./ref/ref-*.webp` 200(도감 12/12 `naturalWidth 640`), 계산 경로 “·백그라운드”(Worker 청크 로드 성공), `scrollWidth === clientWidth`.
