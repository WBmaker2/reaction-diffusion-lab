// 비교대: 두 실행을 같은 모형시간에 나란히 놓고, 통제된 비교인지 함께 말한다.
import { compare, toComparable, type ComparableRun } from './RunComparison';
import { renderReferenceGallery } from './referenceGallery';
import { loadRecords } from './store';
import { $, getPrediction, store } from './appState';
import { onScreenEnter } from './screenNav';

function allComparables(): ComparableRun[] {
  const fromMemory = store.sessions.map((s) =>
    toComparable(s.toRunRecord(getPrediction(s), '')),
  );
  const stored = loadRecords().map((r, i) => ({
    id: `stored-${i}`,
    label: `${r.label} (저장됨)`,
    gridSize: r.parameters.gridSize,
    boundary: r.parameters.boundary,
    paramsText: `F=${r.parameters.F.toFixed(3)} k=${r.parameters.k.toFixed(3)} seed=${r.parameters.seed}`,
    snapshots: r.observations,
    fullV: null,
    thumbSize: r.observations[0]?.thumbSize ?? 64,
  }));
  return [...fromMemory, ...stored];
}

function runCompare(): void {
  const list = allComparables();
  const a = list.find((r) => r.id === ($('runASelect') as HTMLSelectElement).value);
  const b = list.find((r) => r.id === ($('runBSelect') as HTMLSelectElement).value);
  if (!a || !b) return;
  const result = compare(
    a,
    b,
    $('compareCanvasA') as HTMLCanvasElement,
    $('compareCanvasB') as HTMLCanvasElement,
  );
  ($('capA') as HTMLElement).textContent = `왼쪽 — ${a.label}`;
  ($('capB') as HTMLElement).textContent = `오른쪽 — ${b.label}`;
  const warn = $('compareWarn');
  warn.hidden = result.warn === null;
  warn.textContent = result.warn ?? '';
  ($('compareVerdict') as HTMLElement).textContent = result.verdict;
  const la = a.snapshots[a.snapshots.length - 1];
  const lb = b.snapshots[b.snapshots.length - 1];
  ($('statsA') as HTMLElement).textContent = la
    ? `평균 ${la.meanV.toFixed(4)} · 분산 ${la.varianceV.toFixed(6)}`
    : '–';
  ($('statsB') as HTMLElement).textContent = lb
    ? `평균 ${lb.meanV.toFixed(4)} · 분산 ${lb.varianceV.toFixed(6)}`
    : '–';
}

/** 실행 목록을 채운다. 실행이 2개 이상이면 기본 선택을 서로 다르게 잡는다. */
export function refreshCompareOptions(): void {
  const list = allComparables();
  const selA = $('runASelect') as HTMLSelectElement;
  const selB = $('runBSelect') as HTMLSelectElement;
  const keepA = selA.value;
  const keepB = selB.value;
  selA.innerHTML = '';
  selB.innerHTML = '';
  if (list.length === 0) {
    for (const sel of [selA, selB]) {
      const o = document.createElement('option');
      o.value = '';
      o.textContent = '실행 없음 — 먼저 실험을 돌리세요';
      sel.appendChild(o);
    }
    return;
  }
  for (const r of list) {
    for (const sel of [selA, selB]) {
      const o = document.createElement('option');
      o.value = r.id;
      o.textContent = r.label;
      sel.appendChild(o);
    }
  }
  const fallbackA = list[0]?.id ?? '';
  const valueA = list.some((r) => r.id === keepA) ? keepA : fallbackA;
  selA.value = valueA;
  const differentFromA = list.find((r) => r.id !== valueA)?.id ?? valueA;
  const keepBUsable = list.some((r) => r.id === keepB) && keepB !== valueA;
  selB.value = keepBUsable ? keepB : differentFromA;
}

export function bindCompare(): void {
  onScreenEnter('compare', () => {
    refreshCompareOptions();
    renderReferenceGallery($('refGallery'));
  });
  $('compareBtn').addEventListener('click', runCompare);
}
