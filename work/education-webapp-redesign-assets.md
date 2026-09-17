# 이미지 자산 감사·교체 기록 — 무늬가 태어나는 실험실

- 작성일: 2026-09-17
- Asset Designer 역할: `$imagegen` (Codex 내장 `image_gen` 도구). CLI fallback(`scripts/image_gen.py`)은 쓰지 않았다.
- 안전 규칙: 이 Skill의 `references/asset-safety.md`를 작업 전에 읽고 따랐다.

## 1. 자산 사용처 조사 (코드 기준)

| 자산 | 쓰이는 곳 | 방식 | 판정 |
|---|---|---|---|
| 농도 지도 (Canvas) | 실험 화면 `#patternCanvas`, 스냅샷 5칸, 비교 화면 좌우 캔버스 | `PatternCanvas.drawField` 코드 생성 | **자동 교체 금지 — 계산 결과(증거)**. 이미지 모델로 대체하지 않음 |
| favicon | `index.html` `<link rel="icon">` | 인라인 SVG(3×3 점) | 유지 — 브랜드 마크 |
| 참고 도감 12장 | 비교 화면 `#refGallery` 카드 + `#refDialog` 확대 | `refManifest.ts` → `refUrl()` → `<img src>` | **생성 후보 → 생성함** (아래) |
| 정적 `background-image` / `srcset` / `preload` | 없음 | — | 해당 없음 |

## 2. 12장 판정

- 전달하는 주장: “자연 무늬처럼 보이는 **가상의** 표면 그림이 있다.” 사실·수치·실존 종·출처를 주장하지 않는다.
- 근거: `05-reaction-diffusion-lab.md` §8(“실제 종의 과학적 표본으로 사용하지 않는다. ‘생성한 비교 이미지’로 표시”), `docs/image-guide-chatgpt.md` §3(“상상의 가상 생물 표면”).
- 따라서 asset-safety의 `일반 장식/개념 일러스트`로 분류 → 생성 대상.
- 계산 지도는 코드 생성 결과이므로 이미지로 만들지 않았다(가이드 §3 핵심 원칙).

## 3. 생성 결과

| id | 역할(가이드 §2) | 새 파일 | 원본(PNG 1024²) | 판정 | 이유 | 접근성(alt) | 상태 | 롤백 |
|---|---|---|---|---|---|---|---|---|
| ref-a1 | 성긴 점무늬 | `public/ref/ref-a1.webp` (18KB) | `work/ref-source/ref-a1.png` | 생성 | 기존 파일 없음(빈자리) | "가상 생물 표면의 성긴 점무늬 참고 그림" (기존 alt 유지) | 배치 완료 / 육안 검토 대기 | 파일 삭제 시 “준비 중” 빈자리로 복귀 |
| ref-a2 | 조밀한 점무늬 | `ref-a2.webp` (143KB) | `ref-a2.png` | 생성 | 〃 | 〃 조밀한 | 〃 | 〃 |
| ref-a3 | 큰 점무늬 | `ref-a3.webp` (33KB) | `ref-a3.png` | 생성 | 〃 | 〃 큰 | 〃 | 〃 |
| ref-b1 | 곧은 줄무늬 | `ref-b1.webp` (61KB) | `ref-b1.png` | 생성 | 〃 | 〃 곧은 줄무늬 | 〃 | 〃 |
| ref-b2 | 물결 줄무늬 | `ref-b2.webp` (101KB) | `ref-b2.png` | 생성 | 〃 | 〃 물결 줄무늬 | 〃 | 〃 |
| ref-b3 | 끊긴 줄무늬 | `ref-b3.webp` (99KB) | `ref-b3.png` | 생성 | 〃 | 〃 끊긴 줄무늬 | 〃 | 〃 |
| ref-c1 | 가는 미로무늬 | `ref-c1.webp` (134KB) | `ref-c1.png` | 생성 | 〃 | 〃 가는 미로무늬 | 〃 | 〃 |
| ref-c2 | 굵은 미로무늬 | `ref-c2.webp` (57KB) | `ref-c2.png` | 생성 | 〃 | 〃 굵은 미로무늬 | 〃 | 〃 |
| ref-c3 | 고리 미로무늬 | `ref-c3.webp` (114KB) | `ref-c3.png` | 생성 | 〃 | 〃 고리 섞인 미로무늬 | 〃 | 〃 |
| ref-d1 | 부드러운 얼룩 | `ref-d1.webp` (24KB) | `ref-d1.png` | 생성 | 〃 | 〃 부드러운 얼룩무늬 | 〃 | 〃 |
| ref-d2 | 그물 얼룩 | `ref-d2.webp` (92KB) | `ref-d2.png` | 생성 | 〃 | 〃 그물 얼룩무늬 | 〃 | 〃 |
| ref-d3 | 잔점 얼룩 | `ref-d3.webp` (85KB) | `ref-d3.png` | 생성 | 〃 | 〃 잔점 섞인 얼룩무늬 | 〃 | 〃 |

- 프롬프트: `docs/image-guide-chatgpt.md` §3 고정문(한 글자도 바꾸지 않음) + §4 개별 문장 + 짧은 제약 문장(가상 표면 유지, 실존 종·문자·워터마크 금지).
- 모델: **Codex 내장 `image_gen`**. `PRODUCT.md`/`05`가 지정한 “image 2.5”는 이 환경에서 사용 가능 여부를 확인하지 못했고, **다른 모델로 조용히 대체하지 않는다**는 규칙에 따라 모델명을 여기에 그대로 기록한다. 파일명을 가이드와 동일하게 유지했으므로 사용자가 ChatGPT에서 만든 같은 이름의 파일로 언제든 교체할 수 있다.
- 배포본 규격: 640×640 WebP q80 (원본 1024² PNG는 `work/ref-source/`에 보존). 목표 “카드당 150KB 이하” 충족, 12장 합계 992KB.

## 4. 코드 참조 갱신

- `src/ui/refManifest.ts`의 파일명(`ref-a1.webp` … `ref-d3.webp`)을 그대로 사용했으므로 경로 수정이 필요 없었다.
- `refUrl()`은 `import.meta.env.BASE_URL`(빌드 시 `./`) 기준 → 빌드 산출물에서 `./ref/…` 상대 경로 확인.
- 빌드 검증: `dist/ref/`에 12장 복사됨, `npm run build` 성공.
- 런타임 검증: 비교 화면 도감 12칸 모두 실제 이미지 렌더(`naturalWidth 640`, 빈자리 0개), 확대 다이얼로그 열림·닫힘·캡션(“생성한 비교 이미지 — 실제 생물의 원인을 증명하지 않습니다.”) 확인.

## 5. 자산 추가가 드러낸 레이아웃 결함 (수정 완료)

이미지가 없을 때는 보이지 않던 결함이 실제 파일을 넣자 나타났다.

| 결함 | 원인 | 수정 |
|---|---|---|
| 375px 이하에서 문서 가로 넘침(최대 841px) | `.ref-card img`에 폭 제약이 없어 640px 원본 크기로 렌더 | `img { max-width: 100%; height: auto }` + `.ref-card img { width: 100%; object-fit: cover }` |
| 320px 비교 화면 27px 넘침 | 실행 선택 `<select>`가 줄어들지 못함 | `.compare-pick label { min-width: 0; flex: 1 1 220px }`, `.compare-pick select { width: 100%; min-width: 0 }` |

측정(수정 후, 실브라우저): 실험·비교·기록 세 화면 × 320/375/768/1280 = 12조합 모두 `scrollWidth === clientWidth`.

## 6. 사람이 확인해야 하는 항목 (pending)

- `docs/image-guide-chatgpt.md` §6 체크리스트: 문자·숫자·워터마크 없음, 실존 동물·식물 특징 없음, 조도·구도 일관, 강한 그림자 없음.
- **이번 세션은 이미지 육안 판독 수단이 없어(비전 도구 미가동) 위 항목을 통과로 주장하지 않는다.** 확대 다이얼로그와 도감에서 사람이 직접 확인해야 한다.
- 생성 이미지는 어떤 경우에도 계산 결과나 실제 생물 자료의 증거가 아니다.
