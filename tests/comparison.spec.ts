// 비교 판정 규칙: "한 변인만 바꾼 비교"가 아니면 그렇게 말해야 한다 (앱 원칙 2).
import { describe, expect, it } from 'vitest';
import { compareText, type ComparableRun } from '../src/ui/RunComparison';
import type { SnapshotStats } from '../src/engine/types';

const THUMB_SIZE = 8;

function snap(modelTime: number, meanV: number, varianceV: number, fill: number): SnapshotStats {
  return {
    modelTime,
    meanV,
    varianceV,
    minV: 0,
    maxV: fill,
    thumb: new Array(THUMB_SIZE * THUMB_SIZE).fill(fill),
    thumbSize: THUMB_SIZE,
  };
}

function makeRun(over: Partial<ComparableRun>): ComparableRun {
  return {
    id: 'run-a',
    label: '실행 1 (F=0.035 k=0.065 seed=7)',
    gridSize: 128,
    boundary: 'periodic',
    paramsText: 'F=0.035 k=0.065 seed=7',
    snapshots: [snap(0, 0.0100, 0.000100, 0.1), snap(3000, 0.0200, 0.000300, 0.4)],
    fullV: null,
    thumbSize: THUMB_SIZE,
    ...over,
  };
}

describe('비교 판정 규칙', () => {
  it('같은 실행을 양쪽에 놓으면 통제된 비교가 아님을 경고한다', () => {
    const run = makeRun({});
    const result = compareText(run, run);
    expect(result.warn).not.toBeNull();
    expect(result.warn).toContain('같은 실행');
    expect(result.verdict).toContain('아무것도 증명하지 않습니다');
  });

  it('조건이 같고 실행만 다르면 한 변인 비교가 아님을 경고한다', () => {
    const a = makeRun({ id: 'run-a' });
    const b = makeRun({ id: 'run-b', label: '실행 2 (F=0.035 k=0.065 seed=7)' });
    const result = compareText(a, b);
    expect(result.warn).not.toBeNull();
    expect(result.warn).toContain('조건(F·k·seed)이 같습니다');
  });

  it('F만 바꾼 두 실행은 경고 없이 측정 차이를 보고한다', () => {
    const a = makeRun({ id: 'run-a' });
    const b = makeRun({
      id: 'run-b',
      label: '실행 2 (F=0.039 k=0.065 seed=7)',
      paramsText: 'F=0.039 k=0.065 seed=7',
      snapshots: [snap(0, 0.0100, 0.000100, 0.1), snap(3000, 0.0500, 0.000900, 0.4)],
    });
    const result = compareText(a, b);
    expect(result.warn).toBeNull();
    expect(result.time).toBe(3000);
    expect(result.verdict).toContain('차이');
    expect(result.verdict).not.toContain('통제된 비교가 아닙니다');
  });

  it('겹치는 모형시간이 없으면 비교하지 않는다', () => {
    const a = makeRun({ id: 'run-a' });
    const b = makeRun({
      id: 'run-b',
      paramsText: 'F=0.039 k=0.065 seed=7',
      snapshots: [snap(0, 0.01, 0.0001, 0.1), snap(800, 0.03, 0.0005, 0.4)],
    });
    const result = compareText(a, b);
    expect(result.time).toBe(0);
    expect(compareText(makeRun({ id: 'x', snapshots: [snap(500, 0.02, 0.0002, 0.4)] }), b).time).toBeNull();
  });

  it('해상도가 다르면 결론 유보 경고를 함께 붙인다', () => {
    const a = makeRun({ id: 'run-a' });
    const b = makeRun({ id: 'run-b', gridSize: 64, paramsText: 'F=0.039 k=0.065 seed=7' });
    const result = compareText(a, b);
    expect(result.warn).toContain('해상도');
  });
});
