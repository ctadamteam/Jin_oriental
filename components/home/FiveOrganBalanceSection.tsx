import React from 'react';
import { SectionTitle } from '../common/SectionTitle';

const ORGAN_ASSET_BASE = '/images/home/five-organ';

/** PC B-2(1320px 기준) 비례 환산 헬퍼: 1384px+에서는 Figma 원본 폰트·원형(1:1), 1024~1383px는 동기 비례 축소 */
const pcqw = (px: number) => `calc(${px} * 100cqw / 1320)`;

/** 모바일 중앙 오장 원형 다이어그램(원본 381×370.3px 기준) 비례 환산 헬퍼 */
const wcqw = (px: number) => `calc(${px} * 100cqw / 381)`;

interface OrganCircleSpec {
  id: string;
  label: string;
  icon: string;
  /** PC 1320×714 좌표계 내 원형 좌상단 위치 */
  pcLeft: number;
  pcTop: number;
  /** 모바일 381×370.3 원형 내부 좌표 */
  wheelLeft: number;
  wheelTop: number;
  iconWidth: number;
  iconHeight: number;
  iconTop: number;
}

const ORGAN_CIRCLES: readonly OrganCircleSpec[] = [
  {
    id: 'liver',
    label: '간',
    icon: `${ORGAN_ASSET_BASE}/organ-liver.png`,
    pcLeft: 523.5,
    pcTop: 114.4,
    wheelLeft: 54,
    wheelTop: 0,
    iconWidth: 72.7,
    iconHeight: 54.1,
    iconTop: 17.8,
  },
  {
    id: 'heart',
    label: '심',
    icon: `${ORGAN_ASSET_BASE}/organ-heart.png`,
    pcLeft: 689.4,
    pcTop: 114.4,
    wheelLeft: 219.9,
    wheelTop: 0,
    iconWidth: 71.7,
    iconHeight: 58.6,
    iconTop: 12.4,
  },
  {
    id: 'kidney',
    label: '신',
    icon: `${ORGAN_ASSET_BASE}/organ-kidney.png`,
    pcLeft: 469.5,
    pcTop: 277.6,
    wheelLeft: 0,
    wheelTop: 163.2,
    iconWidth: 71.7,
    iconHeight: 58.6,
    iconTop: 14.3,
  },
  {
    id: 'spleen',
    label: '비',
    icon: `${ORGAN_ASSET_BASE}/organ-spleen.png`,
    pcLeft: 743.4,
    pcTop: 277.6,
    wheelLeft: 273.9,
    wheelTop: 163.2,
    iconWidth: 71.7,
    iconHeight: 58.6,
    iconTop: 14.3,
  },
  {
    id: 'lung',
    label: '폐',
    icon: `${ORGAN_ASSET_BASE}/organ-lung.png`,
    pcLeft: 606.45,
    pcTop: 377.6,
    wheelLeft: 136.95,
    wheelTop: 263.2,
    iconWidth: 71.7,
    iconHeight: 58.6,
    iconTop: 16,
  },
];

interface OrganCardSpec {
  id: string;
  title: string;
  pcLeft: number;
  pcTop: number;
  pcWidth: number;
  pcHeight: number;
  pcLines: readonly { text: string; tighter?: boolean }[];
  mobileText: string;
}

const ORGAN_CARDS: readonly OrganCardSpec[] = [
  {
    id: 'liver',
    title: '간 (肝)',
    pcLeft: 0,
    pcTop: 0,
    pcWidth: 400,
    pcHeight: 222,
    pcLines: [
      { text: '간은 혈의 저장, 해독기능 (독소처리)' },
      { text: '스트레스 · 만성 피로 · 염증과 밀접하며' },
      { text: '갑상선 · 난소 · 자궁 · 근육의' },
      { text: '건강 상태와 연관성이 높습니다.' },
    ],
    mobileText:
      '간은 혈의 저장, 해독기능 (독소처리) 스트레스 · 만성 피로 · 염증과 밀접하며 갑상선 · 난소 · 자궁 · 근육의 건강 상태와 연관성이 높습니다.',
  },
  {
    id: 'heart',
    title: '심 (心)',
    pcLeft: 920,
    pcTop: 0,
    pcWidth: 400,
    pcHeight: 222,
    pcLines: [
      { text: '정신활동 · 자율신경계 · 열 조절과 심장' },
      { text: '기능을 연관지으며 심장에 화가 많거나 진액과', tighter: true },
      { text: '혈액이 마르면 가슴 두근거림 · 불안 · ' },
      { text: '불면증 · 숨참 등의 증상이 나타날 수 있습니다.', tighter: true },
    ],
    mobileText:
      '정신활동 · 자율신경계 · 열 조절과 심장 기능을 연관지으며 심장에 화가 많거나 진액과 혈액이 마르면 가슴 두근거림 · 불안 · 불면증 · 숨참 등의 증상이 나타날 수 있습니다.',
  },
  {
    id: 'kidney',
    title: '신 (腎)',
    pcLeft: 0,
    pcTop: 250,
    pcWidth: 400,
    pcHeight: 278,
    pcLines: [
      { text: '신장은 한의학적으로 성장·노화' },
      { text: '선천적인 요소 · 호르몬 · 신장 방광 · ' },
      { text: '자궁 · 난소 등을 포함하는 개념.' },
      { text: '신장의 기능이 약하면 수분대사가 안되고' },
      { text: '생식 · 호르몬 · 면역이상이 생깁니다.' },
    ],
    mobileText:
      '신장은 한의학적으로 성장·노화 선천적인 요소 · 호르몬 · 신장 방광 · 자궁 · 난소 등을 포함하는 개념. 신장의 기능이 약하면 수분대사가 안되고 생식 · 호르몬 · 면역이상이 생깁니다.',
  },
  {
    id: 'spleen',
    title: '비 (脾)',
    pcLeft: 920,
    pcTop: 250,
    pcWidth: 400,
    pcHeight: 278,
    pcLines: [
      { text: '비위는 음식물을 소화·흡수하여 우리 몸에' },
      { text: '필요한 기운과 영양을 받아 들이는 곳으로' },
      { text: '기혈생성의 바탕이며, 소화가 잘 안되면' },
      { text: '기혈이 부족해지고 제대로 소화되지 않은' },
      { text: '음식물은 식독 · 습담 · 담적과 같은 노폐물로' },
      { text: '됩니다.' },
    ],
    mobileText:
      '비위는 음식물을 소화·흡수하여 우리 몸에 필요한 기운과 영양을 받아 들이는 곳으로 기혈생성의 바탕이며, 소화가 잘 안되면 기혈이 부족해지고 제대로 소화되지 않은 음식물은 식독 · 습담 · 담적과 같은 노폐물로 됩니다.',
  },
  {
    id: 'lung',
    title: '폐 (肺)',
    pcLeft: 401,
    pcTop: 553,
    pcWidth: 518,
    pcHeight: 161,
    pcLines: [
      { text: '폐는 호흡을 맡고 있고 기운과 진액을 온 몸으로 퍼지도록' },
      { text: '하며 몸의 바깥을 보호하는 기능도 합니다.' },
    ],
    mobileText:
      '폐는 호흡을 맡고 있고 기운과 진액을 온 몸으로 퍼지도록 하며 몸의 바깥을 보호하는 기능도 합니다.',
  },
];

export function FiveOrganBalanceSection() {
  return (
    <section
      id="five-organ-balance"
      className="scroll-mt-28 bg-white py-14 md:py-16 lg:py-20"
      aria-labelledby="five-organ-balance-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* 최상단 영문·국문 타이틀: 기존 메인 공통 SectionTitle 규격 통일 */}
        <div id="five-organ-balance-heading">
          <SectionTitle
            subtitle="FIVE ORGAN BALANCE"
            title={
              <>
                오장(五臟)의 기능이 활발하면
                <span className="hidden sm:inline">
                  <br />
                </span>
                <span className="sm:hidden"> </span>
                인체는 회복력 · 항상성이 좋아집니다
              </>
            }
            className="mb-8 md:mb-14 lg:mb-16"
          />
        </div>

        {/* ====================================================================
            [PC 전용 — 1024px+] B-2 (1320px 좌우 끝선 통일 + Figma 원본 폰트·원형 유지)
           ==================================================================== */}
        <div
          className="hidden lg:block mx-auto w-full max-w-[1320px]"
          style={{ containerType: 'inline-size' }}
        >
          <div className="relative w-full" style={{ height: pcqw(714) }}>
            {/* 점선 외곽 궤도 원 + 5개 꺾은 연결선 (z-0: 원형·카드 뒤에서 자연스럽게 접속) */}
            <svg
              viewBox="0 0 1320 714"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              {/* 중앙 주변 점선 원 (Figma 807:485 — 지름 269.5, stroke #7D90A8 2px dash 4 4) */}
              <circle
                cx="660"
                cy="284"
                r="134.75"
                stroke="#7D90A8"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* 간 설명 카드 → 간 원형 연결선 */}
              <path
                d="M 400 108 H 435 V 171 H 532"
                stroke="#083560"
                strokeWidth="2"
              />
              {/* 심 설명 카드 → 심 원형 연결선 */}
              <path
                d="M 920 108 H 885 V 171 H 788"
                stroke="#083560"
                strokeWidth="2"
              />
              {/* 신 설명 카드 → 신 원형 연결선 */}
              <path
                d="M 400 389 H 435 V 331 H 478"
                stroke="#083560"
                strokeWidth="2"
              />
              {/* 비 설명 카드 → 비 원형 연결선 */}
              <path
                d="M 920 389 H 885 V 331 H 842"
                stroke="#083560"
                strokeWidth="2"
              />
              {/* 폐 설명 카드 → 폐 원형 수직 연결선 */}
              <path
                d="M 660 553 V 478"
                stroke="#083560"
                strokeWidth="2"
              />
            </svg>

            {/* 중앙 남색 원 (오장 / 五臟 — Figma 807:486~488) */}
            <div
              className="absolute z-10 flex flex-col items-center justify-center rounded-full bg-[#083560] text-center text-white"
              style={{
                left: pcqw(586.85),
                top: pcqw(210.85),
                width: pcqw(146.3),
                height: pcqw(146.3),
              }}
            >
              <span
                className="font-bold text-white"
                style={{
                  fontSize: pcqw(40),
                  lineHeight: pcqw(44),
                  letterSpacing: pcqw(-2),
                }}
              >
                오장
              </span>
              <span
                className="font-medium text-white/50"
                style={{
                  fontSize: pcqw(23),
                  lineHeight: pcqw(28),
                  letterSpacing: pcqw(-1.15),
                }}
              >
                五臟
              </span>
            </div>

            {/* 5개 장기 원형 아이콘 노드 (간·심·신·비·폐 — Figma 807:489~503) */}
            {ORGAN_CIRCLES.map((organ) => (
              <div
                key={organ.id}
                className="absolute z-10 rounded-full bg-[#BBCFE7]"
                style={{
                  left: pcqw(organ.pcLeft),
                  top: pcqw(organ.pcTop),
                  width: pcqw(107.1),
                  height: pcqw(107.1),
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={organ.icon}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 object-contain"
                  style={{
                    top: pcqw(organ.iconTop),
                    width: pcqw(organ.iconWidth),
                    height: pcqw(organ.iconHeight),
                  }}
                />
                <span
                  className="absolute inset-x-0 text-center font-normal text-[#083560]"
                  style={{
                    top: pcqw(74.5),
                    fontSize: pcqw(20),
                    lineHeight: pcqw(20),
                    letterSpacing: pcqw(-1),
                  }}
                >
                  {organ.label}
                </span>
              </div>
            ))}

            {/* 오장 설명 카드 5개 (Figma 807:504, 513, 529, 539, 522) */}
            {ORGAN_CARDS.map((card) => (
              <article
                key={card.id}
                className="absolute z-10 bg-[#F2F5F8]"
                style={{
                  left: pcqw(card.pcLeft),
                  top: pcqw(card.pcTop),
                  width: pcqw(card.pcWidth),
                  height: pcqw(card.pcHeight),
                  borderRadius: pcqw(10),
                  paddingTop: pcqw(28),
                  paddingLeft: pcqw(30),
                  paddingRight: pcqw(26),
                }}
              >
                <div
                  className="flex items-center"
                  style={{ gap: pcqw(8), marginBottom: pcqw(22) }}
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 bg-[#083560]"
                    style={{ width: pcqw(5), height: pcqw(30) }}
                  />
                  <h3
                    className="font-semibold text-[#083560]"
                    style={{
                      fontSize: pcqw(30),
                      lineHeight: pcqw(30),
                      letterSpacing: pcqw(-1.5),
                    }}
                  >
                    {card.title}
                  </h3>
                </div>

                <p
                  className="font-normal text-[#161616]"
                  style={{
                    fontSize: pcqw(20),
                    lineHeight: pcqw(30),
                    letterSpacing: pcqw(-1),
                  }}
                >
                  {card.pcLines.map((line, idx) => (
                    <React.Fragment key={idx}>
                      {line.tighter ? (
                        <span style={{ letterSpacing: pcqw(-1.5) }}>
                          {line.text}
                        </span>
                      ) : (
                        line.text
                      )}
                      {idx < card.pcLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </article>
            ))}

            {/* 카드 경계 연결점 원 5개 (z-20: 카드 가장자리 정중앙) */}
            <svg
              viewBox="0 0 1320 714"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            >
              <circle cx="400" cy="108" r="5" fill="#083560" />
              <circle cx="920" cy="108" r="5" fill="#083560" />
              <circle cx="400" cy="389" r="5" fill="#083560" />
              <circle cx="920" cy="389" r="5" fill="#083560" />
              <circle cx="660" cy="553" r="5" fill="#083560" />
            </svg>
          </div>
        </div>

        {/* ====================================================================
            [모바일·태블릿 전용 — < 1024px] 순수 피그마 원형 (디벨롭 추가 요소 없음)
           ==================================================================== */}
        <div className="lg:hidden">
          {/* 중앙 오장 원형 인포그래픽 (원본 381×370.3 비율 및 5장기 위치 그대로 유지) */}
          <div
            className="mx-auto mb-8 w-full max-w-[320px] sm:max-w-[356px] md:max-w-[381px]"
            style={{ containerType: 'inline-size' }}
          >
            <div className="relative w-full" style={{ height: wcqw(370.3) }}>
              {/* 점선 궤도 원 */}
              <svg
                viewBox="0 0 381 370.3"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full"
              >
                <circle
                  cx="190.5"
                  cy="169.6"
                  r="134.75"
                  stroke="#7D90A8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* 중앙 남색 원 (오장 / 五臟) */}
              <div
                className="absolute z-10 flex flex-col items-center justify-center rounded-full bg-[#083560] text-center text-white"
                style={{
                  left: wcqw(117.35),
                  top: wcqw(96.45),
                  width: wcqw(146.3),
                  height: wcqw(146.3),
                }}
              >
                <span
                  className="font-bold text-white"
                  style={{
                    fontSize: wcqw(40),
                    lineHeight: wcqw(44),
                    letterSpacing: wcqw(-2),
                  }}
                >
                  오장
                </span>
                <span
                  className="font-medium text-white/50"
                  style={{
                    fontSize: wcqw(23),
                    lineHeight: wcqw(28),
                    letterSpacing: wcqw(-1.15),
                  }}
                >
                  五臟
                </span>
              </div>

              {/* 5개 장기 원형 (간·심·신·비·폐) */}
              {ORGAN_CIRCLES.map((organ) => (
                <div
                  key={organ.id}
                  className="absolute z-10 rounded-full bg-[#BBCFE7]"
                  style={{
                    left: wcqw(organ.wheelLeft),
                    top: wcqw(organ.wheelTop),
                    width: wcqw(107.1),
                    height: wcqw(107.1),
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={organ.icon}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 object-contain"
                    style={{
                      top: wcqw(organ.iconTop),
                      width: wcqw(organ.iconWidth),
                      height: wcqw(organ.iconHeight),
                    }}
                  />
                  <span
                    className="absolute inset-x-0 text-center font-normal text-[#083560]"
                    style={{
                      top: wcqw(74.5),
                      fontSize: wcqw(20),
                      lineHeight: wcqw(20),
                      letterSpacing: wcqw(-1),
                    }}
                  >
                    {organ.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 5개 오장 설명 카드 (간 → 심 → 신 → 비 → 폐, 순수 피그마 카드 디자인) */}
          <div className="mx-auto max-w-[680px] space-y-3 sm:space-y-4">
            {ORGAN_CARDS.map((card) => (
              <article
                key={card.id}
                className="rounded-[10px] bg-[#F2F5F8] p-5 sm:p-6"
              >
                <div className="mb-3 flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-[22px] w-[4px] shrink-0 bg-[#083560]"
                  />
                  <h3 className="text-[20px] sm:text-[22px] font-semibold leading-none tracking-[-0.05em] text-[#083560]">
                    {card.title}
                  </h3>
                </div>
                <p className="text-[15px] sm:text-[16px] font-normal leading-[1.6] tracking-[-0.04em] text-[#161616] break-keep">
                  {card.mobileText}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
