// 화면 전환과 포커스 이동. 전환 뒤 포커스가 사라지지 않도록 한 곳에서 관리한다.
import { $ } from './appState';

export const SCREENS = ['predict', 'lab', 'compare', 'records'] as const;
export type ScreenName = (typeof SCREENS)[number];

const HEADINGS: Record<ScreenName, string> = {
  predict: 'predictTitle',
  lab: 'labTitle',
  compare: 'compareTitle',
  records: 'recordsTitle',
};

const enterHooks: Partial<Record<ScreenName, () => void>> = {};

/** 화면에 들어올 때 할 준비 작업을 등록한다. 같은 화면에 두 번 등록하지 않는다. */
export function onScreenEnter(name: ScreenName, hook: () => void): void {
  if (!enterHooks[name]) enterHooks[name] = hook;
}

export function navButtons(): HTMLButtonElement[] {
  return [...document.querySelectorAll<HTMLButtonElement>('.bench-nav button')];
}

export function setNavCurrent(current: string, btns: HTMLButtonElement[] = navButtons()): void {
  for (const b of btns) {
    if (b.dataset.screen === current) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
}

/**
 * 화면 전환.
 * focus:'heading'  새 화면 제목으로 이동 (기본 — 포커스 소실 방지)
 * focus:'conditions' 조건 계측기로 이동
 * focus:false      포커스를 옮기지 않음
 */
export function showScreen(name: ScreenName, focus: 'heading' | 'conditions' | false = 'heading'): void {
  for (const id of SCREENS) {
    $('screen-' + id).hidden = id !== name;
  }
  enterHooks[name]?.();
  if (focus === 'heading') {
    const heading = $(HEADINGS[name]);
    heading.setAttribute('tabindex', '-1');
    heading.focus();
  } else if (focus === 'conditions') {
    const panel = $('conditionPanel');
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

export function bindNav(): void {
  for (const b of navButtons()) {
    b.addEventListener('click', () => {
      const target = b.dataset.screen ?? 'predict';
      if (target === 'conditions') {
        showScreen('lab', 'conditions');
        setNavCurrent('conditions');
        return;
      }
      showScreen(target as ScreenName);
      setNavCurrent(target);
    });
  }
}
