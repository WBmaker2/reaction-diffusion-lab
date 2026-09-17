// 기록 서랍: 저장·내보내기·가져오기·복원. 오류는 화면 안 문장으로 알린다.
import { SNAP_TIMES } from '../engine/runner';
import type { Session } from '../engine/runner';
import type { StoredRun } from '../engine/types';
import { downloadJson, loadRecords, parseStoredRuns, saveRecords } from './store';
import { onScreenEnter, setNavCurrent, showScreen } from './screenNav';
import { $, getPrediction, store } from './appState';
import { restoreConditions, startNewRun } from './labView';
import { notify } from './notify';

function toStored(session: Session, prediction: string, explanation: string): StoredRun {
  const rec = session.toRunRecord(prediction, explanation);
  return {
    schemaVersion: 1,
    appId: 'reaction-diffusion-lab',
    createdAt: rec.createdAt,
    scenarioId: 'p0-baseline',
    parameters: rec.params,
    seed: rec.params.seed,
    observations: rec.snapshots,
    prediction: rec.prediction,
    explanation,
    label: rec.label,
    status: rec.status,
    parameterVersion: rec.parameterVersion,
    initialConditionId: rec.initialConditionId,
  };
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function restoreRecord(r: StoredRun): void {
  restoreConditions(r.parameters, r.explanation ?? '');
  showScreen('lab');
  setNavCurrent('lab');
  startNewRun(r.prediction ?? '');
}

export function renderRecords(): void {
  const list = $('recordList');
  const records = loadRecords();
  list.innerHTML = '';
  if (records.length === 0) {
    const li = document.createElement('li');
    li.textContent = '아직 저장된 기록이 없습니다. 실험을 돌리고 “현재 실행 기록 저장”을 누르세요.';
    list.appendChild(li);
    return;
  }
  records.forEach((r, i) => {
    const li = document.createElement('li');
    const h = document.createElement('h4');
    h.textContent = r.label;
    const cond = document.createElement('p');
    cond.innerHTML = `조건 <strong>F=${r.parameters.F} k=${r.parameters.k} seed=${r.seed}</strong> · 초기조건 ${r.initialConditionId} · 스냅샷 ${r.observations.length}개 (${SNAP_TIMES.filter((t) => t <= r.parameters.maxTime).join('/')})`;
    const pred = document.createElement('p');
    pred.innerHTML = `예언: <strong>${escapeHtml(r.prediction || '없음')}</strong>`;
    const interp = document.createElement('p');
    interp.textContent = `해석: ${r.explanation || '없음'}`;
    const btnRow = document.createElement('div');
    btnRow.className = 'btn-row';
    const restore = document.createElement('button');
    restore.type = 'button';
    restore.className = 'ghost-btn';
    restore.textContent = '이 조건 복원';
    restore.addEventListener('click', () => restoreRecord(r));
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'ghost-btn';
    del.textContent = '삭제';
    del.setAttribute('aria-label', `${r.label} 기록 삭제`);
    del.addEventListener('click', () => {
      const next = loadRecords().filter((_, j) => j !== i);
      saveRecords(next);
      renderRecords();
      notify(`기록 “${r.label}”을 삭제했습니다.`, 'info', 4000);
    });
    btnRow.append(restore, del);
    li.append(h, cond, pred, interp, btnRow);
    list.appendChild(li);
  });
}

export function bindRecords(): void {
  onScreenEnter('records', renderRecords);

  $('saveRecordBtn').addEventListener('click', () => {
    const session = store.active;
    if (!session) {
      notify('저장할 실행이 없습니다. 먼저 실험을 돌리세요.');
      return;
    }
    const explanation = ($('interpretInput') as HTMLTextAreaElement).value.trim();
    const stored = toStored(session, getPrediction(session), explanation);
    const records = loadRecords();
    records.unshift(stored);
    const ok = saveRecords(records);
    if (!ok) {
      downloadJson(`reaction-diffusion-${Date.now()}.json`, [stored]);
      notify(
        '브라우저 저장소를 쓸 수 없어 JSON 파일로 내려받았습니다. 이 파일을 나중에 “JSON 가져오기”로 되돌릴 수 있습니다.',
      );
    } else {
      notify('현재 실행을 기록에 저장했습니다.', 'info', 4000);
    }
    renderRecords();
  });

  $('exportBtn').addEventListener('click', () => {
    downloadJson('reaction-diffusion-records.json', loadRecords());
  });

  ($('importFile') as HTMLInputElement).addEventListener('change', async (ev) => {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const incoming = parseStoredRuns(await file.text());
      const records = loadRecords();
      const known = new Set(records.map((r) => r.createdAt + r.label));
      let added = 0;
      for (const r of incoming) {
        if (!known.has(r.createdAt + r.label)) {
          records.unshift(r);
          added += 1;
        }
      }
      saveRecords(records);
      renderRecords();
      notify(
        added > 0
          ? `기록 ${added}건을 가져왔습니다.`
          : '가져올 새 기록이 없습니다. 이미 있는 기록과 같은 내용입니다.',
        'info',
        5000,
      );
    } catch {
      notify('JSON을 읽지 못했습니다. reaction-diffusion-lab 형식인지 확인하세요.');
    } finally {
      input.value = '';
    }
  });
}
