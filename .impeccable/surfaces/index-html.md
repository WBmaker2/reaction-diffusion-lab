---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: reaction-diffusion-lab P0 (index.html)

Scope: 예측→실험→조건→비교→기록 단일 Operate 랩. P0 CPU 엔진만.
Mode: Operate (방문자는 과제를 완수한다).
Audience: 교실 주도 25분+5분 수업의 중·고등학생과 교사.
Job/Action: F 하나만 바꾼 두 실행을 동일 초기·동일 모형시간에 비교하고 기록을 복원한다.
Proof/Content: Gray–Scott 128×128 CPU 계산의 농도 지도(Canvas), 고정 범례, 모형시간 0/500/1000/3000 스냅샷, 평균/분산/범위 수치표, seed 재현 로그.
Constraints: 밝은 한국어 UI 고정. 고정 범례(실행별 자동 재색칠 금지). 계산 상태와 생물학적 해석 분리. 첫 화면 질문 1개+시작 1개. gi-pulse는 새 실행·비교에만. reduced-motion 정지 기본. 320/360/768/1280 넘침 없음. VoiceOver/TTS 제외.

Chosen direction: 법랑 실험대 (에나멜 벤치 + 계측기 패널).
Memorable moment: 시작 한 번에 128×128 필드가 현상 트레이처럼 떠오르고, 모형시간 체이스가 스냅샷을 쓸고 지나간다.
Unresolved: 배포 하위경로, 목표기기 성능예산 실측, image 2.5 12장 제작(계산무늬 제외).

## Direction contract

THESIS: 이 화면은 계측기가 아니라 현상 트레이를 소유한다. 무늬는 슬라이더 값이 아니라 시간 속에서 떠오르는 사건이다. 카테고리 기본값인 좌측 슬라이더+우측 캔버스 대시보드를 거부하고, 에나멜 트레이가 지도를 고정된 자리에서 품게 한다.
OWN-WORLD: 법랑 화이트 그라운드, 잉크 블랙 계측 타이포, 살아있는 틸 1색이 30% 이하로 지도에만 헌신한다. 앰버는 불안정, 레드는 파괴에만. 둥근 트레이(12–16px), 계측기 다이얼, 탐구노트 스트립, 떼어내는 로그 슬립. 그림자는 오프셋+블러 한 번만.
STORY: 방문자는 작은 얼룩이 사라질지 남을지 예언하고, 기준 실행을 돌리고, F만 바꾼 쌍둥이를 같은 시간에 나란히 놓고, 수치로 다름을 말하고, seed 한 줄로 그날을 복원한다. 닮음은 증명이 아님을 끝까지 라벨한다.
FIRST VIEWPORT: 상단에 질문 한 줄과 시작 버튼(유일한 gi-pulse). 하단은 좌측 고정 트레이 속 농도 지도(고정 범례 동반), 우측 계측 컬럼(F/k 숫자+버튼, seed, 모형시간 타뷸러 read-out, 실행/일시정지/한 단계). 예언 스탬프 행이 받친다. 데스크톱 나란히, 390px은 지도→조건→실행→결과 적층.
FORM: 7개 grounded 후보 중 6번째(법랑 실험대+계측기). seed key 04f90c27. 상위는 탐구노트였으나 라이브 상태를 품지 못해 픽 카드로 남겼다. 드럼머신·성도는 경쟁, 나머지는 기각 후 기율만 이식.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Raises (donor → kept discipline):
- dither-field → 고정된 자리: 지도/조건/기록 영역은 절대 이동하지 않는다.
- void-queue → 상태는 부양과 라벨: 박스 색이 아니라 명도단+문자로 순위를 말한다.
- miura → 한 번에 펼침: 시작 한 번이 전체 필드를 배치한다.
- tensegrity → 네 상태의 분리: ready/running/paused/불안정을 모양+문자로 구분한다.
