// 업데이트 내역과 참고 이미지 확대 다이얼로그.
import { loadChangelog } from './store';
import { $ } from './appState';

export function bindDialogs(): void {
  const changelog = $('changelogDialog') as HTMLDialogElement;
  $('changelogBtn').addEventListener('click', () => {
    const list = $('changelogList');
    list.innerHTML = '';
    for (const e of loadChangelog()) {
      const li = document.createElement('li');
      li.textContent = `${e.date} — ${e.text}`;
      list.appendChild(li);
    }
    changelog.showModal();
  });
  $('changelogClose').addEventListener('click', () => changelog.close());
  changelog.addEventListener('click', (ev) => {
    if (ev.target === changelog) changelog.close();
  });

  const ref = $('refDialog') as HTMLDialogElement;
  $('refClose').addEventListener('click', () => ref.close());
  ref.addEventListener('click', (ev) => {
    if (ev.target === ref) ref.close();
  });
}
