// 5점 라플라시안 (주기 경계). 렌더러·DOM 의존 없음.

/** out[i] = (좌+우+상+하−4·중앙) / dx² */
export function laplacianPeriodic(
  field: Float32Array,
  n: number,
  dx: number,
  out: Float32Array,
): void {
  const inv = 1 / (dx * dx);
  for (let y = 0; y < n; y++) {
    const up = ((y - 1 + n) % n) * n;
    const mid = y * n;
    const down = ((y + 1) % n) * n;
    for (let x = 0; x < n; x++) {
      const left = mid + ((x - 1 + n) % n);
      const center = mid + x;
      const right = mid + ((x + 1) % n);
      out[center] =
        ((field[left] ?? 0) + (field[right] ?? 0) + (field[up + x] ?? 0) + (field[down + x] ?? 0) -
          4 * (field[center] ?? 0)) *
        inv;
    }
  }
}
