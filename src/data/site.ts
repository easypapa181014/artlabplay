export const CONTACT = {
  email: 'art_lab_play@naver.com',
  operator: 'ART_LAB_PLAY (아트랩플레이)',
  region: '울산',
  privacyUrl: 'privacy/',
};

export interface ServiceItem {
  title: string;
  desc: string;
  link?: { label: string; href: string };
}

export interface Service {
  id: 'art' | 'lab' | 'play';
  letter: string;
  name: string;
  sub: string;
  lead: string;
  color: string;
  soft: string;
  items: ServiceItem[];
}

export const SERVICES: Service[] = [
  {
    id: 'art',
    letter: 'A',
    name: 'ART',
    sub: '체험부스',
    lead: '현장에서 직접 만나는 즐거움',
    color: '#FF6B61',
    soft: '#FFF0EF',
    items: [
      { title: '페이스페인팅 · 타투 스티커', desc: '시즌 도안으로 볼과 손등에 그려 드리는 행사 체험부스' },
      { title: '나만의 도장 만들기', desc: '직접 그린 그림이 도장이 되는 손 체험부스' },
    ],
  },
  {
    id: 'lab',
    letter: 'L',
    name: 'LAB',
    sub: '디자인 & 행사 도구',
    lead: '보기 좋고 쓰기 쉽게',
    color: '#2BB3A0',
    soft: '#E9F8F5',
    items: [
      { title: '행사 안내판 · 가격표 디자인', desc: '멀리서도 한눈에 읽히는 부스 안내물' },
      { title: '원페이지 홈페이지 제작', desc: 'PC와 모바일 모두 깔끔한 반응형 홈페이지' },
      { title: 'QR 대기 시스템 Q-Fair', desc: 'QR 등록, 태블릿 대기판, 호출까지 한 번에 되는 현장 대기 관리' },
    ],
  },
  {
    id: 'play',
    letter: 'P',
    name: 'PLAY',
    sub: '공연 & 이벤트',
    lead: '무대 위에서 함께하는 놀이',
    color: '#7C68B8',
    soft: '#F1EEF9',
    items: [
      { title: '어린이집 · 유치원 마술공연', desc: '아이들 눈높이에 맞춘 참여형 마술 무대' },
    ],
  },
];
