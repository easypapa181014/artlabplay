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
  soon?: boolean;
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
    sub: '체험 & 공연',
    lead: '현장에서 직접 만나는 즐거움',
    color: '#FF6B61',
    soft: '#FFF0EF',
    items: [
      { title: '페이스페인팅 · 타투 스티커', desc: '시즌 도안으로 볼과 손등에 그려 드리는 행사 체험부스' },
      { title: '나만의 도장 만들기', desc: '직접 그린 그림이 도장이 되는 손 체험부스' },
      { title: '어린이집 · 유치원 마술공연', desc: '아이들 눈높이에 맞춘 참여형 마술 무대' },
    ],
  },
  {
    id: 'lab',
    letter: 'L',
    name: 'LAB',
    sub: '디자인 & 웹',
    lead: '보기 좋고 쓰기 쉽게',
    color: '#2BB3A0',
    soft: '#E9F8F5',
    items: [
      { title: '행사 안내판 · 가격표 디자인', desc: '멀리서도 한눈에 읽히는 부스 안내물' },
      {
        title: '원페이지 홈페이지 제작 · 리뉴얼',
        desc: 'PC와 모바일 모두 깔끔한 반응형 홈페이지',
        link: { label: '고에듀쓰 리뉴얼 미리보기', href: 'https://easypapa181014.github.io/goeduth-renewal/' },
      },
      { title: 'QR 대기 시스템 Q-Fair', desc: 'QR 등록, 태블릿 대기판, 호출까지 한 번에 되는 현장 대기 관리' },
    ],
  },
  {
    id: 'play',
    letter: 'P',
    name: 'PLAY',
    sub: '앱 & 게임',
    lead: '손안에서 즐기는 놀이',
    color: '#7C68B8',
    soft: '#F1EEF9',
    items: [
      { title: '키즈홈 (KidsHome)', desc: '아이 폰을 안전하게 쓰게 해 주는 키즈 런처', soon: true },
      { title: '방치형 RPG 《말랑 기사단》', desc: '말랑한 기사들을 모으고 키우는 방치형 게임', soon: true },
      { title: '마술 공연 앱 시리즈', desc: '무대 마술을 위한 공연용 앱 모음', soon: true },
    ],
  },
];
