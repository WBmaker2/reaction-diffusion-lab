// 자연 무늬 참고 도감 매니페스트 (P0 12장).
// 이미지 파일은 사용자가 ChatGPT로 만들어 public/ref/에 넣는다.
// 파일이 없으면 갤러리가 "준비 중" 빈자리로 표시되고 앱은 정상 동작한다.
// 파일명 규칙: docs/image-guide-chatgpt.md §2 참조.
export interface RefImage {
  id: string;
  file: string;
  title: string;
  alt: string;
}

export const REF_IMAGES: RefImage[] = [
  { id: 'ref-a1', file: 'ref-a1.webp', title: '성긴 점무늬', alt: '가상 생물 표면의 성긴 점무늬 참고 그림' },
  { id: 'ref-a2', file: 'ref-a2.webp', title: '조밀한 점무늬', alt: '가상 생물 표면의 조밀한 점무늬 참고 그림' },
  { id: 'ref-a3', file: 'ref-a3.webp', title: '큰 점무늬', alt: '가상 생물 표면의 큰 점무늬 참고 그림' },
  { id: 'ref-b1', file: 'ref-b1.webp', title: '곧은 줄무늬', alt: '가상 생물 표면의 곧은 줄무늬 참고 그림' },
  { id: 'ref-b2', file: 'ref-b2.webp', title: '물결 줄무늬', alt: '가상 생물 표면의 물결 줄무늬 참고 그림' },
  { id: 'ref-b3', file: 'ref-b3.webp', title: '끊긴 줄무늬', alt: '가상 생물 표면의 끊긴 줄무늬 참고 그림' },
  { id: 'ref-c1', file: 'ref-c1.webp', title: '가는 미로무늬', alt: '가상 생물 표면의 가는 미로무늬 참고 그림' },
  { id: 'ref-c2', file: 'ref-c2.webp', title: '굵은 미로무늬', alt: '가상 생물 표면의 굵은 미로무늬 참고 그림' },
  { id: 'ref-c3', file: 'ref-c3.webp', title: '고리 미로무늬', alt: '가상 생물 표면의 고리 섞인 미로무늬 참고 그림' },
  { id: 'ref-d1', file: 'ref-d1.webp', title: '부드러운 얼룩', alt: '가상 생물 표면의 부드러운 얼룩무늬 참고 그림' },
  { id: 'ref-d2', file: 'ref-d2.webp', title: '그물 얼룩', alt: '가상 생물 표면의 그물 얼룩무늬 참고 그림' },
  { id: 'ref-d3', file: 'ref-d3.webp', title: '잔점 얼룩', alt: '가상 생물 표면의 잔점 섞인 얼룩무늬 참고 그림' },
];

/** 앱에서 참조하는 이미지 URL (base './' 하위경로 안전) */
export function refUrl(file: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base}ref/${file}`;
}
