'use client';

import React from 'react';

const ASSET_BASE = '/images/main/popup/december';

/** PC(840×540 Figma 889:114 기준) 비례 환산 헬퍼 (transform: scale / zoom 미사용) */
const hcqw = (px: number) => `calc(${px} * 100cqw / 840)`;

/** 모바일(360px 콘텐츠 폭 기준) 비례 환산 헬퍼 */
const mhcqw = (px: number) => `calc(${px} * 100cqw / 360)`;

type CalendarDayVariant = 'normal' | 'sunday' | 'clinic' | 'holiday';

interface CalendarDayItem {
  day: string;
  variant: CalendarDayVariant;
  /** 연도 전환 표기 (예: '2027년') */
  yearLabel?: string;
  /** 상태 문구 (예: '정상진료', '휴진') */
  statusLabel?: string;
  /** 진료 시간 (예: '09:30~14:00') */
  timeLabel?: string;
}

interface HolidayNoticeData {
  clinicName: string;
  monthLabel: string;
  monthColor: string;
  titleSuffix: string;
  footerNotice: string;
  weekdays: readonly string[];
  weeks: readonly (readonly CalendarDayItem[])[];
}

/**
 * 월별 휴진 안내 데이터 (추후 월·일정 변경 시 이미지 재생성 없이 이 객체만 수정)
 * - 기준: Figma 889:114 (12월 휴진)
 * - 사용자 확정: 28일(월)은 다른 평일과 동일하게 검정(#000000) Regular 통일,
 *   24일·31일은 피그마 원문 그대로 '정상진료 / 09:30~14:00' 유지
 */
export const HOLIDAY_NOTICE_DATA: HolidayNoticeData = {
  clinicName: '진한의원',
  monthLabel: '12월',
  monthColor: '#E24844',
  titleSuffix: '진료 및 휴진 안내',
  footerNotice: '진료 및 예약에 착오없으시길 바랍니다.',
  weekdays: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
  weeks: [
    [
      { day: '20', variant: 'sunday' },
      { day: '21', variant: 'normal' },
      { day: '22', variant: 'normal' },
      { day: '23', variant: 'normal' },
      {
        day: '24',
        variant: 'clinic',
        statusLabel: '정상진료',
        timeLabel: '09:30~14:00',
      },
      {
        day: '25',
        variant: 'holiday',
        statusLabel: '휴진',
      },
      { day: '26', variant: 'normal' },
    ],
    [
      { day: '27', variant: 'sunday' },
      { day: '28', variant: 'normal' },
      { day: '29', variant: 'normal' },
      { day: '30', variant: 'normal' },
      {
        day: '31',
        variant: 'clinic',
        statusLabel: '정상진료',
        timeLabel: '09:30~14:00',
      },
      {
        day: '1',
        variant: 'holiday',
        yearLabel: '2027년',
        statusLabel: '휴진',
      },
      { day: '2', variant: 'normal' },
    ],
  ],
};

interface DecoLayer {
  id: string;
  src: string;
  left: number;
  width: number;
  height: number;
  anchor: 'top' | 'bottom';
  /** anchor==='top'일 때 상단 Y, anchor==='bottom'일 때 하단 오프셋(540 - (y + h)) */
  offsetY: number;
}

/** PC 후면 장식 (달력 카드 뒤 z-0, Figma 889:169 ~ 889:187) */
const PC_BG_DECOS: readonly DecoLayer[] = [
  { id: '889:169', src: `${ASSET_BASE}/dec_ribbon_tl.png`, left: 0, width: 198, height: 163, anchor: 'top', offsetY: -10 },
  { id: '889:178', src: `${ASSET_BASE}/dec_star_tr.png`, left: 613, width: 143, height: 80, anchor: 'top', offsetY: 0 },
  { id: '889:172', src: `${ASSET_BASE}/dec_pine_tr_side.png`, left: 781, width: 59, height: 134, anchor: 'top', offsetY: -4 },
  { id: '889:175', src: `${ASSET_BASE}/dec_pine_tr_top.png`, left: 695, width: 145, height: 44, anchor: 'top', offsetY: 0 },
  { id: '889:181', src: `${ASSET_BASE}/dec_ornament_red_r.png`, left: 698, width: 76, height: 147, anchor: 'top', offsetY: 0 },
  { id: '889:187', src: `${ASSET_BASE}/dec_star_br.png`, left: 749, width: 91, height: 173, anchor: 'bottom', offsetY: 80 },
];

/** PC 전면 장식 (달력 카드 모서리 위·외곽 반짝임 z-20, Figma 889:184 ~ 889:214) */
const PC_FG_DECOS: readonly DecoLayer[] = [
  { id: '889:184', src: `${ASSET_BASE}/dec_ribbon_br.png`, left: 644, width: 200, height: 206, anchor: 'bottom', offsetY: -40 },
  { id: '889:193', src: `${ASSET_BASE}/dec_star_bl.png`, left: 0, width: 90, height: 161, anchor: 'bottom', offsetY: 0 },
  { id: '889:190', src: `${ASSET_BASE}/dec_pine_bl.png`, left: 0, width: 121, height: 58, anchor: 'bottom', offsetY: -4 },
  { id: '889:196', src: `${ASSET_BASE}/dec_ornament_red_l.png`, left: 19, width: 80, height: 236, anchor: 'top', offsetY: -14 },
  { id: '889:199', src: `${ASSET_BASE}/dec_ornament_gold_l.png`, left: 82, width: 71, height: 144, anchor: 'top', offsetY: -23 },
  { id: '889:205', src: `${ASSET_BASE}/dec_sparkle_diamond.png`, left: 675, width: 19, height: 23, anchor: 'top', offsetY: 62 },
  { id: '889:207', src: `${ASSET_BASE}/dec_sparkle_diamond.png`, left: 164, width: 13, height: 16, anchor: 'bottom', offsetY: 35 },
  { id: '889:208', src: `${ASSET_BASE}/dec_sparkle_diamond.png`, left: 666, width: 13, height: 16, anchor: 'bottom', offsetY: 23 },
  { id: '889:210', src: `${ASSET_BASE}/dec_sparkle_star.png`, left: 129, width: 35, height: 35, anchor: 'top', offsetY: 146 },
  { id: '889:212', src: `${ASSET_BASE}/dec_sparkle_star.png`, left: 483, width: 35, height: 35, anchor: 'top', offsetY: 32 },
  { id: '889:214', src: `${ASSET_BASE}/dec_sparkle_star.png`, left: 781, width: 24, height: 24, anchor: 'top', offsetY: 175 },
];

const BG_GRADIENT =
  'linear-gradient(180deg, #F1ECE1 0%, #FEFDFC 51.7%, #F0EADF 100%)';

export function MainPopupHolidayNotice() {
  const data = HOLIDAY_NOTICE_DATA;

  return (
    <>
      {/* ====================================================================
          [PC 전용] Figma 889:114 (840×540px) 1:1 cqw 비례 구현 (1024px+)
         ==================================================================== */}
      <div
        className="hidden lg:flex relative shrink-0 flex-1 w-full h-full min-h-[540px] items-center justify-center overflow-hidden select-text"
        style={{
          containerType: 'inline-size',
          backgroundColor: '#F5F2EA',
          backgroundImage: BG_GRADIENT,
        }}
      >
        {/* 후면 장식 6종 (z-0, 상·하단 모서리 밀착) */}
        {PC_BG_DECOS.map((deco) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={deco.id}
            src={deco.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="eager"
            className="absolute z-0 pointer-events-none select-none max-w-none"
            style={{
              left: hcqw(deco.left),
              width: hcqw(deco.width),
              height: hcqw(deco.height),
              ...(deco.anchor === 'top'
                ? { top: hcqw(deco.offsetY) }
                : { bottom: hcqw(deco.offsetY) }),
            }}
          />
        ))}

        {/* 중앙 840×540 비례 콘텐츠 스테이지 (타이틀 + 달력 카드 + 하단 문구) */}
        <div
          className="relative z-10 w-full shrink-0"
          style={{ height: hcqw(540) }}
        >
          {/* 진한의원 (Figma 889:121 @[361, 60] Paperlogy Regular 35px) */}
          <p
            className="absolute inset-x-0 text-center font-paperlogy font-normal text-[#212121] select-text cursor-text m-0"
            style={{
              top: hcqw(60),
              fontSize: hcqw(35),
              lineHeight: hcqw(35),
              letterSpacing: hcqw(-1.75),
            }}
          >
            {data.clinicName}
          </p>

          {/* 12월 진료 및 휴진 안내 (Figma 889:123 @[162, 85] Paperlogy ExtraBold 60px) */}
          <h3
            className="absolute inset-x-0 text-center font-paperlogy font-extrabold select-text cursor-text whitespace-nowrap m-0"
            style={{
              top: hcqw(85),
              fontSize: hcqw(60),
              lineHeight: hcqw(90),
              letterSpacing: hcqw(-3),
            }}
          >
            <span style={{ color: data.monthColor }}>{data.monthLabel} </span>
            <span className="text-[#212121]">{data.titleSuffix}</span>
          </h3>

          {/* 중앙 달력 카드 (Figma 889:124 Group 6 @[63, 205] 713×264 r=11) */}
          <div
            className="absolute bg-white"
            style={{
              left: hcqw(63),
              top: hcqw(205),
              width: hcqw(713),
              height: hcqw(264),
              borderRadius: hcqw(11),
              boxShadow: '4px 4px 10px rgba(0, 0, 0, 0.08)',
              paddingLeft: hcqw(19),
              paddingRight: hcqw(19),
              paddingTop: hcqw(17),
            }}
          >
            {/* 요일 헤더 (SUN ~ SAT) + 1px 검정 구분선 (y=248) */}
            <div
              className="grid grid-cols-7 text-center border-b border-black font-semibold text-black"
              style={{
                paddingBottom: hcqw(6),
                fontSize: hcqw(20),
                lineHeight: hcqw(20),
                letterSpacing: hcqw(-1),
              }}
            >
              {data.weekdays.map((day) => (
                <div key={day}>{day}</div>
              ))}
            </div>

            {/* 2주 달력 그리드 (12/20~12/26, 12/27~2027/1/2) */}
            <div className="flex flex-col">
              {data.weeks.map((week, weekIdx) => (
                <div
                  key={weekIdx}
                  className="grid grid-cols-7 text-center items-start"
                  style={{
                    paddingTop: hcqw(weekIdx === 0 ? 11 : 4),
                    height: weekIdx === 0 ? hcqw(98) : undefined,
                  }}
                >
                  {week.map((cell) => {
                    const isClinic = cell.variant === 'clinic';
                    const isHoliday = cell.variant === 'holiday';
                    const isSunday = cell.variant === 'sunday';

                    const badgeBg = isClinic
                      ? '#E5E7EE'
                      : isHoliday
                        ? '#FBE3E3'
                        : 'transparent';
                    const numColor = isClinic
                      ? '#263976'
                      : isHoliday || isSunday
                        ? '#C90303'
                        : '#000000';
                    const numWeight =
                      isClinic || isHoliday || isSunday
                        ? 'font-semibold'
                        : 'font-normal';

                    return (
                      <div
                        key={`${weekIdx}-${cell.day}`}
                        className="relative flex flex-col items-center"
                      >
                        {/* 2027년 연도 전환 표기 (Figma 889:158 — 원형 배지 상단 경계 10px 위) */}
                        {cell.yearLabel && (
                          <span
                            className="absolute left-1/2 -translate-x-1/2 font-semibold text-[#C90303] whitespace-nowrap z-10"
                            style={{
                              top: hcqw(-10),
                              fontSize: hcqw(20),
                              lineHeight: hcqw(20),
                              letterSpacing: hcqw(-1),
                            }}
                          >
                            {cell.yearLabel}
                          </span>
                        )}

                        {/* 날짜 원형 / 일반 셀 (52×52) */}
                        <div
                          className={`rounded-full flex items-center justify-center ${numWeight}`}
                          style={{
                            width: hcqw(52),
                            height: hcqw(52),
                            backgroundColor: badgeBg,
                            color: numColor,
                            fontSize: hcqw(20),
                            lineHeight: hcqw(20),
                            letterSpacing: hcqw(-1),
                          }}
                        >
                          {cell.day}
                        </div>

                        {/* 상태 문구 (정상진료 / 휴진) */}
                        {cell.statusLabel && (
                          <span
                            className="font-semibold whitespace-nowrap"
                            style={{
                              marginTop: hcqw(isHoliday ? 3 : 4),
                              color: isHoliday ? '#C90303' : '#000000',
                              fontSize: hcqw(15),
                              lineHeight: hcqw(15),
                              letterSpacing: hcqw(-0.75),
                            }}
                          >
                            {cell.statusLabel}
                          </span>
                        )}

                        {/* 진료 시간 (09:30~14:00) */}
                        {cell.timeLabel && (
                          <span
                            className="font-normal text-black whitespace-nowrap"
                            style={{
                              marginTop: hcqw(3),
                              fontSize: hcqw(12),
                              lineHeight: hcqw(12),
                              letterSpacing: hcqw(-0.6),
                            }}
                          >
                            {cell.timeLabel}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* 하단 안내 문구 (Figma 889:122 @[278, 476] Pretendard Regular 20px) */}
          <p
            className="absolute inset-x-0 text-center font-normal text-[#212121] select-text cursor-text m-0"
            style={{
              top: hcqw(476),
              fontSize: hcqw(20),
              lineHeight: hcqw(36),
              letterSpacing: hcqw(-1),
            }}
          >
            {data.footerNotice}
          </p>
        </div>

        {/* 전면 장식 11개 노드 (z-20, pointer-events-none으로 텍스트 선택 방해 없음) */}
        {PC_FG_DECOS.map((deco) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={deco.id}
            src={deco.src}
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="eager"
            className="absolute z-20 pointer-events-none select-none max-w-none"
            style={{
              left: hcqw(deco.left),
              width: hcqw(deco.width),
              height: hcqw(deco.height),
              ...(deco.anchor === 'top'
                ? { top: hcqw(deco.offsetY) }
                : { bottom: hcqw(deco.offsetY) }),
            }}
          />
        ))}
      </div>

      {/* ====================================================================
          [모바일 전용] 360×460px(320px: 296×404px) 비례 반응형 구현 (< 1024px)
          - 피그마 889:114 원본 색상·서체·13종 장식 에셋 100% 재사용
         ==================================================================== */}
      <div
        className="flex lg:hidden relative shrink-0 flex-1 w-full h-full min-h-0 flex-col items-center justify-center overflow-hidden select-text"
        style={{
          containerType: 'inline-size',
          backgroundColor: '#F5F2EA',
          backgroundImage: BG_GRADIENT,
          paddingLeft: mhcqw(14),
          paddingRight: mhcqw(14),
          paddingTop: mhcqw(16),
          paddingBottom: mhcqw(16),
        }}
      >
        {/* 모바일 후면 모서리 장식 (z-0, 텍스트·달력과 비겹침) */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_ribbon_tl.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(-6), top: mhcqw(-6), width: mhcqw(92), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_ornament_gold_l.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(34), top: mhcqw(-12), width: mhcqw(32), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_ornament_red_l.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(6), top: mhcqw(-8), width: mhcqw(36), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_star_tr.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(34), top: mhcqw(0), width: mhcqw(66), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_pine_tr_top.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(0), top: mhcqw(0), width: mhcqw(74), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_pine_tr_side.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(0), top: mhcqw(-2), width: mhcqw(30), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_ornament_red_r.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(24), top: mhcqw(0), width: mhcqw(36), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_star_br.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(0), bottom: mhcqw(42), width: mhcqw(44), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_ribbon_br.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(-4), bottom: mhcqw(-18), width: mhcqw(92), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_star_bl.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(0), bottom: mhcqw(0), width: mhcqw(44), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_pine_bl.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(0), bottom: mhcqw(-2), width: mhcqw(62), height: 'auto' }}
          />
          {/* 반짝임 포인트 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_sparkle_star.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(56), top: mhcqw(74), width: mhcqw(17), height: mhcqw(17) }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_sparkle_star.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(226), top: mhcqw(34), width: mhcqw(15), height: mhcqw(15) }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_sparkle_diamond.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(66), top: mhcqw(32), width: mhcqw(10), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_sparkle_diamond.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ left: mhcqw(62), bottom: mhcqw(20), width: mhcqw(8), height: 'auto' }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/dec_sparkle_diamond.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute max-w-none"
            style={{ right: mhcqw(84), bottom: mhcqw(16), width: mhcqw(8), height: 'auto' }}
          />
        </div>

        {/* 상단 타이틀 영역 (모바일 전용, 직전 대비 20% 축소) */}
        <div
          className="relative z-10 text-center w-full"
          style={{ marginBottom: mhcqw(24) }}
        >
          <p
            className="font-paperlogy font-normal text-[#212121] m-0"
            style={{
              fontSize: mhcqw(25.5),
              lineHeight: mhcqw(27),
              letterSpacing: '-0.05em',
              marginBottom: mhcqw(3),
            }}
          >
            {data.clinicName}
          </p>
          <h3
            className="font-paperlogy font-extrabold m-0"
            style={{
              letterSpacing: '-0.05em',
              lineHeight: 1.08,
            }}
          >
            <span
              className="block"
              style={{
                color: data.monthColor,
                fontSize: mhcqw(48),
                marginBottom: mhcqw(2),
              }}
            >
              {data.monthLabel}
            </span>
            <span
              className="block text-[#212121] whitespace-nowrap"
              style={{ fontSize: mhcqw(41.5) }}
            >
              {data.titleSuffix}
            </span>
          </h3>
        </div>

        {/* 중앙 7열 달력 카드 */}
        <div
          className="relative z-10 w-full bg-white"
          style={{
            borderRadius: mhcqw(11),
            boxShadow: '3px 3px 12px rgba(0, 0, 0, 0.08)',
            paddingLeft: mhcqw(8),
            paddingRight: mhcqw(8),
            paddingTop: mhcqw(12),
            paddingBottom: mhcqw(14),
          }}
        >
          {/* 요일 헤더 */}
          <div
            className="grid grid-cols-7 text-center border-b border-black font-semibold text-black"
            style={{
              paddingBottom: mhcqw(7),
              fontSize: mhcqw(11.5),
              lineHeight: mhcqw(12),
              letterSpacing: '-0.05em',
            }}
          >
            {data.weekdays.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* 2주 일정 */}
          <div className="flex flex-col">
            {data.weeks.map((week, weekIdx) => (
              <div
                key={weekIdx}
                className="grid grid-cols-7 text-center items-start"
                style={{
                  paddingTop: mhcqw(weekIdx === 0 ? 11 : 17),
                }}
              >
                {week.map((cell) => {
                  const isClinic = cell.variant === 'clinic';
                  const isHoliday = cell.variant === 'holiday';
                  const isSunday = cell.variant === 'sunday';

                  const badgeBg = isClinic
                    ? '#E5E7EE'
                    : isHoliday
                      ? '#FBE3E3'
                      : 'transparent';
                  const numColor = isClinic
                    ? '#263976'
                    : isHoliday || isSunday
                      ? '#C90303'
                      : '#000000';
                  const numWeight =
                    isClinic || isHoliday || isSunday
                      ? 'font-semibold'
                      : 'font-normal';

                  return (
                    <div
                      key={`mo-${weekIdx}-${cell.day}`}
                      className="relative flex flex-col items-center"
                    >
                      {cell.yearLabel && (
                        <span
                          className="absolute left-1/2 -translate-x-1/2 font-semibold text-[#C90303] whitespace-nowrap z-10"
                          style={{
                            top: mhcqw(-9.5),
                            fontSize: mhcqw(11),
                            lineHeight: 1,
                            letterSpacing: '-0.05em',
                          }}
                        >
                          {cell.yearLabel}
                        </span>
                      )}

                      <div
                        className={`rounded-full flex items-center justify-center ${numWeight}`}
                        style={{
                          width: mhcqw(34),
                          height: mhcqw(34),
                          backgroundColor: badgeBg,
                          color: numColor,
                          fontSize: mhcqw(13.5),
                          lineHeight: 1,
                          letterSpacing: '-0.05em',
                        }}
                      >
                        {cell.day}
                      </div>

                      {cell.statusLabel && (
                        <span
                          className="font-semibold whitespace-nowrap"
                          style={{
                            marginTop: mhcqw(3),
                            color: isHoliday ? '#C90303' : '#000000',
                            fontSize: mhcqw(10.5),
                            lineHeight: 1.15,
                            letterSpacing: '-0.05em',
                          }}
                        >
                          {cell.statusLabel}
                        </span>
                      )}

                      {cell.timeLabel && (
                        <span
                          className="font-normal text-black whitespace-nowrap"
                          style={{
                            marginTop: mhcqw(1.5),
                            fontSize: mhcqw(8.2),
                            lineHeight: 1.15,
                            letterSpacing: '-0.05em',
                          }}
                        >
                          {cell.timeLabel}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* 하단 안내 문구 */}
        <p
          className="relative z-10 font-normal text-[#212121] text-center m-0"
          style={{
            marginTop: mhcqw(22),
            fontSize: mhcqw(13.5),
            lineHeight: mhcqw(20),
            letterSpacing: '-0.05em',
          }}
        >
          {data.footerNotice}
        </p>
      </div>
    </>
  );
}
