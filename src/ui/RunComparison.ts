// 두 실행의 동일 시점 비교. 조건이 다르면 비교 주의를 붙인다.
// 문장 만들기(compareText)와 캔버스 그리기(compare)를 분리해 문장 규칙을 테스트할 수 있게 한다.
import { countRegions, drawField } from './PatternCanvas';
import type { RunRecord, SnapshotStats } from '../engine/types';

export interface ComparableRun {
  id: string;
  label: string;
  gridSize: number;
  boundary: string;
  paramsText: string;
  snapshots: SnapshotStats[];
  /** 전체 해상도 (없으면 썸네일로 근사) */
  fullV: Float32Array | null;
  thumbSize: number;
}

export function toComparable(r: RunRecord): ComparableRun {
  return {
    id: r.id,
    label: r.label,
    gridSize: r.gridSize,
    boundary: r.params.boundary,
    paramsText: `F=${r.params.F.toFixed(3)} k=${r.params.k.toFixed(3)} seed=${r.params.seed}`,
    snapshots: r.snapshots,
    fullV: r.fullV,
    thumbSize: r.snapshots[0]?.thumbSize ?? 64,
  };
}

export function commonTimes(a: ComparableRun, b: ComparableRun): number[] {
  const bs = new Set(b.snapshots.map((s) => s.modelTime));
  return a.snapshots.map((s) => s.modelTime).filter((t) => bs.has(t));
}

function latestCommon(a: ComparableRun, b: ComparableRun): number | null {
  const c = commonTimes(a, b);
  return c.length > 0 ? c[c.length - 1]! : null;
}

function snapAt(run: ComparableRun, t: number): SnapshotStats | undefined {
  return run.snapshots.find((s) => s.modelTime === t);
}

function regionsOf(run: ComparableRun, t: number): { count: number; approx: boolean } {
  const s = snapAt(run, t);
  if (!s) return { count: 0, approx: true };
  if (run.fullV && t === run.snapshots[run.snapshots.length - 1]?.modelTime) {
    return { count: countRegions(run.fullV, run.gridSize), approx: false };
  }
  return { count: countRegions(s.thumb, s.thumbSize), approx: true };
}

export interface CompareResult {
  warn: string | null;
  time: number | null;
  verdict: string;
}

/** 통제된 비교인지 판정한다. 같은 실행이나 같은 조건이면 비교가 아니다. */
function controlWarning(a: ComparableRun, b: ComparableRun): string | null {
  if (a.id === b.id) {
    return '비교 주의: 왼쪽과 오른쪽이 같은 실행입니다. 통제된 비교가 아닙니다 — 조건 하나만 바꾼 두 번째 실행을 만들어 나란히 놓으세요.';
  }
  if (a.paramsText === b.paramsText) {
    return '비교 주의: 두 실행의 조건(F·k·seed)이 같습니다. 시작 잡음이 달라도 “한 변인만 바꾼 비교”가 아닙니다.';
  }
  return null;
}

/** 캔버스 없이 비교 문장만 만든다 (순수 함수). */
export function compareText(a: ComparableRun, b: ComparableRun): CompareResult {
  const sameGrid = a.gridSize === b.gridSize;
  const sameBoundary = a.boundary === b.boundary;
  const controlled = a.id !== b.id && a.paramsText !== b.paramsText;
  const notes: string[] = [];
  const control = controlWarning(a, b);
  if (control) notes.push(control);
  if (!sameGrid || !sameBoundary) {
    notes.push(
      `비교 주의: 해상도(${a.gridSize} vs ${b.gridSize})나 경계(${a.boundary} vs ${b.boundary})가 다릅니다. 나란히는 보여주되 결론은 유보하세요.`,
    );
  }
  const warn = notes.length > 0 ? notes.join(' ') : null;
  const t = latestCommon(a, b);
  if (t === null) {
    return {
      warn: warn ?? '비교 주의: 두 실행에 겹치는 모형시간이 없습니다. 같은 시간까지 돌린 뒤 비교하세요.',
      time: null,
      verdict: '겹치는 모형시간이 없어 비교할 수 없습니다.',
    };
  }
  const sa = snapAt(a, t)!;
  const sb = snapAt(b, t)!;
  const ra = regionsOf(a, t);
  const rb = regionsOf(b, t);
  const dMean = Math.abs(sa.meanV - sb.meanV);
  const dVar = Math.abs(sa.varianceV - sb.varianceV);
  const sameLook = dMean < 0.005 && dVar < 0.0002 && ra.count === rb.count;
  const measured =
    `모형시간 ${t}: 왼쪽 평균 ${sa.meanV.toFixed(4)}·분산 ${sa.varianceV.toFixed(6)}·영역 ${ra.count}개${ra.approx ? '(썸네일 근사)' : ''} / ` +
    `오른쪽 평균 ${sb.meanV.toFixed(4)}·분산 ${sb.varianceV.toFixed(6)}·영역 ${rb.count}개${rb.approx ? '(썸네일 근사)' : ''}. `;
  const closing = controlled
    ? sameLook
      ? '눈에도 수치에도 같아 보입니다. 그래도 seed·조건 기록을 확인하세요.'
      : `차이 — 평균 Δ${dMean.toFixed(4)}, 분산 Δ${dVar.toFixed(6)}, 영역 ${ra.count}→${rb.count}개. “같아 보임”과 측정은 다를 수 있습니다.`
    : sameLook
      ? '같은 실행(또는 같은 조건)이라 “같아 보임”은 아무것도 증명하지 않습니다. 바꾼 변인을 하나 정해 다시 비교하세요.'
      : `차이 — 평균 Δ${dMean.toFixed(4)}, 분산 Δ${dVar.toFixed(6)}, 영역 ${ra.count}→${rb.count}개. 다만 같은 실행·같은 조건이므로 통제된 비교가 아닙니다.`;
  return { warn, time: t, verdict: measured + closing };
}

/** 비교 문장 + 두 캔버스 그리기. 색만으로 말하지 않고 수치·영역 개수를 함께 준다. */
export function compare(
  a: ComparableRun,
  b: ComparableRun,
  canvasA: HTMLCanvasElement,
  canvasB: HTMLCanvasElement,
): CompareResult {
  const result = compareText(a, b);
  if (result.time !== null) {
    const sa = snapAt(a, result.time);
    const sb = snapAt(b, result.time);
    if (sa) drawField(canvasA, sa.thumb, sa.thumbSize);
    if (sb) drawField(canvasB, sb.thumb, sb.thumbSize);
  }
  return result;
}
