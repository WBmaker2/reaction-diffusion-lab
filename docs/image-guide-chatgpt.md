# ChatGPT 이미지 가이드 — 자연 무늬 참고 도감 12장

작성일: 2026-09-15. 대상: ChatGPT에서 이미지를 직접 만드는 사용자.
앱 코드는 이미 **빈자리(플레이스홀더)** 상태로 들어있습니다. 아래 순서대로 12장을 만들고 `public/ref/`에 넣은 뒤 빌드만 다시 하면 도감이 완성됩니다.

> 핵심 원칙 (설계 문서 05 §8·공통 원칙 §5에서 그대로 가져옴)
>
> - **계산 결과는 이미지 모델로 만들지 않는다.** 이 12장은 어디까지나 “자연 무늬와 비슷하게 생긴 가상 참고 그림”이다.
> - 가상 자료와 실제 관측 자료를 구분한다. 실존 종의 과학 표본처럼 쓰지 않는다.
> - 문자·수치·기호는 생성 이미지에 맡기지 않는다. 라벨은 앱이 별도 레이어로 붙인다.
> - 무늬와 생물 사이의 인과를 주장하는 문구를 이미지 안팎에 넣지 않는다.

## 1. 이미지가 들어가는 자리

- **위치**: 비교 화면(`비교대`) 맨 아래 **“자연 무늬 참고 도감”** 트레이. 12칸 격자.
- **역할**: 수업 5단계 중 마지막(“같아 보임과 측정의 차이”)에서 계산 지도와 나란히 놓고 “닮았지만 원인이 같다고 할 수 없다”를 보여주는 재료.
- **표시 방식**: 클릭하면 크게 보기 + 고정 문구 — “생성한 비교 이미지 — 실제 생물의 원인을 증명하지 않습니다.”
- 이미지 파일이 아직 없으면 칸에 **“준비 중”**이라고 표시되고 앱은 정상 동작합니다.

## 2. 12장 목록 (4계열 × 3종)

계산 지도의 패턴 계열(점·줄·미로·얼룩)에 맞춘 가상 표면 4계열이다. **같은 계열 3장은 구도·조명을 고정**하고 밀도·크기만 바꾼다.

| # | 파일명 | 계열 | 내용 |
|---|---|---|---|
| 1 | `ref-a1.webp` | 점 | 성긴 점무늬 (점 사이가 넓음) |
| 2 | `ref-a2.webp` | 점 | 조밀한 점무늬 |
| 3 | `ref-a3.webp` | 점 | 큰 점무늬 (점은 크고 개수는 적음) |
| 4 | `ref-b1.webp` | 줄 | 곧은 줄무늬 |
| 5 | `ref-b2.webp` | 줄 | 물결 줄무늬 |
| 6 | `ref-b3.webp` | 줄 | 끊긴 줄무늬 |
| 7 | `ref-c1.webp` | 미로 | 가는 미로무늬 |
| 8 | `ref-c2.webp` | 미로 | 굵은 미로무늬 |
| 9 | `ref-c3.webp` | 미로 | 고리 섞인 미로무늬 |
| 10 | `ref-d1.webp` | 얼룩 | 부드러운 얼룩무늬 |
| 11 | `ref-d2.webp` | 얼룩 | 그물 얼룩무늬 |
| 12 | `ref-d3.webp` | 얼룩 | 잔점 섞인 얼룩무늬 |

## 3. 공통 스타일 고정문 (12장 모두 맨 앞에 붙이기)

일관성을 위해 아래 고정문을 **한 글자도 바꾸지 말고** 매 프롬프트 맨 앞에 붙이세요.

```
Flat macro view of an imaginary virtual organism surface, educational reference illustration, matte paper texture, muted ink illustration on warm paper white, even flat lighting, no shadows, no background objects, no text, no letters, no numbers, no watermark, square composition.
```

> 왜 가상인가: 실존 동물을 그리면 “과학 표본”으로 오해됩니다. 반드시 상상의 가상 생물 표면으로 만드세요.
> 왜 종이 질감인가: 계산 지도(틸 발광 화면)와 **재질로 구분**되기 위해서입니다. 닮음과 측정이 다른 매체임을 눈으로 알게 합니다.

## 4. 복사-붙여넣기 프롬프트 12개

“고정문 + 아래 한 줄”을 합쳐 입력하세요. `no text` 계열 금지어는 고정문에 있으므로 반복하지 않아도 됩니다.

1. `ref-a1` — `Sparse pattern of small round dots, evenly spaced, lots of empty surface between dots.`
2. `ref-a2` — `Dense pattern of small round dots, tightly packed in all directions.`
3. `ref-a3` — `Pattern of a few large round blotches, similar sizes, repeating at regular intervals.`
4. `ref-b1` — `Pattern of straight parallel stripes of equal width.`
5. `ref-b2` — `Pattern of gently wavy parallel stripes of equal width.`
6. `ref-b3` — `Pattern of short broken stripe segments, roughly aligned in one direction.`
7. `ref-c1` — `Fine maze-like labyrinth pattern of thin winding lines.`
8. `ref-c2` — `Bold maze-like labyrinth pattern of thick winding bands.`
9. `ref-c3` — `Labyrinth pattern mixed with small ring shapes.`
10. `ref-d1` — `Soft irregular blotches with blurry edges, scattered loosely.`
11. `ref-d2` — `Net-like reticulated pattern of connected irregular patches.`
12. `ref-d3` — `Irregular blotches mixed with fine speckles between them.`

## 5. 저장·압축·삽입 (만든 뒤 할 일)

1. 12장을 정사각형으로 저장합니다 (권장: 원본 1024×1024).
2. WebP로 변환합니다 (카드당 150KB 이하 목표). 이 저장소에 변환 도구가 있습니다:
   ```bash
   cwebp -q 80 ref-a1.png -o public/ref/ref-a1.webp
   ```
   12장 일괄 (bash):
   ```bash
   for f in ref-a1 ref-a2 ref-a3 ref-b1 ref-b2 ref-b3 ref-c1 ref-c2 ref-c3 ref-d1 ref-d2 ref-d3; do
     cwebp -q 80 "$f.png" -o "public/ref/$f.webp"
   done
   ls -la public/ref/
   ```
3. 파일명이 위 표와 **정확히** 일치하는지 확인합니다 (`ref-a1.webp` … `ref-d3.webp`). 앱은 이 이름으로 찾아갑니다.
4. 다시 빌드하고 비교 화면 맨 아래를 확인합니다:
   ```bash
   npm run build && npm run preview
   ```

## 6. 검수 체크리스트 (넣기 전 눈으로 확인)

- [ ] 12장이 같은 구도·같은 조명·같은 종이 질감인가 (어긋난 장은 제외).
- [ ] 강한 그림자·입체 음영이 패턴 비교를 방해하지 않는가 (있으면 제외).
- [ ] 글자·숫자·워터마크가 박혀 있지 않은가 (있으면 재생성, 3회 실패 시 중단하고 협의).
- [ ] 실존 동물·식물로 보이는 종 특징(눈·다리·잎맥 등)이 섞여 있지 않은가.
- [ ] “이 동물이 ~때문에 이런 무늬” 같은 인과 문구를 연상시키는 요소가 없는가.
- [ ] 앱 화면에서 계산 지도와 나란히 놓고 봐도 **다른 매체**로 읽히는가.

## 7. 자산 레코드 (기록용, 공통 원칙 §5 양식)

| id | purpose | modelUsed | alt (앱 표시) | dimensions | licenseNote | reviewStatus |
|---|---|---|---|---|---|---|
| ref-a1 | 점무늬 성김 참고 | (사용한 모델명 기입) | 가상 생물 표면의 성긴 점무늬 참고 그림 | 1024×1024 WebP | 생성 비교 이미지·교육용 | pending |
| ref-a2 | 점무늬 조밀 참고 | 〃 | 가상 생물 표면의 조밀한 점무늬 참고 그림 | 〃 | 〃 | pending |
| ref-a3 | 큰 점무늬 참고 | 〃 | 가상 생물 표면의 큰 점무늬 참고 그림 | 〃 | 〃 | pending |
| ref-b1 | 곧은 줄무늬 참고 | 〃 | 가상 생물 표면의 곧은 줄무늬 참고 그림 | 〃 | 〃 | pending |
| ref-b2 | 물결 줄무늬 참고 | 〃 | 가상 생물 표면의 물결 줄무늬 참고 그림 | 〃 | 〃 | pending |
| ref-b3 | 끊긴 줄무늬 참고 | 〃 | 가상 생물 표면의 끊긴 줄무늬 참고 그림 | 〃 | 〃 | pending |
| ref-c1 | 가는 미로무늬 참고 | 〃 | 가상 생물 표면의 가는 미로무늬 참고 그림 | 〃 | 〃 | pending |
| ref-c2 | 굵은 미로무늬 참고 | 〃 | 가상 생물 표면의 굵은 미로무늬 참고 그림 | 〃 | 〃 | pending |
| ref-c3 | 고리 미로무늬 참고 | 〃 | 가상 생물 표면의 고리 섞인 미로무늬 참고 그림 | 〃 | 〃 | pending |
| ref-d1 | 얼룩무늬 참고 | 〃 | 가상 생물 표면의 부드러운 얼룩무늬 참고 그림 | 〃 | 〃 | pending |
| ref-d2 | 그물 얼룩 참고 | 〃 | 가상 생물 표면의 그물 얼룩무늬 참고 그림 | 〃 | 〃 | pending |
| ref-d3 | 잔점 얼룩 참고 | 〃 | 가상 생물 표면의 잔점 섞인 얼룩무늬 참고 그림 | 〃 | 〃 | pending |

검수가 끝난 장은 `reviewStatus`를 `approved`로 바꾸고, 앱에 넣은 날짜를 `docs/stage-d-release.md`에 기록합니다.
