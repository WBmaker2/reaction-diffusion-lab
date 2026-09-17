// 실행 상태머신: ready → running → paused/completed/error.
// 프레임(rAF 렌더)과 수치 시간(dt 청크)을 분리하고, 탭 숨김 시 멈춘다.
// 실행 중 조건 변경은 새 세션으로 (기존 세션 보존) — app.ts가 담당.
import {
  createInitial,
  createScratch,
  downsample,
  outOfTolerance,
  statsOf,
  stepGrayScott,
} from './grayScott';
import { hashSeed } from './rng';
import type { RDParameters, RunRecord, SnapshotStats } from './types';
import { PARAMETER_VERSION } from './types';

export type SessionStatus = 'ready' | 'running' | 'paused' | 'completed' | 'error';
export const SNAP_TIMES = [0, 500, 1000, 2000, 3000];
const THUMB = 64;
const STEPS_PER_CHUNK = 60;

export interface SessionHooks {
  onTick?: (s: Session) => void;
  onDone?: (s: Session) => void;
}

let counter = 0;

export function initialConditionId(p: RDParameters): string {
  return `ic-${hashSeed(p.seed, p.gridSize).toString(36)}-${p.jitter ? 'jit' : 'flat'}`;
}

export function describeParams(p: RDParameters): string {
  return `F=${p.F.toFixed(3)} k=${p.k.toFixed(3)} seed=${p.seed}`;
}

export class Session {
  readonly id: string;
  readonly label: string;
  readonly params: RDParameters;
  readonly totalSteps: number;
  /** 실제 계산 경로 (검증·상태 표시용). start() 이후에 확정된다. */
  engine: 'pending' | 'worker' | 'main' = 'pending';
  status: SessionStatus = 'ready';
  modelTime = 0;
  stepsDone = 0;
  note = '';
  snapshots: SnapshotStats[] = [];
  fullV: Float32Array;
  private u: Float32Array;
  private epoch = 0;
  private timer: number | null = null;
  private worker: Worker | null = null;
  private workerFailed = false;
  private hooks: SessionHooks;
  private snapTargets: number[];

  constructor(params: RDParameters, hooks: SessionHooks = {}, label?: string) {
    this.params = { ...params };
    this.hooks = hooks;
    counter += 1;
    this.id = `run-${Date.now().toString(36)}-${counter}`;
    this.label = label ?? `실행 ${counter} (${describeParams(params)})`;
    this.totalSteps = Math.round(params.maxTime / params.dt);
    const f = createInitial(params);
    this.u = f.u;
    this.fullV = f.v;
    this.snapTargets = SNAP_TIMES.filter((t) => t <= params.maxTime);
    this.snapshots = [this.takeSnapshot()];
  }

  private takeSnapshot(): SnapshotStats {
    const s = statsOf(this.fullV);
    return {
      modelTime: this.modelTime,
      meanV: s.mean,
      varianceV: s.variance,
      minV: s.min,
      maxV: s.max,
      thumb: downsample(this.fullV, this.params.gridSize, THUMB),
      thumbSize: THUMB,
    };
  }

  private maybeSnap(): void {
    const next = this.snapTargets[0];
    if (next !== undefined && this.modelTime + 1e-9 >= next && this.snapshots.every((s) => s.modelTime !== next)) {
      this.snapshots.push(this.takeSnapshot());
      this.snapTargets.shift();
    } else if (next !== undefined && this.snapshots.some((s) => s.modelTime === next)) {
      this.snapTargets.shift();
    }
  }

  start(): void {
    if (this.status === 'running') return;
    if (this.status === 'completed' || this.status === 'error') return;
    this.status = 'running';
    this.epoch += 1;
    this.note = '';
    if (!this.workerFailed && typeof Worker !== 'undefined') {
      this.startWorkerChunk();
    } else {
      this.queueMainChunk();
    }
    this.hooks.onTick?.(this);
  }

  pause(reason = ''): void {
    if (this.status !== 'running') return;
    this.status = 'paused';
    this.epoch += 1; // 오래된 청크 결과 무시
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.stopWorker(); // 멈춘 Worker는 살려두지 않는다 (누수 방지)
    this.note = reason;
    this.hooks.onTick?.(this);
  }

  resume(): void {
    if (this.status !== 'paused') return;
    this.start();
  }

  /** 한 단계: dt 한 스텝만 전진 (일시정지·대기 상태에서) */
  stepOnce(): void {
    if (this.status === 'running' || this.status === 'completed' || this.status === 'error') return;
    const scratch = createScratch(this.params.gridSize);
    const f = { u: this.u, v: this.fullV };
    stepGrayScott(f, this.params, scratch);
    this.modelTime += this.params.dt;
    this.stepsDone += 1;
    if (outOfTolerance(this.u) || outOfTolerance(this.fullV)) {
      this.status = 'error';
      this.note = '계산 불안정: 값이 허용 범위를 벗어났습니다. 조건(F·k·Δt)을 확인하세요.';
    } else {
      this.status = 'paused';
      this.maybeSnap();
    }
    this.hooks.onTick?.(this);
    if (this.status === 'error') this.hooks.onDone?.(this);
  }

  cancel(): void {
    this.pause('사용자가 계산을 취소했습니다. 이어서 다시 시작할 수 있습니다.');
  }

  destroy(): void {
    this.epoch += 1;
    if (this.timer !== null) clearTimeout(this.timer);
    this.stopWorker();
  }

  private stopWorker(): void {
    try {
      this.worker?.terminate();
    } catch {
      /* 무시 */
    }
    this.worker = null;
  }

  toRunRecord(prediction: string, explanation: string): RunRecord {
    return {
      id: this.id,
      label: this.label,
      parameterVersion: PARAMETER_VERSION,
      initialConditionId: initialConditionId(this.params),
      params: { ...this.params },
      prediction,
      snapshots: [...this.snapshots],
      fullV: new Float32Array(this.fullV),
      gridSize: this.params.gridSize,
      status: this.status === 'completed' ? 'ok' : this.status === 'error' ? 'unstable' : 'limit',
      note: this.note,
      createdAt: new Date().toISOString(),
    };
  }

  // ---- 메인스레드 청크 ----
  private queueMainChunk(): void {
    this.engine = 'main';
    const myEpoch = this.epoch;
    this.timer = window.setTimeout(() => {
      this.timer = null;
      if (myEpoch !== this.epoch || this.status !== 'running') return; // 취소·무시
      const scratch = createScratch(this.params.gridSize);
      const f = { u: this.u, v: this.fullV };
      const steps = Math.min(STEPS_PER_CHUNK, this.totalSteps - this.stepsDone);
      for (let i = 0; i < steps; i++) {
        stepGrayScott(f, this.params, scratch);
        this.modelTime += this.params.dt;
        this.stepsDone += 1;
        if (outOfTolerance(this.u) || outOfTolerance(this.fullV)) {
          this.status = 'error';
          this.note = '계산 불안정: 값이 허용 범위를 벗어나 중단했습니다.';
          this.hooks.onTick?.(this);
          this.hooks.onDone?.(this);
          return;
        }
        this.maybeSnap();
      }
      if (this.stepsDone >= this.totalSteps) {
        this.status = 'completed';
        this.note = `계산량 상한(모형시간 ${this.params.maxTime})에 도달했습니다. 생물학적 평형과는 다릅니다.`;
        this.hooks.onTick?.(this);
        this.hooks.onDone?.(this);
        return;
      }
      this.hooks.onTick?.(this);
      this.queueMainChunk();
    }, 0);
  }

  // ---- Worker 청크 (실패 시 메인 폴백) ----
  private startWorkerChunk(): void {
    const myEpoch = this.epoch;
    this.stopWorker();
    try {
      this.worker = new Worker(new URL('./simulationWorker.ts', import.meta.url), { type: 'module' });
      this.engine = 'worker';
    } catch {
      this.workerFailed = true;
      this.queueMainChunk();
      return;
    }
    const w = this.worker;
    const targets = [...this.snapTargets];
    w.onmessage = (ev: MessageEvent) => {
      if (myEpoch !== this.epoch || this.status !== 'running') return;
      const msg = ev.data;
      if (msg.type === 'ready') {
        this.applyWorkerSnapshot(msg.snapshot);
        w.postMessage({ type: 'advance', steps: STEPS_PER_CHUNK, epoch: myEpoch });
      } else if (msg.type === 'progress') {
        this.stepsDone = msg.stepsDone;
        this.applyWorkerSnapshot(msg.snapshot);
        this.syncSnapTargets(targets, msg.snapshot.modelTime);
        if (this.modelTime >= this.params.maxTime - 1e-9) {
          w.postMessage({ type: 'dump', epoch: myEpoch });
          return;
        }
        this.hooks.onTick?.(this);
        w.postMessage({ type: 'advance', steps: STEPS_PER_CHUNK, epoch: myEpoch });
      } else if (msg.type === 'unstable') {
        this.applyWorkerSnapshot(msg.snapshot);
        this.status = 'error';
        this.note = '계산 불안정: 값이 허용 범위를 벗어나 중단했습니다.';
        this.hooks.onTick?.(this);
        this.hooks.onDone?.(this);
      } else if (msg.type === 'dumped') {
        this.fullV = msg.fullV as Float32Array;
        this.status = 'completed';
        this.note = `계산량 상한(모형시간 ${this.params.maxTime})에 도달했습니다. 생물학적 평형과는 다릅니다.`;
        this.hooks.onTick?.(this);
        this.hooks.onDone?.(this);
      }
    };
    w.onerror = () => {
      this.workerFailed = true;
      this.stopWorker();
      if (myEpoch !== this.epoch || this.status !== 'running') return;
      if (this.stepsDone === 0) {
        // 시작 전 실패: 메인스레드에서 처음부터 (결과 동일)
        this.queueMainChunk();
        return;
      }
      // 진행 중 실패: 메인 필드가 초기 상태라 이어갈 수 없으므로 중단하고 알린다
      this.status = 'error';
      this.note = '백그라운드 계산이 중단됐습니다. 새 실행으로 다시 시작하세요.';
      this.hooks.onTick?.(this);
      this.hooks.onDone?.(this);
    };
    w.postMessage({ type: 'init', params: this.params, epoch: myEpoch });
  }

  private applyWorkerSnapshot(snap: SnapshotStats): void {
    this.modelTime = snap.modelTime;
    this.latestThumb = snap;
    this.maybeSnapFrom(snap);
    this.hooks.onTick?.(this);
  }

  latestThumb: SnapshotStats | null = null;

  private syncSnapTargets(targets: number[], modelTime: number): void {
    while (targets.length > 0 && modelTime + 1e-9 >= targets[0]!) {
      const t = targets.shift()!;
      if (!this.snapshots.some((s) => Math.abs(s.modelTime - t) < 1e-6) && this.latestThumb) {
        this.snapshots.push({ ...this.latestThumb, modelTime: t });
      }
      this.snapTargets = this.snapTargets.filter((x) => x !== t);
    }
  }

  private maybeSnapFrom(snap: SnapshotStats): void {
    const next = this.snapTargets[0];
    if (next !== undefined && snap.modelTime + 1e-9 >= next) {
      if (!this.snapshots.some((s) => Math.abs(s.modelTime - next) < 1e-6)) {
        this.snapshots.push({ ...snap, modelTime: next });
      }
      this.snapTargets.shift();
    }
  }
}
