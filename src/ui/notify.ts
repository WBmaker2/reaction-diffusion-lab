// 화면 안 문장으로 알린다. window.alert() 대신 쓴다.
import { $ } from './appState';

let timer: number | null = null;

export type NoticeTone = 'error' | 'info';

/** role="alert" 영역에 문장을 넣는다. autoHideMs > 0이면 그 뒤 숨긴다. */
export function notify(message: string, tone: NoticeTone = 'error', autoHideMs = 0): void {
  const el = $('appNotice');
  el.textContent = message;
  el.dataset.tone = tone;
  el.hidden = false;
  if (timer !== null) clearTimeout(timer);
  timer = autoHideMs > 0 ? window.setTimeout(() => { el.hidden = true; }, autoHideMs) : null;
}

export function clearNotice(): void {
  const el = $('appNotice');
  el.hidden = true;
  el.textContent = '';
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
}
