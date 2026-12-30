export const DG_ASSET_BASE = '/images/immunity-tonic/digestive';

export const CLINICAL_MEANINGS = [
  {
    num: '01',
    title: '복부는 동맥혈과 정맥혈의 교류처',
    descLines: [
      '복부의 세로중심선에 해당하는 부분이 복부대동맥 근처로 심장에서 나간 혈액이 뇌 혹은 복부 중요 장기로의 공급 상황을',
      '반영하기 때문',
    ],
  },
  {
    num: '02',
    title: '소화기계 특히 소장, 간 등이 면역 기능과 관련',
  },
  {
    num: '03',
    title: '복부는 오장육부의 집결지',
  },
  {
    num: '04',
    title: '장벽의 평활근의 이완과 수축은 내부 장기의 건강 상태를 반영',
  },
] as const;

export interface AbdominalExamItem {
  id: string;
  side: 'left' | 'right';
  image: string;
  organLabel: string;
  organLeftPct: number;
  organTopPct: number;
  areaLabel: string;
  symptomLines: string[];
  subLabel?: string;
  alt: string;
}

export const ABDOMINAL_EXAM_ITEMS: AbdominalExamItem[] = [
  {
    id: 'liver',
    side: 'left',
    image: `${DG_ASSET_BASE}/sec04-exam-01-liver.png`,
    organLabel: '간',
    organLeftPct: (147 / 449) * 100,
    organTopPct: (87 / 283) * 100,
    areaLabel: '오른쪽 갈비뼈 밑',
    symptomLines: ['간기능 저하,', '간피로'],
    subLabel: '- 간열, 어혈',
    alt: '오른쪽 갈비뼈 밑 간 부위 복부 진찰 사진',
  },
  {
    id: 'epigastrium',
    side: 'right',
    image: `${DG_ASSET_BASE}/sec04-exam-02-epigastrium.png`,
    organLabel: '명치부근',
    organLeftPct: (167 / 449) * 100,
    organTopPct: (87 / 283) * 100,
    areaLabel: '명치부근',
    symptomLines: ['역류성 식도염,', '신경성 위염'],
    subLabel: '- 위염',
    alt: '명치부근 복부 진찰 사진',
  },
  {
    id: 'small-intestine',
    side: 'left',
    image: `${DG_ASSET_BASE}/sec04-exam-03-small-intestine.png`,
    organLabel: '소장',
    organLeftPct: (183 / 449) * 100,
    organTopPct: (192 / 283) * 100,
    areaLabel: '배꼽주위',
    symptomLines: ['장운동성 저하,', '장명,', '복부팽만감, 가스'],
    subLabel: '- 담적, 습담',
    alt: '배꼽주위 소장 부위 복부 진찰 사진',
  },
  {
    id: 'stomach',
    side: 'right',
    image: `${DG_ASSET_BASE}/sec04-exam-04-stomach.png`,
    organLabel: '위',
    organLeftPct: (244 / 449) * 100,
    organTopPct: (62 / 283) * 100,
    areaLabel: '명치와 배꼽사이 중간',
    symptomLines: ['기능성, 운동성', '소화불량증'],
    subLabel: '- 식적',
    alt: '명치와 배꼽사이 중간 위 부위 복부 진찰 사진',
  },
  {
    id: 'uterus',
    side: 'left',
    image: `${DG_ASSET_BASE}/sec04-exam-05-uterus.png`,
    organLabel: '자궁',
    organLeftPct: (224 / 449) * 100,
    organTopPct: (108 / 283) * 100,
    areaLabel: '아랫배',
    symptomLines: ['생리불순, 생리통,', '냉대하'],
    subLabel: '- 자궁냉, 어혈',
    alt: '아랫배 자궁 부위 복부 진찰 사진',
  },
  {
    id: 'colon',
    side: 'right',
    image: `${DG_ASSET_BASE}/sec04-exam-06-colon.png`,
    organLabel: '대장',
    organLeftPct: (255 / 449) * 100,
    organTopPct: (29 / 283) * 100,
    areaLabel: '우, 좌측 아랫배',
    symptomLines: ['변비'],
    alt: '우, 좌측 아랫배 대장 부위 복부 진찰 사진',
  },
];

export const REFLUX_SYMPTOMS_LEFT = [
  '속이 자주 쓰리다못해 아프다',
  '신 트림과 신물이 계속 나온다',
  '더부룩하고 소화가 안된다',
  '쉰 목소리가 난다',
] as const;

export const REFLUX_SYMPTOMS_RIGHT = [
  '목에 이물감이 느껴진다',
  '가슴 통증이 있고 답답하다',
  '헛구역질과 기침이 난다',
  '공복, 식후에 더욱 심하다',
] as const;

export interface RxCardItem {
  name: string;
  image: string;
  alt: string;
}

export const REFLUX_RX_CARDS: RxCardItem[] = [
  {
    name: '반하사심탕',
    image: `${DG_ASSET_BASE}/sec05-rx-01-banha.png`,
    alt: '반하사심탕 연조엑스 스틱 패키지',
  },
  {
    name: '개울화담전',
    image: `${DG_ASSET_BASE}/sec05-rx-02-gaeul.png`,
    alt: '개울화담전 스틱 차와 찻잔',
  },
  {
    name: '속시원정',
    image: `${DG_ASSET_BASE}/sec05-rx-03-soksiwon.png`,
    alt: '속시원정 한방 소화제',
  },
  {
    name: '맞춤탕약',
    image: `${DG_ASSET_BASE}/sec05-rx-04-tangyak.png`,
    alt: '진한의원 맞춤탕약',
  },
];

export const GASTRIC_ENDO_STAGES = [
  {
    label: '정상적인 위',
    image: `${DG_ASSET_BASE}/sec06-endo-01-normal.png`,
    alt: '위내시경으로 본 정상적인 위 점막',
  },
  {
    label: '위축성 위염',
    image: `${DG_ASSET_BASE}/sec06-endo-02-atrophic.png`,
    alt: '위내시경으로 본 위축성 위염 점막',
  },
  {
    label: '장상피화생',
    image: `${DG_ASSET_BASE}/sec06-endo-03-metaplasia.png`,
    alt: '위내시경으로 본 장상피화생 점막',
  },
] as const;

export const NSAID_ITEMS = [
  {
    name: '이부프로펜',
    image: `${DG_ASSET_BASE}/sec06-nsaid-01-ibuprofen.png`,
    isCapsule: true,
    alt: '이부프로펜 캡슐 아이콘',
  },
  {
    name: '나프록센',
    image: `${DG_ASSET_BASE}/sec06-nsaid-02-naproxen.png`,
    isCapsule: false,
    alt: '나프록센 알약 아이콘',
  },
  {
    name: '디클로페낙',
    image: `${DG_ASSET_BASE}/sec06-nsaid-03-diclofenac.png`,
    isCapsule: false,
    alt: '디클로페낙 알약 아이콘',
  },
  {
    name: '아스피린',
    image: `${DG_ASSET_BASE}/sec06-nsaid-04-aspirin.png`,
    isCapsule: false,
    alt: '아스피린 알약 아이콘',
  },
] as const;

export const IBS_CAUSES_LEFT = [
  '내장 감각의 과민성 증가',
  '위장관 팽창도 감소',
] as const;

export const IBS_CAUSES_RIGHT = [
  '위장관 운동의 변화',
  '정신적 스트레스',
] as const;

export const IBS_SYMPTOMS = [
  '대장 내시경 촬영을 해도 이상이 없다.',
  '식사후 복통 및 복부 팽만감이 있다.',
  '식사후 설사 및 변비 등의 배변장애 증상이 생긴다.',
  '배변 후 증상이 좋아진다.',
  '잦은 트림이 생긴다.',
  '잦은 방귀가 나온다.',
  '복부 팽만감 및 가스가 차는 느낌이 난다.',
  '변 누고 나서도 시원한 느낌이 적다(후중감).',
  '1일 3번 이상 변의를 느껴 화장실에 간다.',
] as const;

export const IBS_TYPES = [
  {
    name: '복통형',
    image: `${DG_ASSET_BASE}/sec07-type-01-pain.png`,
    descLines: [
      '대장 운동을 통해 변을 배출하지 못해 꽉 막혀 있어',
      '팽만감 외에도 만성적인 복통을 동반한다.',
    ],
    alt: '복통형 장 건강 아이콘',
  },
  {
    name: '가스형',
    image: `${DG_ASSET_BASE}/sec07-type-02-gas.png`,
    descLines: [
      '배 안에 가스가 차고 배가 부풀어 올라 팽만감이나',
      '팽만감으로 인한 불편함을 동반한다.',
    ],
    alt: '가스형 장 건강 아이콘',
  },
  {
    name: '설사형',
    image: `${DG_ASSET_BASE}/sec07-type-03-diarrhea.png`,
    descLines: [
      '긴장되는 일이나 스트레스를 받을 때 갑자기 설사를 하는',
      '경우가 있습니다.',
    ],
    alt: '설사형 장 건강 아이콘',
  },
  {
    name: '변비 혼합형',
    image: `${DG_ASSET_BASE}/sec07-type-04-mixed.png`,
    descLines: [
      '설사와 변비 두 가지 증상이 번갈아 가면서 나타나서 심할 경우',
      '탈수 및 만성 복통을 동반합니다.',
    ],
    alt: '변비 혼합형 장 건강 아이콘',
  },
] as const;

export const IBS_RX_CARDS: RxCardItem[] = [
  {
    name: '간-소장해독',
    image: `${DG_ASSET_BASE}/sec07-rx-01-detox.png`,
    alt: '간-소장해독 한약 제품',
  },
  {
    name: '수독환',
    image: `${DG_ASSET_BASE}/sec07-rx-02-sudok.png`,
    alt: '진한의원 수독환 제품',
  },
  {
    name: '속시원정',
    image: `${DG_ASSET_BASE}/sec05-rx-03-soksiwon.png`,
    alt: '속시원정 한방 소화제',
  },
  {
    name: '맞춤탕약',
    image: `${DG_ASSET_BASE}/sec05-rx-04-tangyak.png`,
    alt: '진한의원 맞춤탕약',
  },
];

export const CONSTIPATION_SYMPTOMS_LEFT = [
  '변이 잘 나오지 않는다.',
  '배변 시 과도한 힘을 준다.',
  '딱딱한 변을 본다.',
] as const;

export const CONSTIPATION_SYMPTOMS_RIGHT = [
  '대변을 보고 싶지만 배출이 잘 안된다.',
  '완전하게 변이 배출되지 않는다.',
  '화장실에서 머무는 시간이 길다.',
] as const;

export const CONSTIPATION_CAUSES = [
  '항문질환',
  '임신',
  '약물',
  '대장질환',
  '식습관',
  '신경성',
] as const;

export const CONSTIPATION_STAGES = [
  '액체상태',
  '죽 상태',
  '반유동상태',
  '고형화',
  '단단한 변',
] as const;

export const LAXATIVE_COLUMNS = [
  '팽창성 변비약',
  '삼투성 변비약',
  '염류성 변비약',
  '자극성 변비약',
] as const;

export interface LaxativeTableRow {
  label: string;
  heightFigma: number;
  cells: Array<{ lines: string[]; tightTracking?: boolean }>;
}

export const LAXATIVE_TABLE_ROWS: LaxativeTableRow[] = [
  {
    label: '작용 방법',
    heightFigma: 118,
    cells: [
      { lines: ['변의 부피를', '키워서 밀어내기'] },
      { lines: ['수분을 끌어당겨서', '부피와 수분 증가'] },
      { lines: ['대장 내 염분 농도', '증가 → 수분 증가'] },
      { lines: ['대장을 자극해서', '배변 유도'] },
    ],
  },
  {
    label: '작용 시간',
    heightFigma: 59,
    cells: [
      { lines: ['1~3일 후'] },
      { lines: ['1~3일 후'] },
      { lines: ['30분~6시간 후'] },
      { lines: ['7~8시간 뒤'] },
    ],
  },
  {
    label: '주요 성분',
    heightFigma: 59,
    cells: [
      { lines: ['차전자피 등'] },
      { lines: ['락툴로오스'] },
      { lines: ['마그네슘 등'] },
      { lines: ['비사코딜, 센나 등'] },
    ],
  },
  {
    label: '참고',
    heightFigma: 151,
    cells: [
      { lines: ['물 많이 마시기!', '임산부 OK'] },
      { lines: ['물 많이 마시기!', '소아, 임산부도 OK'] },
      { lines: ['물 많이 마시기!', '우유나 칼슘과', '같이 먹지 않기'] },
      { lines: ['복통이 생길 수 있음!', '7일 이내로 복용!'], tightTracking: true },
    ],
  },
  {
    label: '주요 제품',
    heightFigma: 118,
    cells: [
      { lines: ['아락실, 아기오과립,', '변쾌락 등'] },
      { lines: ['듀락칸이지,', '포탈락, 장쾌락 등'] },
      { lines: ['마그밀, 신일엠 등'] },
      { lines: ['둘코락스, 메이킨큐,', '센코딜, 아락실큐 등'], tightTracking: true },
    ],
  },
];

export const LAXATIVE_SIDE_EFFECTS = [
  {
    name: '대장 흑색증',
    descLines: ['대장 점막에 갈색 색소가 침착되는 현상'],
  },
  {
    name: '장 무력증',
    descLines: ['장의 연동운동 기능이 저하되어 스스로 배변하기', '어려워지는 상태'],
  },
  {
    name: '전해질 및 수분 손실',
    descLines: ['체내 수분과 전해질 불균형 유발'],
  },
  {
    name: '심리적 의존성 및 반동성 변비',
    descLines: ['약물 없이는 배변이 힘들어지거나 증상이 악화', '되는 현상'],
  },
] as const;

export const CONSTIPATION_RX_CARDS: RxCardItem[] = [
  {
    name: '숙변환',
    image: `${DG_ASSET_BASE}/sec08-rx-01-sukbyeon.png`,
    alt: '진한의원 숙변환 약포장',
  },
  {
    name: '배사라정',
    image: `${DG_ASSET_BASE}/sec08-rx-02-baesara.png`,
    alt: '진한의원 배사라정 한방 제품',
  },
];
