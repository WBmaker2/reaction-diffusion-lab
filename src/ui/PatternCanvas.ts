// 고정 범례: 모든 실행이 같은 값→같은 색. 실행별 자동 재색칠 금지.
// CSS의 .legend-bar 그라디언트와 같은 정지점이다.
export const LEGEND_MIN = 0;
export const LEGEND_MAX = 1;

const STOPS: Array<[number, [number, number, number]]> = [
  [0.0, [6, 17, 15]],
  [0.35, [14, 124, 123]],
  [0.65, [127, 209, 174]],
  [1.0, [244, 255, 233]],
];

const LUT = buildLut();

function buildLut(): Uint8ClampedArray {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 255;
    let a = STOPS[0]!;
    let b = STOPS[STOPS.length - 1]!;
    for (let s = 0; s < STOPS.length - 1; s++) {
      if (t >= STOPS[s]![0] && t <= STOPS[s + 1]![0]) {
        a = STOPS[s]!;
        b = STOPS[s + 1]!;
        break;
      }
    }
    const span = b[0] - a[0] || 1;
    const f = (t - a[0]) / span;
    lut[i * 3] = Math.round(a[1][0] + (b[1][0] - a[1][0]) * f);
    lut[i * 3 + 1] = Math.round(a[1][1] + (b[1][1] - a[1][1]) * f);
    lut[i * 3 + 2] = Math.round(a[1][2] + (b[1][2] - a[1][2]) * f);
  }
  return lut;
}

/** 표시용 정규화 (계산값은 자르지 않고, 화면에만 고정 스케일 적용) */
export function colorFor(value: number): [number, number, number] {
  const t = Math.min(1, Math.max(0, (value - LEGEND_MIN) / (LEGEND_MAX - LEGEND_MIN)));
  const i = Math.round(t * 255) * 3;
  return [LUT[i]!, LUT[i + 1]!, LUT[i + 2]!];
}

/** 필드를 캔버스에 그린다. field는 row-major n×n. */
export function drawField(
  canvas: HTMLCanvasElement,
  field: ArrayLike<number>,
  n: number,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const img = ctx.createImageData(n, n);
  for (let i = 0; i < n * n; i++) {
    const [r, g, b] = colorFor(field[i] ?? 0);
    img.data[i * 4] = r;
    img.data[i * 4 + 1] = g;
    img.data[i * 4 + 2] = b;
    img.data[i * 4 + 3] = 255;
  }
  const off = document.createElement('canvas');
  off.width = n;
  off.height = n;
  off.getContext('2d')!.putImageData(img, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
}

/** v>threshold 연결요소(4-이웃) 개수 — '영역 개수' 측정 */
export function countRegions(field: ArrayLike<number>, n: number, threshold = 0.3): number {
  const seen = new Uint8Array(n * n);
  let regions = 0;
  const stack: number[] = [];
  for (let i = 0; i < n * n; i++) {
    if (seen[i] || (field[i] ?? 0) <= threshold) continue;
    regions += 1;
    stack.push(i);
    seen[i] = 1;
    while (stack.length > 0) {
      const cur = stack.pop()!;
      const x = cur % n;
      const y = Math.floor(cur / n);
      const nb = [
        y * n + ((x + 1) % n),
        y * n + ((x - 1 + n) % n),
        ((y + 1) % n) * n + x,
        ((y - 1 + n) % n) * n + x,
      ];
      for (const j of nb) {
        if (!seen[j] && (field[j] ?? 0) > threshold) {
          seen[j] = 1;
          stack.push(j);
        }
      }
    }
  }
  return regions;
}
