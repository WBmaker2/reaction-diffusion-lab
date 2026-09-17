// 기록 저장소: 개인 식별 정보 없이 실험 기록만. 저장 불가 시 세션+JSON 내보내기.
import type { StoredRun } from '../engine/types';

const RECORD_KEY = 'rdl.records.v1';
const CHANGELOG_KEY = 'rdl.changelog.v1';

export interface ChangelogEntry {
  date: string;
  text: string;
}

const INITIAL_CHANGELOG: ChangelogEntry[] = [
  { date: '2026-09-15', text: '최초 개발 — P0 CPU 엔진·농도 지도·동일 시점 비교·기록 복원' },
  { date: '2026-09-15', text: '배포 전 다듬기 — 백그라운드 계산 누수 수정, 수치표 갱신 스로틀, 대비·320px·모션 축소 검증, favicon·공유 메타 추가' },
  { date: '2026-09-17', text: '화면을 옮겨도 키보드 포커스가 새 화면 제목으로 따라가도록 수정' },
  { date: '2026-09-17', text: '같은 실행·같은 조건을 비교하면 “통제된 비교가 아님” 경고를 표시' },
  { date: '2026-09-17', text: '스냅샷 미리보기 상태를 상태줄에 표시하고 “라이브 지도로” 복귀 버튼 추가' },
  { date: '2026-09-17', text: '저장·가져오기 오류를 alert 대신 화면 안 문장으로 알리고 처리 결과를 알림' },
  { date: '2026-09-17', text: '자연 무늬 참고 도감 12장 추가' },
];

/** 코드에 들어 있는 최신 내역이 항상 보이게 병합한다(저장된 캐시가 새 항목을 가리지 않도록). */
function mergeChangelog(builtIn: ChangelogEntry[], stored: ChangelogEntry[]): ChangelogEntry[] {
  const key = (e: ChangelogEntry) => `${e.date}|${e.text}`;
  const seen = new Set(builtIn.map(key));
  const extra = stored.filter(
    (e) => typeof e?.date === 'string' && typeof e?.text === 'string' && !seen.has(key(e)),
  );
  return [...builtIn, ...extra].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function storageOk(): boolean {
  try {
    return typeof localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export function loadRecords(): StoredRun[] {
  if (!storageOk()) return [];
  try {
    const raw = localStorage.getItem(RECORD_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredRun[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRecords(records: StoredRun[]): boolean {
  if (!storageOk()) return false;
  try {
    localStorage.setItem(RECORD_KEY, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

export function loadChangelog(): ChangelogEntry[] {
  if (!storageOk()) return [...INITIAL_CHANGELOG];
  try {
    const raw = localStorage.getItem(CHANGELOG_KEY);
    const stored = raw ? (JSON.parse(raw) as ChangelogEntry[]) : [];
    const merged = mergeChangelog(INITIAL_CHANGELOG, Array.isArray(stored) ? stored : []);
    localStorage.setItem(CHANGELOG_KEY, JSON.stringify(merged));
    return merged;
  } catch {
    return [...INITIAL_CHANGELOG];
  }
}

export function downloadJson(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function parseStoredRuns(text: string): StoredRun[] {
  const parsed = JSON.parse(text) as StoredRun | StoredRun[];
  const list = Array.isArray(parsed) ? parsed : [parsed];
  return list.filter(
    (r): r is StoredRun =>
      typeof r === 'object' && r !== null && r.appId === 'reaction-diffusion-lab' && Array.isArray(r.observations),
  );
}
