export const CONTACT = {
  email: 'art_lab_play@naver.com',
  operator: 'ART_LAB_PLAY (아트랩플레이)',
  region: '울산',
  privacyUrl: 'privacy/',
};

export const mailto = (subject: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(`[ART_LAB_PLAY] ${subject}`)}`;

export interface ServiceItem {
  title: string;
  desc: string;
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
      { title: '가족 행사 · 야외 축제 공연', desc: '마술과 풍선으로 관객과 함께 만드는 무대' },
    ],
  },
];

export const serviceById = (id: Service['id']) => SERVICES.find((s) => s.id === id)!;

/** 홈: 진행 절차 */
export const PROCESS = [
  { title: '문의', desc: '이메일로 행사 날짜, 지역, 예상 인원, 원하는 프로그램을 알려 주세요.' },
  { title: '상담 · 맞춤 기획', desc: '행사 성격과 공간에 맞춰 구성과 견적을 안내해 드립니다.' },
  { title: '현장 진행 · 제작', desc: '약속한 날 현장을 운영하거나, 디자인·홈페이지를 제작합니다.' },
  { title: '마무리', desc: '현장 정리와 결과물 전달까지 깔끔하게 마칩니다.' },
];

/** 홈: 자주 묻는 질문 */
export const FAQ = [
  {
    q: '어느 지역까지 출장이 가능한가요?',
    a: '울산을 중심으로 경주 등 인근 지역까지 찾아갑니다. 그 밖의 지역은 일정과 함께 문의해 주세요.',
  },
  {
    q: '행사 쪽에서 따로 준비할 것이 있나요?',
    a: '체험·공연에 필요한 재료와 도구는 저희가 챙겨 갑니다. 테이블, 공간, 전원 같은 현장 여건은 상담 때 함께 확인합니다.',
  },
  {
    q: '진행 시간과 참여 인원은 어떻게 정하나요?',
    a: '행사 규모와 참여 인원, 일정에 맞춰 진행 시간과 운영 방식을 조율합니다.',
  },
  {
    q: '견적은 어떻게 받나요?',
    a: `${CONTACT.email}로 행사 날짜, 지역, 예상 인원, 원하는 프로그램을 보내 주시면 맞춤 견적을 안내해 드립니다.`,
  },
];

/** ART: 체험 진행 3단계 */
export const ART_STEPS = [
  { title: '접수', desc: '부스에서 접수하고 순서를 기다려요.' },
  { title: '도안 선택', desc: '시즌·캐릭터 도안 중 마음에 드는 그림을 골라요.' },
  { title: '완성', desc: '그림을 그리거나 도장을 찍어 나만의 작품을 완성해요.' },
];

/** LAB: Q-Fair 현장 사용 흐름 */
export const QFAIR_STEPS = [
  { icon: '📱', title: 'QR 스캔', desc: '부스 앞 QR을 휴대폰으로 찍으면 바로 대기 등록이 돼요.' },
  { icon: '📋', title: '대기 현황 확인', desc: '내 순서와 남은 팀 수를 휴대폰과 태블릿 대기판에서 확인해요.' },
  { icon: '🔔', title: '호출 · 입장', desc: '차례가 되면 호출을 받고 바로 입장해요. 줄 서서 기다릴 필요가 없어요.' },
];

/** PLAY: 공연 구성 안내 */
export const PLAY_INFO = [
  { title: '추천 대상', desc: '어린이집 · 유치원, 가족 행사, 지역 축제와 야외 무대' },
  { title: '소요 시간 조율', desc: '행사 일정과 관객 연령에 맞춰 공연 길이를 맞춥니다.' },
  { title: '참여형 무대 분위기', desc: '아이들이 무대에 함께 올라 마술과 풍선을 직접 경험해요.' },
];
