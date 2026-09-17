// 화면 모듈들이 공유하는 최소 상태와 조회 도우미.
import { Session } from '../engine/runner';
import type { RDParameters } from '../engine/types';

/** id로 요소를 찾는다. 없으면 즉시 실패해 조용한 null 전파를 막는다. */
export function $<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`#${id} 없음`);
  return el as T;
}

export const BASE_PARAMS: RDParameters = {
  gridSize: 128, dx: 1, dt: 0.2, Du: 0.16, Dv: 0.08,
  F: 0.035, k: 0.065, boundary: 'periodic', maxTime: 3000, seed: 7, jitter: true,
};

/** 실행 상태 → 기호+문자. 색만으로 상태를 말하지 않는다. */
export const STATE_TEXT: Record<string, string> = {
  ready: '● 대기', running: '▶ 실행 중', paused: '❚❚ 멈춤', completed: '■ 완료', error: '⚠ 계산 불안정',
};

/** 과거 시각의 스냅샷 지도를 보는 중인 상태 (실행 결과와 섞이지 않게 별도로 둔다) */
export interface ThumbPreview {
  thumb: number[];
  size: number;
  modelTime: number;
}

export const store = {
  sessions: [] as Session[],
  active: null as Session | null,
  preview: null as ThumbPreview | null,
  /** 수치표 재생성 스로틀용 (계산 틱마다 256셀을 다시 그리지 않는다) */
  lastTableSnaps: -1,
  lastTablePreview: '',
};

// 예언(예측) 문장은 Session 형태를 건드리지 않고 WeakMap으로 붙여 둔다.
const predictions = new WeakMap<Session, string>();

export function setPrediction(session: Session, text: string): void {
  predictions.set(session, text);
}

export function getPrediction(session: Session | null): string {
  return session ? predictions.get(session) ?? '' : '';
}
