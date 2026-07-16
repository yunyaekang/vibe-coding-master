export interface Instructor {
  id: string;
  name: string;
  birth: string;
  phone: string;
  email: string;
  role: string;
  career: string[];
}

export const instructors: Instructor[] = [
  {
    id: 'kang',
    name: '강연례',
    birth: '1957.08.18',
    phone: '010-5308-6815',
    email: '96120100@hanmail.net',
    role: 'AI활용 기업교육전문가 · 특임교수',
    career: [
      '글로벌사이버대학교 공학사',
      '글로벌사이버대학교 대외협력 특임교수',
      '㈜인카금융 지라이프본부 이사',
      '㈜한국강사교교육진흥원 선임연구원 및 전임강사',
      '한국AI영상협회 및 AI리터러시 강사협회 부회장',
      'ICT 이노베이션 과정 수료 및 AI 활용 기업교육 전문가',
      '국제 Filmfreeway SIAFF 포스터 부문 우수상',
      '전국 사이버대학교 AI활용 수기 공모전 최우수상',
    ],
  },
  {
    id: 'seo',
    name: '서희경',
    birth: '1973.07.17',
    phone: '010-2788-2911',
    email: 'pd1shk@naver.com',
    role: 'AI 콘텐츠 제작 전문 · 겸임교수',
    career: [
      '경희대학교 공공대학원 석사',
      '초당대학교 웰니스라이프학부 메이크업크리에이티브(AI 콘텐츠 제작) 겸임교수',
      '서울·인천공공의소 강사(업무 자동화)',
      '경기인력개발원 중소기업 AX확산센터 AI 훈련코치',
      'NCS 및 KDT 등록 강사(정보통신)',
      '저서 「AI 트렌드」 외 다수',
      '제7회 하남 음악 영화제 국회의원상 등 다수 수상',
      'Art Intelligence: Crossover senses 전시(이미지 및 Trailer)',
    ],
  },
  {
    id: 'yoo',
    name: '유경화',
    birth: '1970.03.09',
    phone: '010-3409-6116',
    email: 'wowtinasem@gmail.com',
    role: '디지털AI 교육역량 전문 강사 · 박사과정',
    career: [
      '호서대학교 대학원 석사 / 교육컨설팅 전공',
      '공주대학교 대학원 박사과정 / 컴퓨터공학 전공',
      '㈜도엠정보 미래전략총장 이사',
      '서울중부교육지원청 디지털AI 교육역량강화 연수 강사',
      '충청남도교육청 디지털AI 교육역량강화 연수 강사 외 다수',
      'NCS 및 KDT 등록 강사(인공지능 부문)',
      '저서 「1400만 직장인을 위한 챗GPT 프롬프트」 외 다수',
    ],
  },
];
