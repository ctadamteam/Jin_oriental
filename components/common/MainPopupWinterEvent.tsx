'use client';

import React from 'react';
import Link from 'next/link';

const ASSET_BASE = '/images/main/popup/winter';

/** Figma 807:213 (840×540px) 기준 PC 비례 환산 헬퍼 (transform: scale / zoom 미사용) */
const wcqw = (px: number) => `calc(${px} * 100cqw / 840)`;

const WINTER_STAGE_BG_LAYERS = [
  {
    id: '807:244',
    src: `${ASSET_BASE}/winter_snow_hill_back.png`,
    left: -37,
    top: 355,
    width: 918,
    height: 185,
    multiply: false,
  },
  {
    id: '807:245',
    src: `${ASSET_BASE}/winter_snow_mid_wide.png`,
    left: -303,
    top: 224,
    width: 1264,
    height: 184,
    multiply: false,
  },
  {
    id: '807:246',
    src: `${ASSET_BASE}/winter_snow_mid_right.png`,
    left: 404,
    top: 270,
    width: 464,
    height: 132,
    multiply: false,
  },
  {
    id: '807:247',
    src: `${ASSET_BASE}/winter_snow_floor.png`,
    left: 0,
    top: 408,
    width: 840,
    height: 136,
    multiply: false,
  },
  {
    id: '807:251',
    src: `${ASSET_BASE}/winter_shadow_right.png`,
    left: 551,
    top: 450,
    width: 289,
    height: 71,
    multiply: true,
  },
  {
    id: '807:252',
    src: `${ASSET_BASE}/winter_shadow_left.png`,
    left: 0,
    top: 450,
    width: 172,
    height: 71,
    multiply: true,
  },
  {
    id: '807:248',
    src: `${ASSET_BASE}/winter_deco_right_mid.png`,
    left: 506,
    top: 212,
    width: 317,
    height: 286,
    multiply: false,
  },
  {
    id: '807:249',
    src: `${ASSET_BASE}/winter_deco_right_front.png`,
    left: 623,
    top: 131,
    width: 217,
    height: 378,
    multiply: false,
  },
  {
    id: '807:250',
    src: `${ASSET_BASE}/winter_deco_left_front.png`,
    left: 0,
    top: 133,
    width: 275,
    height: 367,
    multiply: false,
  },
] as const;

interface MainPopupWinterEventProps {
  onClose: () => void;
}

export function MainPopupWinterEvent({ onClose }: MainPopupWinterEventProps) {
  return (
    <>
      {/* ====================================================================
          [PC 전용] Figma 807:213 (840×540px) 1:1 cqw 비례 구현 (1024px+)
         ==================================================================== */}
      <div
        className="hidden lg:block relative w-full h-full min-h-[540px] overflow-hidden select-text"
        style={{
          containerType: 'inline-size',
          backgroundColor: '#5FC4EF',
          backgroundImage:
            'linear-gradient(180deg, rgba(225, 244, 253, 0.04) 0%, #E1F4FD 76.6%, #E1F4FD 100%)',
        }}
      >
        {/* 상단 하늘·눈송이 레이어 (807:253, 807:254 — 상단 0px부터 빈틈없이 채움) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ASSET_BASE}/winter_bg_sky_group.png`}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="eager"
          className="absolute z-0 pointer-events-none select-none max-w-none"
          style={{
            left: wcqw(-121),
            top: wcqw(-10),
            width: wcqw(1020),
            height: wcqw(586),
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${ASSET_BASE}/winter_snow_particles.png`}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="eager"
          className="absolute z-0 pointer-events-none select-none max-w-none"
          style={{
            left: wcqw(-44),
            top: wcqw(-32),
            width: wcqw(943),
            height: wcqw(576),
          }}
        />

        {/* 하단 밀착 840×540 비례 스테이지 (설원·나무·그림자 + 중앙 타이틀·버튼 일체 정렬) */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{
            height: wcqw(540),
            isolation: 'isolate',
          }}
        >
          {/* 배경·설원·나무·그림자 9종 (Figma 정확한 z-order 및 multiply 블렌드 유지) */}
          {WINTER_STAGE_BG_LAYERS.map((layer) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={layer.id}
              src={layer.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="eager"
              className={`absolute z-0 pointer-events-none select-none max-w-none ${
                layer.multiply ? 'mix-blend-multiply' : ''
              }`}
              style={{
                left: wcqw(layer.left),
                top: wcqw(layer.top),
                width: wcqw(layer.width),
                height: wcqw(layer.height),
              }}
            />
          ))}

          {/* HELLO WINTER (Figma 807:231 — 실제 HTML 텍스트) */}
          <p
            className="absolute inset-x-0 z-10 text-center font-paperlogy font-semibold text-[#1D68C0] select-text cursor-text"
            style={{
              top: wcqw(106),
              fontSize: wcqw(25),
              lineHeight: wcqw(35),
              letterSpacing: wcqw(3.75),
            }}
          >
            HELLO WINTER
          </p>

          {/* 진한의원 (Figma 807:232+233 원본 서체·글로우 투명 PNG + 투명 HTML 텍스트 오버레이) */}
          <div
            className="absolute z-10 inline-flex items-center justify-center"
            style={{
              left: wcqw(246.83),
              top: wcqw(158.07),
              width: wcqw(347),
              height: wcqw(96.5),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET_BASE}/event_winter_clinic_title.png`}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="eager"
              className="w-full h-full object-contain pointer-events-none select-none"
            />
            <span
              className="absolute inset-0 flex items-center justify-center font-paperlogy font-normal leading-none text-transparent select-text selection:bg-[#1D68C0]/25 selection:text-transparent whitespace-nowrap cursor-text"
              style={{
                fontSize: wcqw(82),
                letterSpacing: wcqw(-4),
              }}
            >
              진한의원
            </span>
          </div>

          {/* 겨울 이벤트 (Figma 807:236+237 원본 서체·그라데이션 투명 PNG, 그림자 제거 + 투명 HTML 텍스트 오버레이) */}
          <h3
            className="absolute z-10 inline-flex items-center justify-center m-0"
            style={{
              left: wcqw(198.21),
              top: wcqw(265.24),
              width: wcqw(446),
              height: wcqw(84),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET_BASE}/event_winter_main_title.png`}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="eager"
              className="w-full h-full object-contain pointer-events-none select-none"
            />
            <span
              className="absolute inset-0 flex items-center justify-center font-paperlogy font-extrabold leading-none text-transparent select-text selection:bg-[#1D68C0]/25 selection:text-transparent whitespace-nowrap cursor-text"
              style={{
                fontSize: wcqw(82),
                letterSpacing: wcqw(-4),
              }}
            >
              겨울 이벤트
            </span>
          </h3>

          {/* 이벤트 바로가기 > 버튼 (Figma 807:240~241 — 실제 Next.js Link, /events 유지) */}
          <Link
            href="/events"
            onClick={onClose}
            className="absolute z-20 inline-flex items-center justify-center bg-[#1D68C0] hover:bg-[#1656A3] text-white font-medium transition-all hover:scale-[1.03] cursor-pointer shadow-[0_4px_12px_rgba(29,104,192,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083560]"
            style={{
              left: wcqw(303),
              top: wcqw(396),
              width: wcqw(233),
              height: wcqw(46),
              borderRadius: wcqw(23),
              fontSize: wcqw(25),
              lineHeight: wcqw(30),
              letterSpacing: wcqw(-1.25),
            }}
          >
            이벤트 바로가기 &gt;
          </Link>
        </div>
      </div>

      {/* ====================================================================
          [모바일 전용 — B안] 기존 360×460px(320px: 296×404px) 풀-캔버스 + 가독성·44px 터치 보완
         ==================================================================== */}
      <div
        className="flex lg:hidden relative w-full h-full min-h-0 flex-1 flex-col items-center justify-center overflow-hidden select-text"
        style={{
          backgroundColor: '#5FC4EF',
          backgroundImage:
            'linear-gradient(180deg, rgba(225, 244, 253, 0.04) 0%, #E1F4FD 72%, #E1F4FD 100%)',
        }}
      >
        {/* 모바일 겨울 배경·장식 레이어 (원본 11종 에셋 재사용, isolation으로 multiply 보호) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
          style={{ isolation: 'isolate' }}
        >
          {/* 상단 하늘·눈송이 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_bg_sky_group.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_snow_particles.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />

          {/* 원경 설산·침엽수림 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_snow_mid_wide.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute left-1/2 -translate-x-1/2 bottom-[78px] min-[360px]:bottom-[92px] w-[195%] max-w-none h-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_snow_mid_right.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -right-[14%] bottom-[82px] min-[360px]:bottom-[96px] w-[82%] max-w-none h-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_snow_hill_back.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[162%] min-[360px]:w-[168%] max-w-none h-auto"
          />

          {/* 하단 설원 바닥 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_snow_floor.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[135%] max-w-none h-[94px] min-[360px]:h-[108px] object-cover object-top"
          />

          {/* 하단 눈밭 나무 그림자 (multiply) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_shadow_left.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -left-[6%] bottom-[16px] min-[360px]:bottom-[20px] w-[42%] max-w-none h-auto mix-blend-multiply"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_shadow_right.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -right-[8%] bottom-[16px] min-[360px]:bottom-[20px] w-[54%] max-w-none h-auto mix-blend-multiply"
          />

          {/* 좌·우 서리 겨울나무 프레임 (중앙 텍스트 영역 비침 방지) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_deco_right_mid.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -right-[20%] bottom-[26px] min-[360px]:bottom-[32px] w-[52%] max-w-none h-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_deco_right_front.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -right-[22%] bottom-[22px] min-[360px]:bottom-[26px] w-[42%] max-w-none h-auto"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${ASSET_BASE}/winter_deco_left_front.png`}
            alt=""
            draggable={false}
            loading="eager"
            className="absolute -left-[22%] bottom-[24px] min-[360px]:bottom-[28px] w-[50%] max-w-none h-auto"
          />
        </div>

        {/* 모바일 중앙 타이포그래피 & CTA 버튼 */}
        <div className="relative z-10 flex flex-col items-center text-center w-full px-4 -mt-8 min-[360px]:-mt-10">
          {/* HELLO WINTER */}
          <p className="font-paperlogy font-semibold text-[#1D68C0] text-[12.5px] min-[360px]:text-[14px] leading-[1.4] tracking-[0.15em] mb-2 min-[360px]:mb-2.5 select-text cursor-text">
            HELLO WINTER
          </p>

          {/* 진한의원 (원본 PNG + 투명 HTML 오버레이) */}
          <div className="relative inline-flex items-center justify-center w-[168px] min-[360px]:w-[196px] aspect-[694/193] mb-1.5 min-[360px]:mb-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET_BASE}/event_winter_clinic_title.png`}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="eager"
              className="w-full h-full object-contain pointer-events-none select-none"
            />
            <span className="absolute inset-0 flex items-center justify-center font-paperlogy font-normal text-[38px] min-[360px]:text-[44px] leading-none tracking-[-0.04em] text-transparent select-text selection:bg-[#1D68C0]/25 selection:text-transparent whitespace-nowrap cursor-text">
              진한의원
            </span>
          </div>

          {/* 겨울 이벤트 (원본 PNG 1줄, 그림자 제거 + 투명 HTML 오버레이) */}
          <h3 className="relative inline-flex items-center justify-center w-[224px] min-[360px]:w-[260px] aspect-[892/168] mb-6 min-[360px]:mb-8 m-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${ASSET_BASE}/event_winter_main_title.png`}
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="eager"
              className="w-full h-full object-contain pointer-events-none select-none"
            />
            <span className="absolute inset-0 flex items-center justify-center font-paperlogy font-extrabold text-[38px] min-[360px]:text-[44px] leading-none tracking-[-0.04em] text-transparent select-text selection:bg-[#1D68C0]/25 selection:text-transparent whitespace-nowrap cursor-text">
              겨울 이벤트
            </span>
          </h3>

          {/* 이벤트 바로가기 > 버튼 (최소 44px 터치 영역 확보, /events 유지) */}
          <Link
            href="/events"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center bg-[#1D68C0] hover:bg-[#1656A3] text-white font-medium text-[15px] min-[360px]:text-[16px] tracking-[-0.05em] w-[172px] min-[360px]:w-[188px] h-[44px] rounded-full shadow-[0_4px_12px_rgba(29,104,192,0.3)] transition-all hover:scale-[1.03] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083560]"
          >
            이벤트 바로가기 &gt;
          </Link>
        </div>
      </div>
    </>
  );
}
