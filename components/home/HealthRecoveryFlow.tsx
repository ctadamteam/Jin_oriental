import React from 'react';

const HERBAL_3D_SRC = '/images/home/philosophy/herbal-medicine-3d.png';

/** PC B-2(1320px 기준) 비례 환산 헬퍼: 1384px+에서는 Figma 원본 폰트·높이 1:1, 1024~1383px 동기 축소 */
const pcqw = (px: number) => `calc(${px} * 100cqw / 1320)`;

/** 모바일 A안 가로 3열(390px 기준 가용폭 358px) 비례 환산 헬퍼 */
const mcqw = (px: number) => `calc(${px} * 100cqw / 358)`;

/** Figma 845:18 둥근 삼각형 경고 도형 원본 패스 (62×62 좌표계) */
const WARNING_TRIANGLE_PATH =
  'M27.5359 6C29.0755 3.33333 32.9245 3.33333 34.4641 6L54.3827 40.5C55.9223 43.1667 53.9978 46.5 50.9186 46.5L11.0814 46.5C8.00221 46.5 6.07771 43.1667 7.61731 40.5L27.5359 6Z';

export function HealthRecoveryFlow() {
  return (
    <div aria-label="건강 · 반건강ㆍ미병 · 질병 및 한방치료 회복 흐름">
      {/* ====================================================================
          [PC 전용 — 1024px+] Figma 845:21 [추가부분] B-2 (1320px 좌우 끝선 정렬)
         ==================================================================== */}
      <div
        className="hidden lg:block mx-auto w-full max-w-[1320px]"
        style={{ containerType: 'inline-size' }}
      >
        <div
          className="relative w-full"
          style={{
            marginTop: pcqw(80),
            height: pcqw(247),
          }}
        >
          {/* 상단 화살표 2개(845:13~16) + 하단 회복 화살표(845:8, 10) 인라인 SVG */}
          <svg
            viewBox="0 0 1320 247"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            <defs>
              {/* 상단 우측 화살표 그라데이션: 반건강(#BBCFE7) → 질병(#CE5B5B) */}
              <linearGradient
                id="health-flow-top-grad-pc"
                x1="818"
                y1="39"
                x2="976"
                y2="39"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#BBCFE7" />
                <stop offset="100%" stopColor="#CE5B5B" />
              </linearGradient>

              {/* 하단 회복 화살표 그라데이션: 건강(#84AE7A) ← 반건강(#BBCFE7) */}
              <linearGradient
                id="health-flow-recovery-grad-pc"
                x1="148"
                y1="189"
                x2="660"
                y2="189"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#84AE7A" />
                <stop offset="100%" stopColor="#BBCFE7" />
              </linearGradient>
            </defs>

            {/* 상단 화살표 1: 건강 → 반건강ㆍ미병 (#BBCFE7 단색) */}
            <line
              x1="310"
              y1="39"
              x2="474"
              y2="39"
              stroke="#BBCFE7"
              strokeWidth="30"
            />
            <polygon points="501,39 468.7,8.7 468.7,69.3" fill="#BBCFE7" />

            {/* 상단 화살표 2: 반건강ㆍ미병 → 질병 (#BBCFE7 → #CE5B5B) */}
            <line
              x1="812"
              y1="39"
              x2="976"
              y2="39"
              stroke="url(#health-flow-top-grad-pc)"
              strokeWidth="30"
            />
            <polygon points="1003,39 970.7,8.7 970.7,69.3" fill="#CE5B5B" />

            {/* 하단 회복 화살표: 반건강ㆍ미병 하단 → 건강 하단 (↑) */}
            <path
              d="M 660 72 V 189 H 148 V 99"
              stroke="url(#health-flow-recovery-grad-pc)"
              strokeWidth="30"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="148,76 178.3,108.3 117.7,108.3" fill="#84AE7A" />
          </svg>

          {/* 1. 건강 (Health) 박스 (845:4, 845:5 — 비클릭 정적 도형) */}
          <div
            className="absolute top-0 left-0 z-10 flex items-center justify-center bg-[#84AE7A] text-white"
            style={{
              width: pcqw(316),
              height: pcqw(78),
              borderRadius: pcqw(10),
            }}
          >
            <p
              className="font-semibold text-white whitespace-nowrap"
              style={{
                fontSize: pcqw(30),
                lineHeight: pcqw(36),
              }}
            >
              건강 (Health)
            </p>
          </div>

          {/* 2. 반건강ㆍ미병 박스 (845:2, 845:3) */}
          <div
            className="absolute top-0 z-10 flex items-center justify-center bg-[#BBCFE7] text-[#083560]"
            style={{
              left: pcqw(502),
              width: pcqw(316),
              height: pcqw(78),
              borderRadius: pcqw(10),
            }}
          >
            <p
              className="font-semibold text-[#083560] whitespace-nowrap"
              style={{
                fontSize: pcqw(30),
                lineHeight: pcqw(36),
              }}
            >
              반건강ㆍ미병
            </p>
          </div>

          {/* 3. 질병 박스 (845:6, 845:7) */}
          <div
            className="absolute top-0 right-0 z-10 flex items-center justify-center bg-[#CE5B5B] text-white"
            style={{
              width: pcqw(316),
              height: pcqw(78),
              borderRadius: pcqw(10),
            }}
          >
            <p
              className="font-semibold text-white whitespace-nowrap"
              style={{
                fontSize: pcqw(30),
                lineHeight: pcqw(36),
              }}
            >
              질병
            </p>
          </div>

          {/* 한방 약재 3D 이미지 (Figma 845:23 원본 124×83 — 회복 경로 U자 내부 중앙) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERBAL_3D_SRC}
            alt="전통 한방 약재"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="pointer-events-none select-none absolute z-10 object-contain"
            style={{
              left: pcqw(342),
              top: pcqw(84),
              width: pcqw(124),
              height: pcqw(83),
            }}
          />

          {/* 한방치료 문구 (Figma 845:17 — 회복 가로선 아래 중앙 실제 HTML 텍스트) */}
          <p
            className="absolute z-10 text-center font-semibold text-[#083560] whitespace-nowrap"
            style={{
              left: pcqw(324),
              top: pcqw(211),
              width: pcqw(160),
              fontSize: pcqw(30),
              lineHeight: pcqw(36),
            }}
          >
            한방치료
          </p>

          {/* 경고 아이콘 그룹 (Figma 845:20 = 845:18 둥근 삼각형 + 845:19 느낌표) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute z-10"
            style={{
              left: pcqw(692),
              top: pcqw(97),
              width: pcqw(62),
              height: pcqw(62),
            }}
          >
            <svg
              viewBox="0 0 62 62"
              fill="none"
              className="h-full w-full"
            >
              <path d={WARNING_TRIANGLE_PATH} fill="#BBCFE7" />
            </svg>
            <span
              className="absolute inset-x-0 flex items-center justify-center font-extrabold text-white"
              style={{
                top: pcqw(13),
                fontSize: pcqw(30),
                lineHeight: pcqw(34),
              }}
            >
              !
            </span>
          </div>
        </div>
      </div>

      {/* ====================================================================
          [모바일·태블릿 전용 — < 1024px] 세로형 흐름 + 우측 한방치료 회복 루프
          (PC 1024px+ 영역 무영향)
         ==================================================================== */}
      <div
        className="lg:hidden mx-auto mt-10 w-full max-w-[440px] sm:mt-12"
        style={{ containerType: 'inline-size' }}
      >
        <div
          className="relative w-full"
          style={{ height: mcqw(298) }}
        >
          {/* 모바일 하향 2화살표 + 우측 회복 U자 화살표 인라인 SVG (358×298 동기 좌표계) */}
          <svg
            viewBox="0 0 358 298"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            <defs>
              {/* 하향 화살표 2 그라데이션: 반건강(#BBCFE7) → 질병(#CE5B5B) */}
              <linearGradient
                id="health-flow-down-grad-mo"
                x1="84"
                y1="176"
                x2="84"
                y2="226"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#BBCFE7" />
                <stop offset="100%" stopColor="#CE5B5B" />
              </linearGradient>

              {/* 우측 회복 U자 화살표 그라데이션: 반건강(#BBCFE7) ↑ 건강(#84AE7A) */}
              <linearGradient
                id="health-flow-recovery-grad-mo"
                x1="255"
                y1="27"
                x2="255"
                y2="149"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#84AE7A" />
                <stop offset="100%" stopColor="#BBCFE7" />
              </linearGradient>
            </defs>

            {/* 하향 화살표 1: 건강 (Health) → 반건강ㆍ미병 (#BBCFE7 단색) */}
            <line
              x1="84"
              y1="50"
              x2="84"
              y2="104"
              stroke="#BBCFE7"
              strokeWidth="18"
            />
            <polygon points="84,121.5 66,101.5 102,101.5" fill="#BBCFE7" />

            {/* 하향 화살표 2: 반건강ㆍ미병 → 질병 (#BBCFE7 → #CE5B5B) */}
            <line
              x1="84"
              y1="172"
              x2="84"
              y2="226"
              stroke="url(#health-flow-down-grad-mo)"
              strokeWidth="18"
            />
            <polygon points="84,243.5 66,223.5 102,223.5" fill="#CE5B5B" />

            {/* 우측 회복 U자 화살표: 반건강ㆍ미병 우측 → 건강 (Health) 우측 (←) */}
            <path
              d="M 164 149 H 342 V 27 H 186"
              stroke="url(#health-flow-recovery-grad-mo)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="168.5,27 188.5,9 188.5,45" fill="#84AE7A" />
          </svg>

          {/* 1. 건강 (Health) 박스 — 1줄 원본 표기 (비클릭 정적 도형) */}
          <div
            className="absolute top-0 left-0 z-10 flex items-center justify-center bg-[#84AE7A] px-2 text-center text-white"
            style={{
              width: mcqw(168),
              height: mcqw(54),
              borderRadius: mcqw(10),
            }}
          >
            <p
              className="font-semibold text-white whitespace-nowrap tracking-[-0.03em]"
              style={{
                fontSize: `clamp(13px, ${mcqw(16)}, 20px)`,
                lineHeight: 1.25,
              }}
            >
              건강 (Health)
            </p>
          </div>

          {/* 2. 반건강ㆍ미병 박스 — 1줄 원본 표기 */}
          <div
            className="absolute left-0 z-10 flex items-center justify-center bg-[#BBCFE7] px-2 text-center text-[#083560]"
            style={{
              top: mcqw(122),
              width: mcqw(168),
              height: mcqw(54),
              borderRadius: mcqw(10),
            }}
          >
            <p
              className="font-semibold text-[#083560] whitespace-nowrap tracking-[-0.03em]"
              style={{
                fontSize: `clamp(13px, ${mcqw(16)}, 20px)`,
                lineHeight: 1.25,
              }}
            >
              반건강ㆍ미병
            </p>
          </div>

          {/* 3. 질병 박스 — 1줄 원본 표기 */}
          <div
            className="absolute left-0 z-10 flex items-center justify-center bg-[#CE5B5B] px-2 text-center text-white"
            style={{
              top: mcqw(244),
              width: mcqw(168),
              height: mcqw(54),
              borderRadius: mcqw(10),
            }}
          >
            <p
              className="font-semibold text-white whitespace-nowrap tracking-[-0.03em]"
              style={{
                fontSize: `clamp(13px, ${mcqw(16)}, 20px)`,
                lineHeight: 1.25,
              }}
            >
              질병
            </p>
          </div>

          {/* 한방 약재 3D 이미지 (우측 회복 U자 내부 중앙 배치) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERBAL_3D_SRC}
            alt="전통 한방 약재"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="pointer-events-none select-none absolute z-10 object-contain"
            style={{
              left: mcqw(209),
              top: mcqw(44),
              width: mcqw(88),
              height: mcqw(59),
            }}
          />

          {/* 한방치료 문구 (약재 3D 하단, 실제 HTML 텍스트) */}
          <p
            className="absolute z-10 text-center font-semibold text-[#083560] whitespace-nowrap tracking-[-0.03em]"
            style={{
              left: mcqw(193),
              top: mcqw(108),
              width: mcqw(120),
              fontSize: `clamp(13.5px, ${mcqw(16.5)}, 21px)`,
              lineHeight: 1.3,
            }}
          >
            한방치료
          </p>

          {/* 경고 아이콘 그룹 (회복 하단선 아래, 반건강→질병 진행 주의 표식) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute z-10"
            style={{
              left: mcqw(230),
              top: mcqw(184),
              width: mcqw(46),
              height: mcqw(46),
            }}
          >
            <svg
              viewBox="0 0 62 62"
              fill="none"
              className="h-full w-full"
            >
              <path d={WARNING_TRIANGLE_PATH} fill="#BBCFE7" />
            </svg>
            <span
              className="absolute inset-x-0 flex items-center justify-center font-extrabold text-white"
              style={{
                top: mcqw(9.6),
                fontSize: mcqw(22),
                lineHeight: mcqw(25),
              }}
            >
              !
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
