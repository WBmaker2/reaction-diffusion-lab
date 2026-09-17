// 자연 무늬 참고 도감: 계산 지도가 아니라 "닮았지만 원인이 같다고 할 수 없는" 가상 참고 그림.
// 파일이 없으면 빈자리로 표시한다. 라벨은 앱이 별도 레이어로 붙인다.
import { REF_IMAGES, refUrl, type RefImage } from './refManifest';

const CAUTION = '생성한 비교 이미지 — 실제 생물의 원인을 증명하지 않습니다.';

export function renderReferenceGallery(container: HTMLElement): void {
  container.innerHTML = '';
  for (const ref of REF_IMAGES) {
    container.appendChild(refCard(ref));
  }
}

function refCard(ref: RefImage): HTMLElement {
  const figure = document.createElement('figure');
  figure.className = 'ref-card';
  const img = document.createElement('img');
  img.src = refUrl(ref.file);
  img.alt = ref.alt;
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    const empty = document.createElement('div');
    empty.className = 'ref-empty';
    empty.setAttribute('role', 'img');
    empty.setAttribute('aria-label', `${ref.alt} (준비 중)`);
    empty.textContent = '준비 중';
    img.replaceWith(empty);
  });
  const caption = document.createElement('figcaption');
  caption.innerHTML = '';
  const title = document.createElement('strong');
  title.textContent = ref.title;
  const tag = document.createElement('span');
  tag.className = 'virtual-tag';
  tag.textContent = '생성한 비교 이미지';
  caption.append(title, tag);
  figure.append(img, caption);
  figure.tabIndex = 0;
  figure.setAttribute('role', 'button');
  figure.setAttribute('aria-label', `${ref.title} 크게 보기`);
  const open = () => openRefDetail(ref);
  figure.addEventListener('click', open);
  figure.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      open();
    }
  });
  return figure;
}

function openRefDetail(ref: RefImage): void {
  const dialog = document.getElementById('refDialog') as HTMLDialogElement | null;
  const slot = document.getElementById('refDetailSlot');
  const cap = document.getElementById('refDetailCap');
  if (!dialog || !slot || !cap) return;
  // src·alt가 비어 있는 이미지가 문서에 남지 않도록 열 때 만든다.
  const img = document.createElement('img');
  img.src = refUrl(ref.file);
  img.alt = ref.alt;
  slot.replaceChildren(img);
  cap.textContent = `${ref.title} — ${CAUTION}`;
  if (typeof dialog.showModal === 'function') dialog.showModal();
}
