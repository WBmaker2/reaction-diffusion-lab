// 수치 안정성 검사: 순수 확산 조건 + 파라미터 범위 확인.
// 반응항 포함 안정성은 수렴 시험(테스트)으로 검증한다.
import { LIMITS, type RDParameters } from './types';

export function diffusionStableDt(dx: number, dMax: number): number {
  return (dx * dx) / (4 * dMax);
}

export interface ParamCheck {
  ok: boolean;
  diffusionOk: boolean;
  stableDt: number;
  messages: string[];
}

export function checkParams(p: RDParameters): ParamCheck {
  const messages: string[] = [];
  const stableDt = diffusionStableDt(p.dx, Math.max(p.Du, p.Dv));
  const diffusionOk = p.dt <= stableDt;
  if (!diffusionOk) {
    messages.push(
      `Δt=${p.dt}가 순수 확산 안정 한계 ${stableDt.toFixed(4)}를 넘습니다. 시간 간격을 줄이세요.`,
    );
  }
  if (!(p.F >= LIMITS.F_MIN && p.F <= LIMITS.F_MAX)) {
    messages.push(`F=${p.F}가 탐색 범위 [${LIMITS.F_MIN}, ${LIMITS.F_MAX}]를 벗어났습니다.`);
  }
  if (!(p.k >= LIMITS.K_MIN && p.k <= LIMITS.K_MAX)) {
    messages.push(`k=${p.k}가 탐색 범위 [${LIMITS.K_MIN}, ${LIMITS.K_MAX}]를 벗어났습니다.`);
  }
  if (!Number.isInteger(p.seed) || p.seed < LIMITS.SEED_MIN || p.seed > LIMITS.SEED_MAX) {
    messages.push('seed는 0–999999 정수여야 합니다.');
  }
  if (!Number.isFinite(p.F) || !Number.isFinite(p.k)) {
    messages.push('F·k에는 유한한 숫자만 쓸 수 있습니다.');
  }
  return { ok: messages.length === 0, diffusionOk, stableDt, messages };
}
