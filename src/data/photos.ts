/**
 * 사이트에 쓰는 사진 목록
 *
 * 사진 추가·교체 방법
 * 1. 사진 파일을 public/images/ 아래 폴더(art, play, gallery)에 넣습니다.
 * 2. 아래 목록에 한 줄을 추가하거나 src 경로만 바꿉니다.
 *    - ratio: 사진의 가로/세로 모양. 'wide'(16:9 가로), 'tall'(3:4 세로)
 */

export type Category = 'art' | 'lab' | 'play';

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  category: Category;
  ratio: 'wide' | 'tall';
}

/** ART 페이지: 나만의 도장 만들기 (가로 사진) */
export const STAMP_PHOTOS: Photo[] = [
  {
    src: 'images/art/stamp-christmas-gnome.jpg',
    alt: '트리, 진저브레드, 산타 모양 크리스마스 요정 도장 3종',
    caption: '크리스마스 요정 도장 3종',
    category: 'art',
    ratio: 'wide',
  },
  // 유령 도장 3종 사진을 public/images/art/ 에 넣고 아래처럼 한 줄 추가하면 바로 보입니다.
  // { src: 'images/art/stamp-ghost.jpg', alt: '유령 모양 도장 3종', caption: '유령 도장 3종', category: 'art', ratio: 'wide' },
];

/** ART 페이지: 페이스페인팅 · 타투 스티커 (세로 사진) */
export const PAINTING_PHOTOS: Photo[] = [
  {
    src: 'images/gallery/booth-painting.jpg',
    alt: '체험부스에서 어린이에게 페이스페인팅을 하는 모습',
    caption: '크리스마스 페이스페인팅 부스',
    category: 'art',
    ratio: 'tall',
  },
  {
    src: 'images/gallery/reindeer-hand.jpg',
    alt: '손등에 그린 루돌프와 썰매 페인팅',
    caption: '루돌프 썰매 손등 페인팅',
    category: 'art',
    ratio: 'tall',
  },
  {
    src: 'images/gallery/face-painting.jpg',
    alt: '볼에 페이스페인팅을 받는 어린이',
    caption: '볼에 그리는 시즌 도안',
    category: 'art',
    ratio: 'tall',
  },
  {
    src: 'images/gallery/mirror-painting.jpg',
    alt: '거울로 완성된 그림을 확인하는 어린이',
    caption: '거울로 완성 확인',
    category: 'art',
    ratio: 'tall',
  },
];

/**
 * PLAY 페이지 대표 비주얼: 마술공연 무대 사진 (16:9 가로, 잘리지 않게 그대로 보여 줌)
 * 비어 있으면 보라색 무대 배너가 대신 보입니다.
 */
export const STAGE_PHOTOS: Photo[] = [
  // 궁거랑 뮤직 나이트 무대 사진을 public/images/play/ 에 넣고 아래처럼 추가하세요.
  // { src: 'images/play/stage-1.jpg', alt: '궁거랑 뮤직 나이트 마술공연 무대', caption: '궁거랑 뮤직 나이트', category: 'play', ratio: 'wide' },
  // { src: 'images/play/stage-2.jpg', alt: '궁거랑 뮤직 나이트 관객 참여 마술', caption: '궁거랑 뮤직 나이트', category: 'play', ratio: 'wide' },
];

/** 홈 갤러리 미리보기: 최신 사진부터 사업별로 섞어서 최대 8장 */
const ALL = [...STAGE_PHOTOS, ...STAMP_PHOTOS, ...PAINTING_PHOTOS, {
  src: 'images/gallery/hand-painting.jpg',
  alt: '도안을 보며 손등에 그림을 그리는 모습',
  caption: '도안 고르고 바로 그려요',
  category: 'art',
  ratio: 'tall',
} as Photo];

export const GALLERY_PREVIEW: Photo[] = ALL.slice(0, 8);

export const CATEGORY_LABEL: Record<Category, string> = {
  art: 'ART',
  lab: 'LAB',
  play: 'PLAY',
};

/**
 * LAB 페이지: 디자인 작업물 포트폴리오
 * 사진은 public/images/lab/ 에 넣고 아래 목록에 한 줄 추가하면 됩니다.
 * 계좌번호 등 개인 정보가 보이는 원본은 올리지 말고 가림본만 사용하세요.
 */
export interface WorkGroup {
  key: string;
  title: string;
  desc: string;
  shape: 'sign' | 'poster' | 'banner';
  items: Photo[];
}

const lab = (file: string, caption: string, alt: string): Photo => ({
  src: `images/lab/${file}.webp`,
  alt,
  caption,
  category: 'lab',
  ratio: 'tall',
});

export const LAB_WORKS: WorkGroup[] = [
  {
    key: 'sign',
    title: '안내판 · 가격표',
    desc: '현장에서 한눈에 읽히는 체험부스 안내물',
    shape: 'sign',
    items: [
      lab('sign-price', '체험 가격 안내', '페이스페인팅과 타투스티커 가격을 안내하는 크리스마스 가격표'),
      lab('sign-qfair', '체험부스 이용 안내 (Q-Fair)', 'QR 대기번호 등록부터 호출까지 4단계를 안내하는 이용 안내판'),
      lab('sign-design', '체험 디자인 안내', '크리스마스 페이스페인팅과 타투스티커 도안을 모은 디자인 안내판'),
    ],
  },
  {
    key: 'poster',
    title: '포스터',
    desc: '시즌 체험 프로그램 홍보 포스터',
    shape: 'poster',
    items: [
      lab('poster-christmas-stamp', '크리스마스 도장 만들기', '산타·트리·진저브레드 피규어 도장과 만드는 순서를 담은 크리스마스 포스터'),
      lab('poster-christmas-mystamp', '크리스마스 나만의 도장 만들기', '아이 캐릭터와 피규어 도장으로 꾸민 크리스마스 체험 포스터'),
      lab('poster-halloween-stamp', '할로윈 도장 만들기', '유령 피규어 도장과 만드는 순서를 담은 할로윈 포스터'),
    ],
  },
  {
    key: 'banner',
    title: 'X배너',
    desc: '부스 앞에 세우는 세로형 배너',
    shape: 'banner',
    items: [
      lab('xbanner-stamp', '나만의 도장 만들기 배너', '크리스마스 나만의 도장 만들기 세로형 X배너'),
      lab('xbanner-mimipop', '미미팝 페이스페인팅 배너', '미미팝 페이스페인팅 세로형 X배너'),
    ],
  },
];
