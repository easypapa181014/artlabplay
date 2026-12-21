/**
 * 홈 "다가오는 일정" 목록
 *
 * - 새 일정: 아래 목록에 한 덩어리를 추가합니다.
 * - 끝난 일정: status 를 'done' 으로 바꾸면 "완료" 표시가 붙고 흐리게 보입니다.
 *   목록에서 아예 빼려면 그 덩어리를 지우면 됩니다.
 * - category: 'art'(코랄, #/art 로 연결) | 'lab'(민트, #/lab) | 'play'(퍼플, #/play)
 */

export interface ScheduleItem {
  date: string; // 카드에 크게 보이는 날짜
  weekday: string; // 요일 표시
  category: 'art' | 'lab' | 'play';
  place: string;
  title: string;
  status: 'upcoming' | 'done';
}

export const SCHEDULE_TITLE = '다가오는 일정 (2026년 12월)';

export const SCHEDULE: ScheduleItem[] = [
  {
    date: '12.23',
    weekday: '수',
    category: 'play',
    place: '서연이화 어린이집',
    title: '크리스마스 마술공연',
    status: 'upcoming',
  },
  {
    date: '12.24',
    weekday: '목',
    category: 'play',
    place: '약사 병설유치원',
    title: '크리스마스 마술공연',
    status: 'upcoming',
  },
  {
    date: '12.24 ~ 12.27',
    weekday: '목 ~ 일',
    category: 'art',
    place: '경주 크리스마스페어',
    title: '페이스페인팅 & 나만의 도장 만들기 체험부스',
    status: 'upcoming',
  },
];
