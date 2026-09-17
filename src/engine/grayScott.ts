// Gray–Scott 교육용 모형 (명시적 Euler). 값 자르기 없음 — 이탈은 상태로 보고한다.
import { laplacianPeriodic } from './laplacian';
import { hashSeed, mulberry32 } from './rng';
import { TOLERANCE, type RDParameters } from './types';

export interface Fields {
  u: Float32Array;
  v: Float32Array;
}

/** 초기 조건: u=1,v=0, 중앙 10×10은 u=0.5,v=0.5 (+선택적 seed 교란).
 * v=0.5 근거: 엔진 검증(2026-09-15)에서 v=0.25는 모형시간 ~200에 완전 소멸,
 * 0.5/0.9/1.0은 동일하게 생존(64² 5000스텝, 4개 영역) — 설계 문서 05 §5 참조. */
export function createInitial(p: RDParameters): Fields {
  const n = p.gridSize;
  const u = new Float32Array(n * n).fill(1);
  const v = new Float32Array(n * n).fill(0);
  const half = 5;
  const c = Math.floor(n / 2);
  for (let y = c - half; y < c + half; y++) {
    for (let x = c - half; x < c + half; x++) {
      const i = y * n + x;
      u[i] = 0.5;
      v[i] = 0.5;
    }
  }
  if (p.jitter) {
    const rand = mulberry32(hashSeed(p.seed, 0x51ab));
    for (let i = 0; i < u.length; i++) {
      u[i] = (u[i] ?? 0) + (rand() - 0.5) * 0.02;
      v[i] = (v[i] ?? 0) + (rand() - 0.5) * 0.02;
    }
  }
  return { u, v };
}

/** 균일 상태 u=1,v=0 (검증용) */
export function createUniform(n: number): Fields {
  return { u: new Float32Array(n * n).fill(1), v: new Float32Array(n * n).fill(0) };
}

export interface Scratch {
  lu: Float32Array;
  lv: Float32Array;
  nextU: Float32Array;
  nextV: Float32Array;
}

export function createScratch(n: number): Scratch {
  return {
    lu: new Float32Array(n * n),
    lv: new Float32Array(n * n),
    nextU: new Float32Array(n * n),
    nextV: new Float32Array(n * n),
  };
}

/** 한 스텝 전진. 경계·클램프 없음. 호출자가 checkBounds로 판정한다. */
export function stepGrayScott(f: Fields, p: RDParameters, s: Scratch): void {
  const n = p.gridSize;
  laplacianPeriodic(f.u, n, p.dx, s.lu);
  laplacianPeriodic(f.v, n, p.dx, s.lv);
  const { Du, Dv, F, k, dt } = p;
  for (let i = 0; i < f.u.length; i++) {
    const u = f.u[i]!;
    const v = f.v[i]!;
    const uvv = u * v * v;
    s.nextU[i] = u + dt * (Du * s.lu[i]! - uvv + F * (1 - u));
    s.nextV[i] = v + dt * (Dv * s.lv[i]! + uvv - (F + k) * v);
  }
  f.u.set(s.nextU);
  f.v.set(s.nextV);
}

/** 순수 확산 한 스텝 (반응항 제거, 질량 보존 검증용) */
export function stepDiffusionOnly(f: Fields, p: RDParameters, s: Scratch): void {
  const n = p.gridSize;
  laplacianPeriodic(f.u, n, p.dx, s.lu);
  laplacianPeriodic(f.v, n, p.dx, s.lv);
  const { Du, Dv, dt } = p;
  for (let i = 0; i < f.u.length; i++) {
    s.nextU[i] = f.u[i]! + dt * Du * s.lu[i]!;
    s.nextV[i] = f.v[i]! + dt * Dv * s.lv[i]!;
  }
  f.u.set(s.nextU);
  f.v.set(s.nextV);
}

export interface FieldStats {
  mean: number;
  variance: number;
  min: number;
  max: number;
  sum: number;
}

export function statsOf(field: Float32Array): FieldStats {
  let sum = 0;
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < field.length; i++) {
    const x = field[i]!;
    sum += x;
    if (x < min) min = x;
    if (x > max) max = x;
  }
  const mean = sum / field.length;
  let acc = 0;
  for (let i = 0; i < field.length; i++) {
    const d = field[i]! - mean;
    acc += d * d;
  }
  return { mean, variance: acc / field.length, min, max, sum };
}

/** 허용 밴드 밖 값이 하나라도 있으면 true (무조건 자르지 않음) */
export function outOfTolerance(field: Float32Array): boolean {
  for (let i = 0; i < field.length; i++) {
    const x = field[i]!;
    if (!Number.isFinite(x) || x < TOLERANCE.LOWER || x > TOLERANCE.UPPER) return true;
  }
  return false;
}

/** 표시용 다운샘플 (평균 풀링, row-major) */
export function downsample(field: Float32Array, n: number, m: number): number[] {
  const out: number[] = new Array(m * m);
  const block = n / m;
  for (let by = 0; by < m; by++) {
    for (let bx = 0; bx < m; bx++) {
      let acc = 0;
      let count = 0;
      for (let y = Math.floor(by * block); y < Math.floor((by + 1) * block); y++) {
        for (let x = Math.floor(bx * block); x < Math.floor((bx + 1) * block); x++) {
          acc += field[y * n + x]!;
          count++;
        }
      }
      out[by * m + bx] = acc / Math.max(1, count);
    }
  }
  return out;
}
