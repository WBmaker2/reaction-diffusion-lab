// 모델 검증: 균일 유지·질량 보존·seed 재현·dt 수렴 (완료 판정의 근거)
import { describe, expect, it } from 'vitest';
import {
  createInitial,
  createScratch,
  createUniform,
  statsOf,
  stepDiffusionOnly,
  stepGrayScott,
} from '../src/engine/grayScott';
import { checkParams } from '../src/engine/stability';
import type { RDParameters } from '../src/engine/types';

const BASE: RDParameters = {
  gridSize: 32, dx: 1, dt: 0.2, Du: 0.16, Dv: 0.08,
  F: 0.035, k: 0.065, boundary: 'periodic', maxTime: 8, seed: 7, jitter: true,
};

function run(p: RDParameters, steps: number) {
  const f = createInitial(p);
  const s = createScratch(p.gridSize);
  for (let i = 0; i < steps; i++) stepGrayScott(f, p, s);
  return f;
}

describe('gray-scott 교육용 모형', () => {
  it('균일 상태 u=1,v=0을 정확히 유지한다', () => {
    const f = createUniform(32);
    const s = createScratch(32);
    for (let i = 0; i < 50; i++) stepGrayScott(f, BASE, s);
    for (let i = 0; i < f.u.length; i++) {
      expect(f.u[i]).toBeCloseTo(1, 10);
      expect(f.v[i]).toBeCloseTo(0, 10);
    }
  });

  it('순수 확산(주기 경계)에서 총량을 보존한다', () => {
    const f = createInitial({ ...BASE, jitter: true });
    const s = createScratch(BASE.gridSize);
    const before = statsOf(f.v).sum + statsOf(f.u).sum;
    for (let i = 0; i < 100; i++) stepDiffusionOnly(f, BASE, s);
    const after = statsOf(f.v).sum + statsOf(f.u).sum;
    expect(Math.abs(after - before) / Math.max(1, Math.abs(before))).toBeLessThan(1e-5);
  });

  it('동일 seed는 동일 결과를 재현한다', () => {
    const a = run(BASE, 50);
    const b = run({ ...BASE }, 50);
    expect(a.v).toEqual(b.v);
    expect(a.u).toEqual(b.u);
  });

  it('Δt를 반으로 줄이면 짧은 시간 해에 수렴한다', () => {
    const ref = run({ ...BASE, dt: 0.05 }, 160); // 모형시간 8
    const coarse = run({ ...BASE, dt: 0.2 }, 40);
    const fine = run({ ...BASE, dt: 0.1 }, 80);
    const dist = (x: Float32Array, y: Float32Array) => {
      let acc = 0;
      for (let i = 0; i < x.length; i++) acc += (x[i]! - y[i]!) ** 2;
      return Math.sqrt(acc / x.length);
    };
    expect(dist(fine.v, ref.v)).toBeLessThan(dist(coarse.v, ref.v));
  });

  it('문서 초기조건이 기준 파라미터에서 소멸하지 않는다 (회귀)', () => {
    const end = run({ ...BASE, gridSize: 64 }, 5000);
    const st = statsOf(end.v);
    expect(st.mean).toBeGreaterThan(0.005);
    expect(st.max).toBeGreaterThan(0.2);
  });

  it('일시정지·재개가 연속 실행과 같은 결과를 낸다 (청크 경계 무관)', () => {
    const p = { ...BASE, gridSize: 32 };
    // 연속 60스텝
    const straight = run(p, 60);
    // 20+20+20 끊어 가기 (필드 복사로 재개 흉내)
    const f = createInitial(p);
    const s = createScratch(p.gridSize);
    for (let chunk = 0; chunk < 3; chunk++) {
      const paused = { u: Float32Array.from(f.u), v: Float32Array.from(f.v) };
      f.u.set(paused.u);
      f.v.set(paused.v);
      for (let i = 0; i < 20; i++) stepGrayScott(f, p, s);
    }
    expect(f.v).toEqual(straight.v);
    expect(f.u).toEqual(straight.u);
  });

  it('순수 확산 안정 조건을 확인한다', () => {
    expect(checkParams(BASE).ok).toBe(true);
    expect(checkParams({ ...BASE, dt: 2 }).diffusionOk).toBe(false);
  });
});
