/**
 * 현장 갤러리 데이터
 *
 * 사진을 추가하려면 public/images/gallery/ 에 파일을 넣고 아래 목록에 한 줄 추가하면 됩니다.
 * category: 'art'(체험부스) | 'lab'(디자인 & 행사 도구) | 'play'(공연 & 이벤트)
 * featured: true 이면 모바일에서 가로 전체 폭으로 크게 보입니다.
 */

export type ProjectCategory = 'art' | 'lab' | 'play';

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: ProjectCategory;
  featured?: boolean;
}

export const GALLERY: GalleryItem[] = [
  {
    src: 'images/gallery/booth-painting.jpg',
    alt: '체험부스에서 어린이에게 페이스페인팅을 하는 모습',
    caption: '크리스마스 페이스페인팅 부스',
    category: 'art',
    featured: true,
  },
  {
    src: 'images/gallery/reindeer-hand.jpg',
    alt: '손등에 그린 루돌프와 썰매 페인팅',
    caption: '루돌프 썰매 손등 페인팅',
    category: 'art',
  },
  {
    src: 'images/gallery/hand-painting.jpg',
    alt: '도안을 보며 손등에 그림을 그리는 모습',
    caption: '도안 고르고 바로 그려요',
    category: 'art',
  },
  {
    src: 'images/gallery/face-painting.jpg',
    alt: '볼에 페이스페인팅을 받는 어린이',
    caption: '볼에 그리는 시즌 도안',
    category: 'art',
  },
  {
    src: 'images/gallery/mirror-painting.jpg',
    alt: '거울로 완성된 그림을 확인하는 어린이',
    caption: '거울로 완성 확인',
    category: 'art',
  },
];

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  art: 'ART',
  lab: 'LAB',
  play: 'PLAY',
};
