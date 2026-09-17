// 화면 모듈을 연결하는 앱 본체. 화면별 로직은 각 모듈에 있다.
import { $, store } from './appState';
import { bindNav, setNavCurrent, showScreen } from './screenNav';
import { bindLab, readPrediction, renderLab, startNewRun } from './labView';
import { bindCompare } from './comparePanel';
import { bindRecords } from './recordsPanel';
import { bindDialogs } from './changelogPanel';

export function initApp(): void {
  bindNav();
  bindPredict();
  bindLab();
  bindCompare();
  bindRecords();
  bindDialogs();
  // 탭이 숨겨지면 계산을 멈춘다(프레임 누락을 모형시간 건너뛰기로 처리하지 않는다).
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && store.active?.status === 'running') {
      store.active.pause('탭이 숨겨져 계산을 멈췄습니다. 다시 시작하려면 재개 버튼을 누르세요.');
    }
  });
  renderLab();
}

function bindPredict(): void {
  $('startBtn').addEventListener('click', () => {
    showScreen('lab');
    setNavCurrent('lab');
    startNewRun(readPrediction());
  });
}
