'use client';

import { Fragment } from 'react';
import { CASE_BG_VECTORS, type NewCaseBannerData } from './MainHeroCaseData';
import { cqw, mcqw } from './MainHeroShared';

/** Before·After 사례 카드(700x525 원본 비율) 내부 CQW 스케일링 헬퍼 */
const cu = (pxAt700: number) => `calc(${pxAt700} * 100cqw / 700)`;

/**
 * Figma PC(1920x645) 공통 배경 벡터 오버레이
 * - 하단 연세이지/세이지 곡선 2종 (846:87, 846:85)
 * - 우상단 잎사귀 2종 (846:89, 846:88)
 */
function CaseBannerBgDecorationsPc() {
  const { waveBack, waveFront, leafBack, leafFront } = CASE_BG_VECTORS;
  return (
    <svg
      viewBox="0 0 1920 645"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 w-full h-full"
    >
      <g transform={`translate(${waveBack.tx} ${waveBack.ty})`}>
        <path d={waveBack.d} fill={waveBack.fill} />
      </g>
      <g transform={`translate(${waveFront.tx} ${waveFront.ty})`}>
        <path d={waveFront.d} fill={waveFront.fill} />
      </g>
      <g transform={`translate(${leafBack.tx} ${leafBack.ty})`}>
        <path d={leafBack.d} fill={leafBack.fill} />
      </g>
      <g transform={`translate(${leafFront.tx} ${leafFront.ty})`}>
        <path d={leafFront.d} fill={leafFront.fill} />
      </g>
    </svg>
  );
}

/**
 * 모바일(390x585) 배경 곡선 및 우상단 잎사귀 장식
 * Figma 원본 패스를 모바일 세로형 비율에 맞춰 자연스럽게 축소·배치
 */
function CaseBannerBgDecorationsMobile() {
  const { waveBack, waveFront, leafBack, leafFront } = CASE_BG_VECTORS;
  return (
    <svg
      viewBox="0 0 390 585"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 w-full h-full"
    >
      {/* 하단 연세이지/세이지 웨이브 (카드 뒤쪽 하단부 배경) */}
      <g transform="translate(-30 412) scale(0.24 0.65)">
        <path d={waveBack.d} fill={waveBack.fill} />
      </g>
      <g transform="translate(-15 452) scale(0.23 0.58)">
        <path d={waveFront.d} fill={waveFront.fill} />
      </g>
      {/* 우상단 잎사귀 2종 */}
      <g transform="translate(366 2) scale(0.45)">
        <path d={leafBack.d} fill={leafBack.fill} />
      </g>
      <g transform="translate(310 15) scale(0.45)">
        <path d={leafFront.d} fill={leafFront.fill} />
      </g>
    </svg>
  );
}

/**
 * Figma 846:156 민트 손그림 브러시 밑줄 SVG (450.5 x 14.8)
 */
function MintUnderlineSvg({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 450.5 14.8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className ?? ''}`}
      style={style}
    >
      <path d={CASE_BG_VECTORS.mintUnderline.d} fill={CASE_BG_VECTORS.mintUnderline.fill} />
    </svg>
  );
}

/**
 * PC·모바일 공용 우측/하단 Before·After 사례 카드 (700 x 525, 4:3 비율)
 * - 원본 Figma 마스크 @2x PNG 픽셀 100% 보존 (배경 덮개 없음)
 * - 모든 주요 문구(Before, After, 감량 수치, 기간, 4개 항목)에 투명 HTML 선택 레이어 적용
 * - 마우스 드래그 시 파란색 선택 블록 표시 및 Ctrl+C 텍스트 복사 지원
 * - containerType: inline-size 기반으로 PC·모바일 모든 폭에서 좌표 오차 0px 유지
 */
function BeforeAfterCaseCard({
  data,
  borderRadius,
  className,
  style,
}: {
  data: NewCaseBannerData;
  borderRadius: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { overlay, metrics } = data;
  const transparentSelectable =
    'text-transparent selection:bg-[#2B66D9]/45 selection:text-transparent select-text cursor-text whitespace-nowrap leading-none';

  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden ${className ?? ''}`}
      style={{
        containerType: 'inline-size',
        borderRadius,
        ...style,
      }}
    >
      {/* 원본 Figma 마스크 Before·After 이미지 */}
      <img
        src={data.cropImg}
        alt={data.cropAlt}
        width={1400}
        height={1050}
        draggable={false}
        className="w-full h-full object-cover pointer-events-none select-none block"
      />

      {/* 8번 배너 원본 이미지 '55 3' 소수점 누락 시각 보정 (픽셀 훼손 없이 미세 도트만 보완) */}
      {overlay.fixDot && (
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute rounded-full bg-white"
          style={{
            left: cu(overlay.fixDot.left),
            top: cu(overlay.fixDot.top),
            width: cu(overlay.fixDot.size),
            height: cu(overlay.fixDot.size),
          }}
        />
      )}

      {/* 투명 HTML 텍스트 선택 오버레이 레이어 */}
      <div className="absolute inset-0">
        {/* Before */}
        <div
          data-selectable-text
          className="absolute flex items-center justify-center"
          style={{
            left: cu(overlay.before.x),
            top: cu(overlay.before.y),
            width: cu(overlay.before.w),
            height: cu(overlay.before.h),
          }}
        >
          <span
            data-selectable-text
            className={`${transparentSelectable} font-extrabold italic`}
            style={{
              fontSize: cu(overlay.before.fs),
              letterSpacing: '-0.03em',
            }}
          >
            Before
          </span>
        </div>

        {/* After */}
        <div
          data-selectable-text
          className="absolute flex items-center justify-center"
          style={{
            left: cu(overlay.after.x),
            top: cu(overlay.after.y),
            width: cu(overlay.after.w),
            height: cu(overlay.after.h),
          }}
        >
          <span
            data-selectable-text
            className={`${transparentSelectable} font-extrabold italic`}
            style={{
              fontSize: cu(overlay.after.fs),
              letterSpacing: '-0.03em',
            }}
          >
            After
          </span>
        </div>

        {/* 원형 배지 감량 수치 (-24.3kg 등) */}
        <div
          data-selectable-text
          className="absolute flex items-center justify-center"
          style={{
            left: cu(overlay.weight.x),
            top: cu(overlay.weight.y),
            width: cu(overlay.weight.w),
            height: cu(overlay.weight.h),
          }}
        >
          <span
            data-selectable-text
            className={`${transparentSelectable} font-extrabold italic`}
            style={{ letterSpacing: '-0.04em' }}
          >
            <span
              data-selectable-text
              style={{ fontSize: cu(overlay.weight.numFs) }}
            >
              {data.weightLossNum}
            </span>
            <span
              data-selectable-text
              style={{ fontSize: cu(overlay.weight.unitFs) }}
            >
              {data.weightLossUnit}
            </span>
          </span>
        </div>

        {/* 감량 기간 문구 */}
        <div
          data-selectable-text
          className="absolute flex items-center justify-center"
          style={{
            left: cu(overlay.period.x),
            top: cu(overlay.period.y),
            width: cu(overlay.period.w),
            height: cu(overlay.period.h),
          }}
        >
          <span
            data-selectable-text
            className={`${transparentSelectable} font-bold`}
            style={{
              fontSize: cu(overlay.period.fs),
              letterSpacing: '-0.04em',
            }}
          >
            {data.period}
          </span>
        </div>

        {/* 4개 지표 캡슐 행 (체중 / 체수분 / 체지방량 / 내장지방레벨) */}
        {metrics.map((metric, idx) => (
          <div
            key={metric.label}
            data-selectable-text
            className="absolute grid items-center"
            style={{
              left: cu(overlay.capsule.x),
              top: cu(overlay.capsule.ys[idx]),
              width: cu(overlay.capsule.w),
              height: cu(overlay.capsule.h),
              paddingLeft: cu(16),
              paddingRight: cu(16),
              gridTemplateColumns: '31% 38% 31%',
            }}
          >
            <span
              data-selectable-text
              className={`${transparentSelectable} text-center font-semibold italic`}
              style={{ fontSize: cu(22) }}
            >
              {metric.before}{' '}
            </span>
            <span
              data-selectable-text
              className={`${transparentSelectable} text-center font-semibold`}
              style={{ fontSize: cu(17), letterSpacing: '-0.04em' }}
            >
              {metric.label}{' '}
            </span>
            <span
              data-selectable-text
              className={`${transparentSelectable} text-center font-extrabold italic`}
              style={{ fontSize: cu(24) }}
            >
              {metric.after}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 7~11번 배너 PC 슬라이드 (>= 1024px)
 * Figma 원본 1920 x 645 프레임 구조 및 좌표 1:1 비례 구현
 */
export function SlideNewCasePc({ data }: { data: NewCaseBannerData }) {
  return (
    <div
      className="hidden lg:block relative w-full aspect-[1920/645] bg-[#F9ECEA] overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* 배경 벡터 (하단 세이지 곡선 2종 + 우상단 잎사귀 2종) */}
      <CaseBannerBgDecorationsPc />

      {/* 좌측 타이틀 + 민트 브러시 밑줄 + 번호 설명 리스트 */}
      <div className="relative z-10 w-full h-full">
        {/* 메인 타이틀 */}
        <h2
          data-selectable-text
          className="absolute font-extrabold text-[#04120F] select-text cursor-text selection:bg-[#2B66D9] selection:text-white whitespace-nowrap"
          style={{
            left: cqw(127),
            top: cqw(data.titleTop),
            fontSize: cqw(data.titleFontSize),
            lineHeight: cqw(data.titleLineHeight),
            letterSpacing: cqw(data.titleLetterSpacing),
          }}
        >
          {data.titleLines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h2>

        {/* 민트 손그림 밑줄 */}
        <MintUnderlineSvg
          className="absolute"
          style={{
            left: cqw(128.5),
            top: cqw(data.underlineTop),
            width: cqw(450.5),
            height: cqw(14.8),
          }}
        />

        {/* 번호형 포인트 리스트 */}
        <ol className="list-none m-0 p-0">
          {data.items.map((item) => (
            <li key={item.num} className="m-0 p-0">
              {/* 초록 라운드 번호 박스 (60x60, r=14, #497C5F) */}
              <span
                data-selectable-text
                className="absolute flex items-center justify-center bg-[#497C5F] text-white font-semibold select-text cursor-text selection:bg-[#2B66D9] selection:text-white"
                style={{
                  left: cqw(127),
                  top: cqw(item.y),
                  width: cqw(60),
                  height: cqw(60),
                  borderRadius: cqw(14),
                  fontSize: cqw(36),
                  lineHeight: cqw(40),
                  letterSpacing: cqw(-1.8),
                }}
              >
                {item.num}
              </span>

              {/* 설명 문구 */}
              <p
                data-selectable-text
                className="absolute font-semibold text-[#0D1A18] select-text cursor-text selection:bg-[#2B66D9] selection:text-white whitespace-nowrap"
                style={{
                  left: cqw(201),
                  top: cqw(item.y + item.textOffsetY),
                  fontSize: cqw(40),
                  lineHeight: cqw(item.lineHeight),
                  letterSpacing: cqw(-2),
                }}
              >
                {item.lines.map((line, lineIdx) => (
                  <Fragment key={lineIdx}>
                    {lineIdx > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
            </li>
          ))}
        </ol>

        {/* 우측 Before·After 사례 카드 (1100, 63 / 700 x 525 / r=35) */}
        <BeforeAfterCaseCard
          data={data}
          borderRadius={cqw(35)}
          className="absolute"
          style={{
            left: cqw(1100),
            top: cqw(63),
            width: cqw(700),
          }}
        />
      </div>
    </div>
  );
}

/**
 * 7~11번 배너 모바일 슬라이드 (< 1024px)
 * - 1~6번 배너와 동일한 aspect-[2/3](390x585 기준) 높이 유지 → 자동 롤링 시 높이 점프 0px
 * - 상단 타이틀 + 민트 밑줄 + 번호 설명 리스트 + 하단 Before·After 사례 카드(비례 축소 오버레이)
 */
export function SlideNewCaseMobile({ data }: { data: NewCaseBannerData }) {
  const isBanner7 = data.slideNum === 7;
  const isBanner8 = data.slideNum === 8;
  const isBanner9 = data.slideNum === 9;
  const isBanner10 = data.slideNum === 10;
  const isBanner11 = data.slideNum === 11;

  // 배너별 줄바꿈·높이 한계(aspect-[2/3]) 안에서 상단 문구를 약 +20% 확대해 모바일 가독성 극대화
  const titleFontPx = isBanner7
    ? 32.5
    : isBanner8
      ? 29
      : isBanner10
        ? 28.8
        : 30;
  const titleLinePx = isBanner7
    ? 35.5
    : isBanner8 || isBanner10
      ? 32.5
      : 33.5;
  const itemFontPx = isBanner11
    ? 17.4
    : isBanner8
      ? 16.5
      : isBanner9
        ? 16.2
        : isBanner10
          ? 16
          : 15.8;
  const itemLinePx = isBanner11 ? 23.5 : isBanner7 || isBanner10 ? 20 : 20.5;
  const itemRowGapPx = isBanner11
    ? 22
    : isBanner7
      ? 14.5
      : isBanner10
        ? 10
        : isBanner8
          ? 9.5
          : 8.5;
  const badgeSizePx = isBanner11 ? 28.5 : 26.5;
  const badgeFontPx = isBanner11 ? 15.5 : 14.5;
  const topPadPx = isBanner7 || isBanner11 ? 22 : isBanner10 ? 20 : 18;
  const bottomPadPx = isBanner7 || isBanner11 ? 22 : 20;
  const underlineMbPx = isBanner11 ? 19 : isBanner7 ? 16 : isBanner10 ? 14 : 12;

  return (
    <div
      className="lg:hidden relative w-full aspect-[2/3] bg-[#F9ECEA] overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      {/* 모바일 배경 곡선 및 우상단 잎사귀 장식 */}
      <CaseBannerBgDecorationsMobile />

      {/* 콘텐츠 레이어: 상단 텍스트 블록 + 하단 4:3 Before·After 카드 */}
      <div
        className="relative z-10 w-full h-full flex flex-col justify-between"
        style={{
          paddingLeft: mcqw(14),
          paddingRight: mcqw(14),
          paddingTop: mcqw(topPadPx),
          paddingBottom: mcqw(bottomPadPx),
        }}
      >
        {/* 상단 텍스트 영역 */}
        <div>
          <h2
            data-selectable-text
            className="font-extrabold text-[#04120F] select-text cursor-text selection:bg-[#2B66D9] selection:text-white break-keep"
            style={{
              fontSize: mcqw(titleFontPx),
              lineHeight: mcqw(titleLinePx),
              letterSpacing: '-0.05em',
            }}
          >
            {data.titleLines.map((line, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h2>

          <MintUnderlineSvg
            className="block"
            style={{
              width: mcqw(190),
              height: mcqw(6.4),
              marginTop: mcqw(5),
              marginBottom: mcqw(underlineMbPx),
            }}
          />

          <ol
            className="list-none m-0 p-0 flex flex-col"
            style={{ rowGap: mcqw(itemRowGapPx) }}
          >
            {data.items.map((item) => {
              const joinedText = item.lines.join(' ');
              const isMultiLine = item.lines.length > 1 || (isBanner9 && item.num === '02');
              return (
                <li
                  key={item.num}
                  className={`flex ${isMultiLine ? 'items-start' : 'items-center'}`}
                  style={{ columnGap: mcqw(7.5) }}
                >
                  <span
                    data-selectable-text
                    className="shrink-0 flex items-center justify-center bg-[#497C5F] text-white font-semibold select-text cursor-text selection:bg-[#2B66D9] selection:text-white"
                    style={{
                      width: mcqw(badgeSizePx),
                      height: mcqw(badgeSizePx),
                      borderRadius: mcqw(6.5),
                      fontSize: mcqw(badgeFontPx),
                      lineHeight: 1,
                      letterSpacing: '-0.05em',
                      marginTop: isMultiLine ? mcqw(1) : undefined,
                    }}
                  >
                    {item.num}
                  </span>
                  <p
                    data-selectable-text
                    className="font-semibold text-[#0D1A18] select-text cursor-text selection:bg-[#2B66D9] selection:text-white break-keep"
                    style={{
                      fontSize: mcqw(itemFontPx),
                      lineHeight: mcqw(itemLinePx),
                      letterSpacing: '-0.05em',
                    }}
                  >
                    {joinedText}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* 하단 Before·After 사례 카드 (텍스트 좌우 14px 라인과 정렬: 362px 너비 → 271.5px 높이 @ 390px 기준) */}
        <BeforeAfterCaseCard
          data={data}
          borderRadius={mcqw(18)}
          className="w-full shrink-0"
        />
      </div>
    </div>
  );
}
