// 실험 파라미터·스냅샷·실행 기록의 형태 정의. DOM·렌더러 의존 없음.
export type Boundary = 'periodic';
export type NumericalStatus = 'ok' | 'unstable' | 'limit';

export interface RDParameters {
  gridSize: number; // P0: 128
  dx: number; // P0: 1
  dt: number; // P0: 0.2
  Du: number; // P0: 0.16
  Dv: number; // P0: 0.08
  F: number; // 0.01–0.06
  k: number; // 0.04–0.07
  boundary: Boundary; // P0: periodic 고정
  maxTime: number; // P0: 최대 5000, 기본 3000
  seed: number; // 0–999999 정수
  jitter: boolean; // seed 기반 작은 교란 여부
}

export interface SnapshotStats {
  modelTime: number;
  meanV: number;
  varianceV: number;
  minV: number;
  maxV: number;
  /** 화면 표시용 다운샘플 썸네일 (row-major, 0–1 기대) */
  thumb: number[];
  thumbSize: number;
}

export interface RunRecord {
  id: string;
  label: string;
  parameterVersion: number;
  initialConditionId: string;
  params: RDParameters;
  prediction: string;
  snapshots: SnapshotStats[];
  /** 전체 해상도 v 필드 (메모리 내, 저장 시 제외하고 seed로 재생성) */
  fullV: Float32Array;
  gridSize: number;
  status: NumericalStatus;
  note: string;
  createdAt: string;
}

/** 저장용: fullV 제외 */
export interface StoredRun {
  schemaVersion: 1;
  appId: 'reaction-diffusion-lab';
  createdAt: string;
  scenarioId: string;
  parameters: RDParameters;
  seed: number;
  observations: SnapshotStats[];
  prediction: string;
  explanation: string;
  label: string;
  status: NumericalStatus;
  parameterVersion: number;
  initialConditionId: string;
}

export const PARAMETER_VERSION = 1;
export const LIMITS = {
  F_MIN: 0.01,
  F_MAX: 0.06,
  K_MIN: 0.04,
  K_MAX: 0.07,
  SEED_MIN: 0,
  SEED_MAX: 999999,
} as const;

/** 허용오차 밖 이탈 판정 밴드 (무조건 자르지 않고 실패로 기록) */
export const TOLERANCE = {
  LOWER: -0.05,
  UPPER: 1.05,
} as const;
