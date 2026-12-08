export const AN_ASSET_BASE = '/images/immunity-tonic/autonomic';

/** 결정 3 A안: 기존 프로젝트의 동일 Figma imageRef 자산 직접 재사용 */
export const AN_REUSED_ASSETS = {
  heroLogo: '/images/custom-diet/autonomic/hero-logo.png',
  hrvTest: '/images/custom-diet/autonomic/hrv-test.png',
  hrvReport: '/images/custom-diet/autonomic/hrv-report.png',
  susunghwagang: '/images/custom-diet/autonomic/susunghwagang.png',
  clockIcon: '/images/diet-medicine/injection-discomfort/icon-clock.png',
} as const;

export interface NervousCompareCard {
  id: 'sympathetic' | 'parasympathetic';
  title: string;
  gaugeSrc: string;
  gaugeAlt: string;
  stateLabel: string;
  effectLabel: string;
  symptomLines: [string, string];
}

export const NERVOUS_COMPARE_CARDS: readonly NervousCompareCard[] = [
  {
    id: 'sympathetic',
    title: '교감신경',
    gaugeSrc: `${AN_ASSET_BASE}/sec02-gauge-sympathetic.png`,
    gaugeAlt: '교감신경 과열 상태를 나타내는 게이지 일러스트',
    stateLabel: '신경 과열',
    effectLabel: '흉상부 질병유발',
    symptomLines: ['근육통, 탈모, 안구건조증, 안면홍조,', '화병, 고혈압 등'],
  },
  {
    id: 'parasympathetic',
    title: '부교감신경',
    gaugeSrc: `${AN_ASSET_BASE}/sec02-gauge-parasympathetic.png`,
    gaugeAlt: '부교감신경 약화 상태를 나타내는 게이지 일러스트',
    stateLabel: '신경 약화',
    effectLabel: '위장장애ㆍ생식기 질환',
    symptomLines: ['소화불량, 위염, 궤양성대장염,', '전립선질환, 여성질환 등'],
  },
];

export interface BodySignalItem {
  id: string;
  title: string;
  lines: [string, string];
  iconSrc: string;
  iconAlt: string;
}

/** Figma 809:605 실제 화면 좌우 배치 순서 (2열 × 4행) */
export const BODY_SIGNAL_ITEMS: readonly BodySignalItem[] = [
  {
    id: 'head',
    title: '머리',
    lines: ['두통/어지럼증/상열감/', '안면홍조/발한'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-head.png`,
    iconAlt: '머리 부위 이상신호 3D 아이콘',
  },
  {
    id: 'skin',
    title: '피부ㆍ모발',
    lines: ['지루성 두피염/', '스트레스성 탈모'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-skin.png`,
    iconAlt: '피부와 모발 부위 이상신호 3D 아이콘',
  },
  {
    id: 'heart',
    title: '마음ㆍ호흡',
    lines: ['가슴 두근거림/과호흡/숨참/', '답답함/불안감'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-heart.png`,
    iconAlt: '마음과 호흡 부위 이상신호 3D 아이콘',
  },
  {
    id: 'neck',
    title: '목ㆍ어깨',
    lines: ['목ㆍ어깨 결림/팔 저림/', '수족냉증'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-neck.png`,
    iconAlt: '목과 어깨 부위 이상신호 3D 아이콘',
  },
  {
    id: 'urinary',
    title: '비뇨ㆍ생식기계통',
    lines: ['잦은 소변/야뇨/방광염/생리불순/', '생리전 증후군/생리통'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-urinary.png`,
    iconAlt: '비뇨·생식기계통 이상신호 3D 아이콘',
  },
  {
    id: 'digestion',
    title: '소화',
    lines: ['식욕부진/소화불량/', '명치가 막힌 느낌'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-digestion.png`,
    iconAlt: '소화 부위 이상신호 3D 아이콘',
  },
  {
    id: 'bowel',
    title: '배변',
    lines: ['묽은 변/잦은 변비/복부팽만감/', '잦은 복통/가스'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-bowel.png`,
    iconAlt: '배변 이상신호 3D 아이콘',
  },
  {
    id: 'leg',
    title: '다리',
    lines: ['하지불안 증상/', '다리시림/화끈거림'],
    iconSrc: `${AN_ASSET_BASE}/sec03-signal-leg.png`,
    iconAlt: '다리 부위 이상신호 3D 아이콘',
  },
];

export interface VulnerableTypeItem {
  id: number;
  title: string;
  descLines?: readonly string[];
  variant: 'tall' | 'compact' | 'medium';
}

/** Figma 835:64 Y좌표 순 5개 유형 (3번 카드는 원본 그대로 제목 단독) */
export const VULNERABLE_TYPE_ITEMS: readonly VulnerableTypeItem[] = [
  {
    id: 1,
    title: '완벽을 추구하고 책임감이 강합니다.',
    descLines: [
      '미리 미리 준비해야 하고, 꼼꼼해야 하며 작은 실수도 용납하기 힘들다 보니 늘 긴장, 불안 상태에',
      '있기 쉽습니다. 목 어깨도 굳어 있는 편입니다.',
    ],
    variant: 'tall',
  },
  {
    id: 2,
    title: '감정을 억제하고 잘 드러내지 않고 속으로 쌓아둡니다.',
    descLines: [
      '화나 속상한 감정을 표출하지 못하다 보니 긴 시간 마음 속에 응어리져 있고 곱씹어 생각하고',
      '부정적인 생각과 감정을 오랫동안 지니고 있습니다.',
    ],
    variant: 'tall',
  },
  {
    id: 3,
    title: '배려하고 양보하다 보니 쌓이다 보면 지쳐있는 경우가 많습니다.',
    variant: 'compact',
  },
  {
    id: 4,
    title: '너무 많은 걱정을 미리 하는 경향이 있습니다.',
    descLines: [
      '아직 일어나지 않은 일에 대해 지나치게 앞당겨 생각하고, 불안과 걱정 상태에 오래 놓여 있다보니',
      '몸이 늘 경직, 긴장되어 있어 늘 피로하고, 몸 여기 저기 아픈 경향이 있습니다.',
    ],
    variant: 'tall',
  },
  {
    id: 5,
    title: '목표 지향적이거나 일 중독 상태입니다.',
    descLines: [
      '가만히 있으면 불안하고 제대로 된 휴식과 안정을 취하지 못하다 보니 번아웃이 오기 쉽습니다.',
    ],
    variant: 'medium',
  },
];

export interface ProcessStepItem {
  step: string;
  lines: readonly string[];
  iconSrc: string;
  iconAlt: string;
  iconWidth: number;
  iconHeight: number;
  tightLetterSpacing?: boolean;
  threeLines?: boolean;
}

/** Figma 835:105 X좌표 순 STEP 01~05 */
export const PROCESS_STEP_ITEMS: readonly ProcessStepItem[] = [
  {
    step: 'STEP 01',
    lines: ['만성적', '과긴장'],
    iconSrc: `${AN_ASSET_BASE}/sec05-step01.png`,
    iconAlt: '만성적 과긴장 상태 3D 아이콘',
    iconWidth: 210,
    iconHeight: 241,
  },
  {
    step: 'STEP 02',
    lines: ['교감신경 과활성', '(항상 전투모드)'],
    iconSrc: `${AN_ASSET_BASE}/sec05-step02.png`,
    iconAlt: '교감신경 과활성 상태 3D 아이콘',
    iconWidth: 200,
    iconHeight: 241,
  },
  {
    step: 'STEP 03',
    lines: ['부교감신경', '회복 안 됨'],
    iconSrc: `${AN_ASSET_BASE}/sec05-step03.png`,
    iconAlt: '부교감신경 회복 저하 3D 아이콘',
    iconWidth: 200,
    iconHeight: 241,
    tightLetterSpacing: true,
  },
  {
    step: 'STEP 04',
    lines: ['자율신경계의', '불균형'],
    iconSrc: `${AN_ASSET_BASE}/sec05-step04.png`,
    iconAlt: '자율신경계 불균형 저울 3D 아이콘',
    iconWidth: 211,
    iconHeight: 241,
  },
  {
    step: 'STEP 05',
    lines: ['두근거림,', '어지럼,소화불량,', '수면장애 등'],
    iconSrc: `${AN_ASSET_BASE}/sec05-step05.png`,
    iconAlt: '자율신경 불균형 증상 3D 아이콘',
    iconWidth: 213,
    iconHeight: 241,
    threeLines: true,
  },
];

export interface SymptomPointItem {
  point: string;
  titleLines: readonly string[];
  subNote?: string;
  iconSrc: string;
  iconAlt: string;
  iconWidth: number;
  iconHeight: number;
  singleLineTitle?: boolean;
}

/** Figma 835:162 POINT 01~07 (1행 4개 + 2행 3개 중앙 정렬, 숨김 835:169 제외) */
export const SYMPTOM_POINT_ITEMS: readonly SymptomPointItem[] = [
  {
    point: 'POINT 01',
    titleLines: ['빈맥'],
    subNote: '(빠른 심장 박동)',
    iconSrc: `${AN_ASSET_BASE}/sec07-point01.png`,
    iconAlt: '빈맥(빠른 심장 박동) 3D 아이콘',
    iconWidth: 209,
    iconHeight: 205,
  },
  {
    point: 'POINT 02',
    titleLines: ['저혈압'],
    subNote: '(낮은 혈압)',
    iconSrc: `${AN_ASSET_BASE}/sec07-point02.png`,
    iconAlt: '저혈압(낮은 혈압) 3D 아이콘',
    iconWidth: 202,
    iconHeight: 205,
  },
  {
    point: 'POINT 03',
    titleLines: ['어지러움/', '현기증'],
    iconSrc: `${AN_ASSET_BASE}/sec07-point03.png`,
    iconAlt: '어지러움 및 현기증 3D 아이콘',
    iconWidth: 186,
    iconHeight: 205,
  },
  {
    point: 'POINT 04',
    titleLines: ['위장 운동 이상'],
    subNote: '(소화기관을 통한 음식물 이동 문제)',
    iconSrc: `${AN_ASSET_BASE}/sec07-point04.png`,
    iconAlt: '위장 운동 이상 3D 아이콘',
    iconWidth: 186,
    iconHeight: 220,
  },
  {
    point: 'POINT 05',
    titleLines: ['체온 및 발한', '조절 장애'],
    iconSrc: `${AN_ASSET_BASE}/sec07-point05.png`,
    iconAlt: '체온 및 발한 조절 장애 3D 아이콘',
    iconWidth: 179,
    iconHeight: 205,
  },
  {
    point: 'POINT 06',
    titleLines: ['수면 장애'],
    iconSrc: `${AN_ASSET_BASE}/sec07-point06.png`,
    iconAlt: '수면 장애 3D 아이콘',
    iconWidth: 186,
    iconHeight: 205,
    singleLineTitle: true,
  },
  {
    point: 'POINT 07',
    titleLines: ['방광 문제'],
    iconSrc: `${AN_ASSET_BASE}/sec07-point07.png`,
    iconAlt: '방광 문제 3D 아이콘',
    iconWidth: 186,
    iconHeight: 220,
    singleLineTitle: true,
  },
];

export interface HeartCompareCard {
  id: 'heart-heat' | 'heart-deficiency';
  headerTitle: string;
  items: readonly {
    title: string;
    descLines?: readonly string[];
  }[];
}

export const HEART_COMPARE_CARDS: readonly HeartCompareCard[] = [
  {
    id: 'heart-heat',
    headerTitle: '심장열 (화병)',
    items: [
      {
        title: '상열감',
        descLines: ['안면홍조, 뜨거움, 두통, 입마름, 탈모'],
      },
      {
        title: '심기항진',
        descLines: ['두근거림, 불안, 불안감'],
      },
      {
        title: '불면증',
        descLines: ['입면장애, 수면유지장애, 조조각성'],
      },
    ],
  },
  {
    id: 'heart-deficiency',
    headerTitle: '심기허 (우울증ㆍ무기력감)',
    items: [
      {
        title: '우울증 무기력',
        descLines: ['에너지가 방전된 듯한 번아웃 상태'],
      },
      {
        title: '소화장애 복부팽만',
        descLines: ['위장운동성 저하, 소화액 분비 감소,', '음식물 처리 속도 느려짐'],
      },
      {
        title: '체력저하부종',
      },
    ],
  },
];

export interface TreatmentItem {
  id: string;
  name: string;
  imgSrc: string;
  imgAlt: string;
  titleTopOffset: number;
  descTopOffset: number;
  lines: readonly {
    text: string;
    letterSpacing?: number;
  }[];
}

/**
 * Figma 809:828 Y좌표 순 7종 한방 관리 (숨김 809:831 습담탕 제외)
 * 결정 1에 따라 맞춤탕약·수승화강약침 포함 전체 원본 문구 그대로 유지
 */
export const TREATMENT_ITEMS: readonly TreatmentItem[] = [
  {
    id: 'tangyak',
    name: '맞춤탕약',
    imgSrc: `${AN_ASSET_BASE}/sec09-01-tangyak.png`,
    imgAlt: '진한의원 맞춤탕약 이미지',
    titleTopOffset: 28,
    descTopOffset: 110,
    lines: [
      { text: '단순한 체중 감량을 넘어 살이 찌는 원인과 개인의' },
      { text: '체질을 함께 고려한 맞춤 처방을 진행합니다. 식욕 조절과' },
      { text: '체지방 관리뿐 아니라 몸의 전반적인 균형까지 살피며,' },
      { text: '기존 한약의 강한 쓴맛과 복용 부담을 줄여 더욱 편안하고' },
      { text: '간편하게 체중 관리를 이어갈 수 있도록 돕습니다.' },
    ],
  },
  {
    id: 'simbalance',
    name: '심밸런스',
    imgSrc: `${AN_ASSET_BASE}/sec09-02-simbalance.png`,
    imgAlt: '진한의원 심밸런스 제품 이미지',
    titleTopOffset: 50,
    descTopOffset: 146,
    lines: [
      { text: '스트레스로 인해 나타나는 불면, 화병, 두근거림,' },
      { text: '불안감 등 다양한 심리적·신체적 불편 증상을' },
      { text: '완화하는 데 도움을 줍니다. 과도한 긴장을 다스리고', letterSpacing: -1.05 },
      { text: '흐트러진 자율신경계의 균형을 회복하도록 돕습니다.' },
    ],
  },
  {
    id: 'kkuljam',
    name: '꿀잠정',
    imgSrc: `${AN_ASSET_BASE}/sec09-03-kkuljam.png`,
    imgAlt: '진한의원 꿀잠정 제품 이미지',
    titleTopOffset: 40,
    descTopOffset: 126,
    lines: [
      { text: '심신의 불균형으로 인해 나타나는 불면, 긴장, 초조함,' },
      { text: '불안감, 두근거림 등 다양한 불편 증상에 사용하는 전통' },
      { text: '한방 처방인 천왕보심단을 기반으로 조제한 한약입니다.' },
      { text: '심신의 진액을 보충하고 긴장된 신경을 안정시켜 편안한' },
      { text: '수면을 돕습니다.' },
    ],
  },
  {
    id: 'menopause-sos',
    name: '갱년기 SOS',
    imgSrc: `${AN_ASSET_BASE}/sec09-04-menopause-sos.png`,
    imgAlt: '진한의원 갱년기 SOS 제품 이미지',
    titleTopOffset: 40,
    descTopOffset: 126,
    lines: [
      { text: '갱년기 증상으로 나타나는 안면홍조, 상열감, 발한,' },
      { text: '두근거림, 불안 등 다양한 불편 증상을 완화하는데 도움을' },
      { text: '줍니다. 몸속 부족한 진액을 보충하고 과도하게 올라오는' },
      { text: '열을 다스려 갱년기 시기 무너진 신체 균형을 회복하도록', letterSpacing: -1.4 },
      { text: '돕습니다.' },
    ],
  },
  {
    id: 'bogi',
    name: '보기활력정',
    imgSrc: `${AN_ASSET_BASE}/sec09-05-bogi.png`,
    imgAlt: '진한의원 보기활력정 제품 이미지',
    titleTopOffset: 50,
    descTopOffset: 146,
    lines: [
      { text: '현기증, 기력저하, 저혈압, 면역저하처럼 기혈이 쇠약한' },
      { text: '증상에 활용되는 처방입니다.' },
      { text: '무기력, 탈모, 근감소 등 기혈 쇠약형 증상을 함께 살펴' },
      { text: '떨어진 기력과 전반적인 활력 회복을 돕습니다.' },
    ],
  },
  {
    id: 'yakchim',
    name: '수승화강약침',
    imgSrc: `${AN_ASSET_BASE}/sec09-06-yakchim.png`,
    imgAlt: '진한의원 수승화강약침 시술 이미지',
    titleTopOffset: 39,
    descTopOffset: 117,
    lines: [
      { text: '수승화강약침은 위로 몰린 열을 내리고' },
      { text: '아래의 차가운 기운을 조화롭게 한다는 한의학적 원리를' },
      { text: '바탕으로 한 치료입니다. 개인의 체질과 신체 상태를' },
      { text: '고려해 약침을 적용하며, 신체 순환과 전반적인 균형을' },
      { text: '살펴 건강한 체중 관리를 돕는 것을 목표로 합니다.' },
    ],
  },
  {
    id: 'acupuncture',
    name: '침치료',
    imgSrc: `${AN_ASSET_BASE}/sec09-07-acupuncture.png`,
    imgAlt: '진한의원 침치료 시술 이미지',
    titleTopOffset: 39,
    descTopOffset: 117,
    lines: [
      { text: '개인별 증상과 신체 상태에 따라' },
      { text: '적절한 혈자리를 자극하는 치료입니다. 자율신경계의' },
      { text: '불균형으로 나타나는 두근거림, 어지러움, 소화불량,' },
      { text: '수면장애 등을 고려하여 과도한 신체 긴장을 완화하는' },
      { text: '방향으로 치료합니다.' },
    ],
  },
];
