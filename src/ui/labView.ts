// 실험 화면: 조건 입력·실행 제어·농도 지도·스냅샷·수치표.
import { checkParams } from '../engine/stability';
import { Session } from '../engine/runner';
import { downsample } from '../engine/grayScott';
import type { RDParameters, SnapshotStats } from '../engine/types';
import { drawField } from './PatternCanvas';
import { $, BASE_PARAMS, STATE_TEXT, store, setPrediction } from './appState';

/** 예측 화면의 선택·메모를 한 문장으로 만든다. */
export function readPrediction(): string {
  const checked = document.querySelector<HTMLInputElement>('input[name="prediction"]:checked');
  const memo = ($('predictMemo') as HTMLInputElement).value.trim();
  const base =
    checked?.value === 'vanish' ? '퍼져서 사라진다'
    : checked?.value === 'stay' ? '얼룩이 남는다'
    : '무늬가 번진다';
  return memo ? `${base} — ${memo}` : base;
}

function readParams(): { params: RDParameters; errors: string[] } {
  const F = Number(($('fInput') as HTMLInputElement).value);
  const k = Number(($('kInput') as HTMLInputElement).value);
  const seed = Number(($('seedInput') as HTMLInputElement).value);
  const jitter = ($('jitterCheck') as HTMLInputElement).checked;
  const params: RDParameters = { ...BASE_PARAMS, F, k, seed, jitter };
  const errors: string[] = [];
  for (const [name, v] of [['F', F], ['k', k], ['seed', seed]] as const) {
    if (!Number.isFinite(v)) errors.push(`${name}에는 유한한 숫자를 쓰세요.`);
  }
  if (!Number.isInteger(seed)) errors.push('seed는 정수여야 합니다.');
  const check = checkParams(params);
  if (!check.ok) errors.push(...check.messages);
  return { params, errors };
}

function showInputError(errors: string[]): boolean {
  const box = $('inputError');
  if (errors.length === 0) {
    box.hidden = true;
    box.textContent = '';
    return false;
  }
  box.hidden = false;
  box.textContent = errors.join(' ');
  return true;
}

/** 저장된 기록에서 조건 폼으로 값을 되돌린다. */
export function restoreConditions(p: RDParameters, explanation: string): void {
  ($('fInput') as HTMLInputElement).value = String(p.F);
  ($('kInput') as HTMLInputElement).value = String(p.k);
  ($('seedInput') as HTMLInputElement).value = String(p.seed);
  ($('jitterCheck') as HTMLInputElement).checked = p.jitter;
  ($('fRange') as HTMLInputElement).value = String(p.F);
  ($('kRange') as HTMLInputElement).value = String(p.k);
  ($('interpretInput') as HTMLTextAreaElement).value = explanation;
}

export function bindLab(): void {
  const fInput = $('fInput') as HTMLInputElement;
  const kInput = $('kInput') as HTMLInputElement;
  const seedInput = $('seedInput') as HTMLInputElement;
  const fRange = $('fRange') as HTMLInputElement;
  const kRange = $('kRange') as HTMLInputElement;
  const sync = () => {
    fRange.value = fInput.value;
    kRange.value = kInput.value;
  };
  for (const el of [fInput, kInput, seedInput]) el.addEventListener('input', sync);
  fRange.addEventListener('input', () => { fInput.value = fRange.value; });
  kRange.addEventListener('input', () => { kInput.value = kRange.value; });

  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-step]')) {
    b.addEventListener('click', () => {
      const [key, delta] = (b.dataset.step ?? ',').split(',');
      const target = $(key === 'f' ? 'fInput' : key === 'k' ? 'kInput' : 'seedInput') as HTMLInputElement;
      const next = Number(target.value) + Number(delta);
      target.value = String(key === 'seed' ? Math.round(next) : Math.round(next * 1000) / 1000);
      target.dispatchEvent(new Event('input'));
      target.focus();
    });
  }

  $('runBtn').addEventListener('click', () => startNewRun(readPrediction()));
  $('pauseBtn').addEventListener('click', () => {
    const s = store.active;
    if (s?.status === 'running') s.pause();
    else if (s?.status === 'paused') s.resume();
  });
  $('stepBtn').addEventListener('click', () => store.active?.stepOnce());
  $('cancelBtn').addEventListener('click', () => store.active?.cancel());
  $('liveBtn').addEventListener('click', () => clearPreview());
}

export function startNewRun(prediction: string): void {
  const { params, errors } = readParams();
  if (showInputError(errors)) return;
  if (store.active?.status === 'running') {
    store.active.pause('새 실행이 시작되어 이전 실행을 멈췄습니다. 결과는 보존됩니다.');
  }
  const session = new Session(params, { onTick: renderLab, onDone: renderLab });
  setPrediction(session, prediction);
  store.sessions.push(session);
  store.active = session;
  store.preview = null;
  session.start();
  renderLab();
}

function currentField(): { field: ArrayLike<number>; n: number } {
  const s = store.active;
  if (!s) return { field: new Float32Array(128 * 128), n: 128 };
  if (store.preview) return { field: store.preview.thumb, n: store.preview.size };
  if (s.latestThumb && s.status === 'running') {
    return { field: s.latestThumb.thumb, n: s.latestThumb.thumbSize };
  }
  return { field: s.fullV, n: s.params.gridSize };
}

function applyStats(snap: SnapshotStats): void {
  ($('statMean') as HTMLElement).textContent = snap.meanV.toFixed(4);
  ($('statVar') as HTMLElement).textContent = snap.varianceV.toFixed(6);
  ($('statRange') as HTMLElement).textContent = `${snap.minV.toFixed(3)}–${snap.maxV.toFixed(3)}`;
}

function statusText(s: Session, pct: number): string {
  const behind = s.engine === 'worker' ? '·백그라운드' : '';
  if (s.status === 'running') {
    return `${s.label} — 계산 중 ${pct}% (모형시간 ${Math.round(s.modelTime)}${behind}). ${s.note}`;
  }
  if (s.status === 'error') return `${s.label} — 계산 불안정으로 중단. ${s.note}`;
  if (s.status === 'completed') return `${s.label} — 완료. ${s.note}`;
  return `${s.label} — 멈춤 (모형시간 ${Math.round(s.modelTime)}). ${s.note}`;
}

function previewNote(): string {
  const p = store.preview;
  if (!p) return '';
  return ` 스냅샷 미리보기(모형시간 ${p.modelTime})를 보는 중입니다 — “라이브 지도로”를 누르면 최신 계산으로 돌아갑니다.`;
}

function setPreview(snap: SnapshotStats): void {
  store.preview = { thumb: snap.thumb, size: snap.thumbSize, modelTime: snap.modelTime };
  applyStats(snap);
  renderLab();
}

function clearPreview(): void {
  store.preview = null;
  renderLab();
}

export function renderLab(): void {
  const s = store.active;
  const statusEl = $('runStatus');
  const badge = $('stateBadge');
  const pauseBtn = $('pauseBtn') as HTMLButtonElement;
  const stepBtn = $('stepBtn') as HTMLButtonElement;
  const liveBtn = $('liveBtn') as HTMLButtonElement;
  liveBtn.hidden = store.preview === null;
  if (!s) {
    statusEl.textContent = '대기 중 — 시작 버튼을 누르면 기준 실행이 만들어집니다.';
    badge.dataset.state = 'ready';
    badge.textContent = STATE_TEXT.ready ?? '대기';
    return;
  }
  badge.dataset.state = s.status;
  badge.textContent = STATE_TEXT[s.status] ?? s.status;
  const pct = Math.round((s.stepsDone / Math.max(1, s.totalSteps)) * 100);
  $('progressRow').hidden = s.status !== 'running';
  ($('runProgress') as HTMLProgressElement).value = pct;
  statusEl.textContent = statusText(s, pct) + previewNote();

  const { field, n } = currentField();
  drawField($('patternCanvas') as HTMLCanvasElement, field, n);
  ($('modelTime') as HTMLElement).textContent = String(
    store.preview ? store.preview.modelTime : Math.round(s.modelTime),
  );
  if (!store.preview) {
    const last = s.snapshots[s.snapshots.length - 1];
    if (last) applyStats(last);
  }
  pauseBtn.disabled = s.status !== 'running' && s.status !== 'paused';
  pauseBtn.textContent = s.status === 'running' ? '일시정지' : '재개';
  stepBtn.disabled = s.status === 'running' || s.status === 'completed' || s.status === 'error';
  renderSnapshots();

  // 수치표는 무거운 innerHTML이라 스냅샷이 늘거나 미리보기가 바뀔 때만 갱신한다.
  const snapCount = s.snapshots.length;
  const previewKey = store.preview ? String(store.preview.modelTime) : '';
  if (s.status !== 'running' || snapCount !== store.lastTableSnaps || previewKey !== store.lastTablePreview) {
    store.lastTableSnaps = snapCount;
    store.lastTablePreview = previewKey;
    renderNumericTable();
  }
}

function renderSnapshots(): void {
  const s = store.active;
  const list = $('snapshotList');
  list.innerHTML = '';
  if (!s) return;
  const lastTime = s.snapshots[s.snapshots.length - 1]?.modelTime;
  for (const snap of s.snapshots) {
    const li = document.createElement('li');
    const isLive = !store.preview && snap.modelTime === lastTime;
    li.dataset.active = String(isLive);
    const c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', `모형시간 ${snap.modelTime} 스냅샷`);
    drawField(c, snap.thumb, snap.thumbSize);
    const p = document.createElement('p');
    p.innerHTML = `시간 <strong>${snap.modelTime}</strong> · 평균 <strong>${snap.meanV.toFixed(3)}</strong>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ghost-btn';
    const isPreviewed = store.preview?.modelTime === snap.modelTime;
    btn.textContent = isPreviewed ? '미리보기 중' : '이 시간 보기';
    btn.setAttribute(
      'aria-label',
      isPreviewed ? `모형시간 ${snap.modelTime} 미리보기 중` : `모형시간 ${snap.modelTime} 지도 미리보기`,
    );
    btn.addEventListener('click', () => setPreview(snap));
    li.append(c, p, btn);
    list.appendChild(li);
  }
}

function renderNumericTable(): void {
  const s = store.active;
  const table = $('numericTable') as HTMLTableElement;
  if (!s) {
    table.innerHTML = '';
    return;
  }
  const { field, n } = currentField();
  const m = 16;
  const small = downsample(Float32Array.from(field as ArrayLike<number>), n, m);
  let html = '';
  for (let y = 0; y < m; y++) {
    html += '<tr>';
    for (let x = 0; x < m; x++) {
      html += `<td>${(small[y * m + x] ?? 0).toFixed(2)}</td>`;
    }
    html += '</tr>';
  }
  table.innerHTML = html;
}
