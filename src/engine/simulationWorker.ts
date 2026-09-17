// Worker 본체: 청크 단위 Gray–Scott 전진. 무거운 계산의 점진적 향상 경로.
// 실패·미지원 시 메인스레드 러너(runner.ts)가 같은 수학으로 폴백한다.
import { createInitial, createScratch, downsample, outOfTolerance, statsOf, stepGrayScott } from './grayScott';
import type { RDParameters } from './types';

interface InitMsg { type: 'init'; params: RDParameters; epoch: number }
interface AdvanceMsg { type: 'advance'; steps: number; epoch: number }
interface StepOnceMsg { type: 'stepOnce'; epoch: number }
interface DumpMsg { type: 'dump'; epoch: number }
type InMsg = InitMsg | AdvanceMsg | StepOnceMsg | DumpMsg;

let params: RDParameters | null = null;
let u: Float32Array | null = null;
let v: Float32Array | null = null;
let modelTime = 0;
let stepsDone = 0;

const THUMB = 64;

function snapshotStats() {
  const s = statsOf(v!);
  return {
    modelTime,
    meanV: s.mean,
    varianceV: s.variance,
    minV: s.min,
    maxV: s.max,
    thumb: downsample(v!, params!.gridSize, THUMB),
    thumbSize: THUMB,
  };
}

self.onmessage = (ev: MessageEvent<InMsg>) => {
  const msg = ev.data;
  if (msg.type === 'init') {
    params = msg.params;
    const f = createInitial(params);
    u = f.u;
    v = f.v;
    modelTime = 0;
    stepsDone = 0;
    self.postMessage({ type: 'ready', epoch: msg.epoch, snapshot: snapshotStats() });
    return;
  }
  if (!params || !u || !v) return;
  if (msg.type === 'stepOnce') {
    const scratch = createScratch(params.gridSize);
    stepGrayScott({ u, v }, params, scratch);
    modelTime += params.dt;
    stepsDone += 1;
    const bad = outOfTolerance(u) || outOfTolerance(v);
    self.postMessage({ type: 'stepped', epoch: msg.epoch, snapshot: snapshotStats(), unstable: bad });
    return;
  }
  if (msg.type === 'advance') {
    const scratch = createScratch(params.gridSize);
    for (let i = 0; i < msg.steps; i++) {
      stepGrayScott({ u, v }, params, scratch);
      modelTime += params.dt;
      stepsDone += 1;
      if (outOfTolerance(u) || outOfTolerance(v)) {
        self.postMessage({ type: 'unstable', epoch: msg.epoch, snapshot: snapshotStats() });
        return;
      }
    }
    self.postMessage({ type: 'progress', epoch: msg.epoch, stepsDone, snapshot: snapshotStats() });
    return;
  }
  if (msg.type === 'dump') {
    if (!v) return;
    const copy = new Float32Array(v);
    self.postMessage({ type: 'dumped', epoch: msg.epoch, fullV: copy }, [copy.buffer]);
  }
};
