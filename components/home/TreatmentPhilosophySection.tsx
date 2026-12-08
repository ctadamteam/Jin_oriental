import React from 'react';
import { SectionTitle } from '../common/SectionTitle';
import { HealthRecoveryFlow } from './HealthRecoveryFlow';

const PHIL_ASSET_BASE = '/images/home/philosophy';

/** PC B-2(1320px 기준) 비례 환산 헬퍼: 1384px+에서는 Figma 원본 폰트·높이(1:1), 1024~1383px는 동기 비례 축소 */
const pcqw = (px: number) => `calc(${px} * 100cqw / 1320)`;

const SYMPTOMS = [
  { id: 1, icon: `${PHIL_ASSET_BASE}/symptom-01.png`, label: '많이 피곤하다' },
  { id: 2, icon: `${PHIL_ASSET_BASE}/symptom-02.png`, label: '소화가 안 된다' },
  { id: 3, icon: `${PHIL_ASSET_BASE}/symptom-03.png`, label: '붓는다' },
  { id: 4, icon: `${PHIL_ASSET_BASE}/symptom-04.png`, label: '시리고 뻣뻣하다' },
  { id: 5, icon: `${PHIL_ASSET_BASE}/symptom-05.png`, label: '잠을 깊게 자지 못한다' },
  { id: 6, icon: `${PHIL_ASSET_BASE}/symptom-06.png`, label: '감기가 빨리 안 낫는다' },
] as const;

const RECOVERY_ITEMS = [
  {
    id: 1,
    icon: `${PHIL_ASSET_BASE}/recovery-01.png`,
    pcWidth: 161,
    mobileWidthClass: 'w-[108px] sm:w-[122px]',
    lines: ['인체 스스로', '자생력, 면역력'] as const,
  },
  {
    id: 2,
    icon: `${PHIL_ASSET_BASE}/recovery-02.png`,
    pcWidth: 204,
    mobileWidthClass: 'w-[138px] sm:w-[154px]',
    lines: ['한열조습의', '불균형 해결'] as const,
  },
  {
    id: 3,
    icon: `${PHIL_ASSET_BASE}/recovery-03.png`,
    pcWidth: 204,
    mobileWidthClass: 'w-[138px] sm:w-[154px]',
    lines: ['장부의 기능 강화 및', '경락 순환 촉진'] as const,
  },
] as const;

function PlusMark({ sizeClass = 'w-6 h-6' }: { sizeClass?: string }) {
  return (
    <svg
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden="true"
      className={sizeClass}
    >
      <rect x="12" y="0" width="10" height="34" rx="5" fill="#659D78" />
      <rect x="0" y="12" width="34" height="10" rx="5" fill="#659D78" />
    </svg>
  );
}

export function TreatmentPhilosophySection() {
  return (
    <section
      id="treatment-philosophy"
      className="scroll-mt-28 bg-white py-14 md:py-16 lg:py-20"
      aria-labelledby="treatment-philosophy-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* 최상단 영문·국문 타이틀: 기존 메인 공통 SectionTitle 규격 통일 */}
        <div id="treatment-philosophy-heading">
          <SectionTitle
            subtitle="TREATMENT PHILOSOPHY"
            title={
              <>
                체질 개선과 근본부터 회복하는
                <span className="hidden sm:inline">
                  <br />
                </span>
                <span className="sm:hidden"> </span>
                치료가 중요합니다
              </>
            }
            className="mb-6 md:mb-10"
          />
        </div>

        {/* 상단 설명 문구 (Figma 807:413 — PC 25px Regular / lh 36 / ls -1.25px) */}
        <p className="mx-auto mb-6 sm:mb-7 text-center font-normal text-[#161616] text-[15px] sm:text-[16px] md:text-[20px] lg:mb-7 lg:text-[25px] leading-[1.6] lg:leading-[36px] tracking-[-0.04em] lg:tracking-[-0.05em] break-keep">
          건강과 질병 사이, 몸이 보내는 작은 신호부터 살피고
          <span className="hidden md:inline">
            <br />
          </span>
          <span className="md:hidden"> </span>
          개인의 체질과 건강 상태를 고려한 치료를 진행합니다.
        </p>

        {/* 한방치료의 적절한 시기 정적 배지 (Figma 807:414 — PC 전용 254×42, #083560, 비클릭 / 모바일은 미병 카드 내부 배치) */}
        <div className="hidden lg:flex justify-center lg:mb-5">
          <p className="inline-flex items-center justify-center rounded-[23px] bg-[#083560] text-white font-semibold h-[38px] px-6 text-[15px] sm:text-[16px] lg:h-[42px] lg:w-[254px] lg:px-0 lg:text-[22px] lg:leading-[25px] tracking-[-0.04em] lg:tracking-[-0.05em]">
            한방치료의 적절한 시기
          </p>
        </div>

        {/* ====================================================================
            [PC 전용 — 1024px+] B-2 (1320px 좌우 끝선 통일 + Figma 원본 폰트 유지)
           ==================================================================== */}
        <div
          className="hidden lg:block mx-auto w-full max-w-[1320px]"
          style={{ containerType: 'inline-size' }}
        >
          {/* 3열 비교 카드 + 하단 U자 그라데이션 회복 화살표 & 중앙 하향 화살표 */}
          <div
            className="relative w-full"
            style={{ height: pcqw(442) }}
          >
            {/* 카드 하단 연결선 & 화살표 인라인 SVG (Figma 807:418, 430, 475, 476) */}
            <svg
              viewBox="0 0 1320 442"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            >
              <defs>
                <linearGradient
                  id="philosophy-recovery-gradient"
                  x1="191.5"
                  y1="412"
                  x2="1128.5"
                  y2="412"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#84AE7A" />
                  <stop offset="100%" stopColor="#CE5B5B" />
                </linearGradient>
              </defs>

              {/* 질병(우) → 건강(좌) U자 그라데이션 회복 경로 */}
              <path
                d="M 1128.5 318 V 412 H 191.5 V 355"
                stroke="url(#philosophy-recovery-gradient)"
                strokeWidth="30"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 건강 카드 방향 상향 녹색 화살촉 (807:430) */}
              <polygon
                points="191.5,330 228.75,374.3 154.25,374.3"
                fill="#84AE7A"
              />

              {/* 미병·반건강 카드 하단 중앙 하늘색 하향 화살표 (807:475 + 807:476) */}
              <rect x="643.5" y="307" width="33" height="53" fill="#BBCFE7" />
              <polygon
                points="660,395.1 622.75,350.8 697.25,350.8"
                fill="#BBCFE7"
              />
            </svg>

            {/* 1. 건강 (Health) 카드 — 383×330 (원본 348:479:348 비율 유지) */}
            <article
              className="absolute top-0 left-0 z-10 overflow-hidden bg-[#85AE7A] text-white"
              style={{
                width: pcqw(383),
                height: pcqw(330),
                borderRadius: pcqw(10),
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${PHIL_ASSET_BASE}/health-person.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none select-none absolute object-contain"
                style={{
                  left: pcqw(44.5),
                  top: pcqw(20),
                  width: pcqw(203),
                  height: pcqw(203),
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${PHIL_ASSET_BASE}/health-tree.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none select-none absolute object-contain"
                style={{
                  left: pcqw(158.5),
                  top: pcqw(70),
                  width: pcqw(146),
                  height: pcqw(146),
                }}
              />
              <h3
                className="absolute inset-x-0 text-center text-white"
                style={{
                  top: pcqw(266),
                  fontSize: pcqw(22),
                  lineHeight: pcqw(30),
                  letterSpacing: pcqw(-1.1),
                }}
              >
                <span className="font-semibold">건강</span>
                <span className="font-normal"> (Health)</span>
              </h3>
            </article>

            {/* 2. 미병(未病) / 반건강 (半健康) 카드 — 530×330 */}
            <article
              className="absolute top-0 z-10 overflow-hidden bg-[#BBCFE7]"
              style={{
                left: pcqw(395),
                width: pcqw(530),
                height: pcqw(330),
                borderRadius: pcqw(10),
              }}
            >
              <ul
                className="absolute flex flex-col"
                style={{
                  left: pcqw(52),
                  top: pcqw(38),
                  gap: pcqw(6.5),
                }}
              >
                {SYMPTOMS.map((symptom) => (
                  <li
                    key={symptom.id}
                    className="flex items-center"
                    style={{ height: pcqw(29.6), gap: pcqw(8) }}
                  >
                    <span
                      className="flex shrink-0 items-center justify-center rounded-full bg-[#083560]"
                      style={{ width: pcqw(29.6), height: pcqw(29.6) }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={symptom.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="pointer-events-none select-none object-contain"
                        style={{ width: pcqw(21.5), height: pcqw(24) }}
                      />
                    </span>
                    <span
                      className="font-normal text-black whitespace-nowrap"
                      style={{
                        fontSize: pcqw(20),
                        lineHeight: pcqw(20),
                        letterSpacing: pcqw(-1),
                      }}
                    >
                      {symptom.label}
                    </span>
                  </li>
                ))}
              </ul>

              <h3
                className="absolute inset-x-0 text-center text-[#083560]"
                style={{
                  top: pcqw(266),
                  fontSize: pcqw(22),
                  lineHeight: pcqw(30),
                  letterSpacing: pcqw(-1.1),
                }}
              >
                <span className="font-semibold">미병</span>
                <span className="font-normal">(未病)</span>
                <span className="font-semibold"> / 반건강</span>
                <span className="font-normal"> (半健康)</span>
              </h3>
            </article>

            {/* 3. 질병 (Disease) 카드 — 383×330 */}
            <article
              className="absolute top-0 right-0 z-10 overflow-hidden bg-[#CE5B5B] text-white"
              style={{
                width: pcqw(383),
                height: pcqw(330),
                borderRadius: pcqw(10),
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${PHIL_ASSET_BASE}/disease-medical.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none select-none absolute object-contain"
                style={{
                  left: pcqw(72.5),
                  top: pcqw(34),
                  width: pcqw(162),
                  height: pcqw(163),
                }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${PHIL_ASSET_BASE}/disease-tree.png`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="pointer-events-none select-none absolute object-contain"
                style={{
                  left: pcqw(181.5),
                  top: pcqw(83),
                  width: pcqw(128),
                  height: pcqw(128),
                }}
              />
              <h3
                className="absolute inset-x-0 text-center text-white"
                style={{
                  top: pcqw(236),
                  fontSize: pcqw(22),
                  lineHeight: pcqw(30),
                  letterSpacing: pcqw(-1.1),
                }}
              >
                <span className="font-semibold">질병</span>
                <span className="font-normal"> (Disease)</span>
              </h3>
              <p
                className="absolute inset-x-0 text-center font-normal text-white"
                style={{
                  top: pcqw(268),
                  fontSize: pcqw(18),
                  lineHeight: pcqw(30),
                  letterSpacing: pcqw(-0.9),
                }}
              >
                질병의 씨앗을 키우게 됩니다
              </p>
            </article>
          </div>

          {/* 한방치료를 통한 회복 경로 (Figma 807:431) */}
          <div style={{ marginTop: pcqw(12) }}>
            <h3
              className="text-center font-semibold"
              style={{
                fontSize: pcqw(25),
                lineHeight: pcqw(30),
                letterSpacing: pcqw(-1.25),
              }}
            >
              <span className="text-[#161616]">한방치료를 통한 </span>
              <span className="text-[#083560]">회복 경로</span>
            </h3>

            <div
              className="mx-auto flex items-start justify-center"
              style={{ marginTop: pcqw(12), gap: pcqw(28) }}
            >
              {RECOVERY_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <div
                    className="flex flex-col items-center text-center"
                    style={{ width: pcqw(item.pcWidth) }}
                  >
                    <div
                      className="flex items-center justify-center"
                      style={{ width: pcqw(item.pcWidth), height: pcqw(199) }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="pointer-events-none select-none h-full w-full object-contain"
                      />
                    </div>
                    <p
                      className="font-normal text-[#161616] whitespace-nowrap"
                      style={{
                        fontSize: pcqw(25),
                        lineHeight: pcqw(30),
                        letterSpacing: pcqw(-1.25),
                      }}
                    >
                      {item.lines[0]}
                      <br />
                      {item.lines[1]}
                    </p>
                  </div>

                  {idx < RECOVERY_ITEMS.length - 1 && (
                    <div
                      className="flex shrink-0 items-center justify-center"
                      style={{ height: pcqw(199) }}
                    >
                      <svg
                        viewBox="0 0 34 34"
                        fill="none"
                        aria-hidden="true"
                        style={{ width: pcqw(34), height: pcqw(34) }}
                      >
                        <rect x="12" y="0" width="10" height="34" rx="5" fill="#659D78" />
                        <rect x="0" y="12" width="34" height="10" rx="5" fill="#659D78" />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* ====================================================================
            [모바일·태블릿 전용 — < 1024px] A안: 화살표 제거 3단 카드 + 흰 배경 회복 경로 (PC 무영향)
           ==================================================================== */}
        <div className="lg:hidden mx-auto max-w-[680px]">
          {/* 건강 → 미병·반건강 → 질병 3단 카드 (균일 간격, 화살표 없음) */}
          <div className="space-y-2.5 sm:space-y-3">
            {/* 1. 건강 (Health) 카드 — 아이콘+문구 좌측 정렬 (+20% 확대·간격 밀착) */}
            <article className="flex items-center justify-start gap-3 min-[360px]:gap-4 sm:gap-5 rounded-[10px] bg-[#85AE7A] px-4 min-[360px]:px-5 py-4 sm:px-7 sm:py-5 text-white">
              <div className="relative h-[76px] w-[108px] sm:h-[88px] sm:w-[126px] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${PHIL_ASSET_BASE}/health-person.png`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none select-none absolute left-0 top-0 h-[74px] w-[74px] sm:h-[86px] sm:w-[86px] object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${PHIL_ASSET_BASE}/health-tree.png`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none select-none absolute left-[49px] sm:left-[57px] bottom-0 h-[55px] w-[55px] sm:h-[65px] sm:w-[65px] object-contain"
                />
              </div>
              <h3 className="text-left text-[18px] sm:text-[20px] leading-[1.35] tracking-[-0.04em] text-white">
                <span className="font-semibold">건강</span>
                <span className="font-normal"> (Health)</span>
              </h3>
            </article>

            {/* 2. 미병(未病) / 반건강 (半健康) 카드 — 타이틀 최상단 → 한방치료의 적절한 시기 배지 → 6개 증상 */}
            <article className="rounded-[12px] bg-[#BBCFE7] px-5 py-5 sm:px-7 sm:py-6">
              <h3 className="text-center text-[16px] min-[360px]:text-[18px] sm:text-[20px] leading-[1.35] tracking-[-0.05em] text-[#083560]">
                <span className="font-semibold">미병</span>
                <span className="font-normal">(未病)</span>
                <span className="font-semibold"> / 반건강</span>
                <span className="font-normal"> (半健康)</span>
              </h3>

              {/* 한방치료의 적절한 시기 정적 배지 (모바일 전용 — 미병/반건강 바로 아래, 1번 B안 크기 유지, 비클릭) */}
              <div className="mt-2.5 flex justify-center">
                <p className="inline-flex h-[36px] items-center justify-center rounded-[23px] bg-[#083560] px-5 text-[14.5px] font-semibold tracking-[-0.04em] text-white sm:h-[38px] sm:px-6 sm:text-[15px]">
                  한방치료의 적절한 시기
                </p>
              </div>

              <ul className="mt-5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-3 gap-y-3 sm:gap-x-5 sm:gap-y-3.5">
                {SYMPTOMS.map((symptom) => (
                  <li
                    key={symptom.id}
                    className="flex items-center gap-2 sm:gap-2.5"
                  >
                    <span className="flex h-[26px] w-[26px] sm:h-[28px] sm:w-[28px] shrink-0 items-center justify-center rounded-full bg-[#083560]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={symptom.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="pointer-events-none select-none h-[19px] w-[18px] sm:h-[21px] sm:w-[20px] object-contain"
                      />
                    </span>
                    <span className="text-[14px] min-[390px]:text-[14.5px] sm:text-[16px] font-normal leading-[1.3] tracking-[-0.05em] text-black break-keep">
                      {symptom.label}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* 3. 질병 (Disease) 카드 — 아이콘+문구 좌측 정렬 (+20% 확대·간격 밀착, 건강 카드와 동일 축) */}
            <article className="flex items-center justify-start gap-3 min-[360px]:gap-4 sm:gap-5 rounded-[10px] bg-[#CE5B5B] px-4 min-[360px]:px-5 py-4 sm:px-7 sm:py-5 text-white">
              <div className="relative h-[76px] w-[108px] sm:h-[88px] sm:w-[126px] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${PHIL_ASSET_BASE}/disease-medical.png`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none select-none absolute left-[2px] top-[2px] h-[65px] w-[65px] sm:h-[74px] sm:w-[74px] object-contain"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${PHIL_ASSET_BASE}/disease-tree.png`}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="pointer-events-none select-none absolute left-[50px] sm:left-[58px] bottom-[2px] h-[53px] w-[53px] sm:h-[62px] sm:w-[62px] object-contain"
                />
              </div>
              <div className="min-w-0 text-left">
                <h3 className="text-[18px] sm:text-[20px] leading-[1.35] tracking-[-0.04em] text-white">
                  <span className="font-semibold">질병</span>
                  <span className="font-normal"> (Disease)</span>
                </h3>
                <p className="mt-0.5 text-[13.5px] sm:text-[15px] font-normal leading-[1.4] tracking-[-0.04em] text-white/95 break-keep">
                  질병의 씨앗을 키우게 됩니다
                </p>
              </div>
            </article>
          </div>

          {/* 얇은 구분선 + 순수 흰 배경 회복 경로 */}
          <div className="mt-7 border-t border-[#E6EEF6] pt-7">
            <h3 className="mb-6 text-center text-[20px] sm:text-[22px] font-semibold leading-[1.35] tracking-[-0.05em]">
              <span className="text-[#161616]">한방치료를 통한 </span>
              <span className="text-[#083560]">회복 경로</span>
            </h3>

            {/* 모바일 (< 768px): 순수 흰 배경 위 확대된 3D 아이콘 + 문구 가로 3행 */}
            <div className="mx-auto max-w-[360px] sm:max-w-[440px] md:hidden">
              {RECOVERY_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <div className="flex items-center gap-4 px-1.5 py-2.5 sm:gap-6 sm:px-3">
                    <div className="flex h-[84px] w-[90px] min-[360px]:h-[100px] min-[360px]:w-[108px] sm:h-[114px] sm:w-[122px] shrink-0 items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="pointer-events-none select-none h-full w-full object-contain"
                      />
                    </div>
                    <p className="min-w-0 flex-1 text-[16.5px] min-[360px]:text-[18.5px] sm:text-[20px] font-medium leading-[1.42] tracking-[-0.04em] text-[#161616] break-keep">
                      {item.lines[0]}
                      <br />
                      {item.lines[1]}
                    </p>
                  </div>

                  {idx < RECOVERY_ITEMS.length - 1 && (
                    <div className="my-2 flex items-center gap-3" aria-hidden="true">
                      <span className="h-px flex-1 bg-[#E5EDF5]" />
                      <PlusMark sizeClass="w-5 h-5 shrink-0" />
                      <span className="h-px flex-1 bg-[#E5EDF5]" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* 태블릿 (768px~1023px): 순수 흰 배경 위 3열 가로 배치 */}
            <div className="hidden md:flex items-start justify-center gap-5">
              {RECOVERY_ITEMS.map((item, idx) => (
                <React.Fragment key={item.id}>
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-2 flex h-[140px] items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="pointer-events-none select-none h-full w-auto object-contain"
                      />
                    </div>
                    <p className="text-[18px] font-normal leading-[1.4] tracking-[-0.04em] text-[#161616] whitespace-nowrap">
                      {item.lines[0]}
                      <br />
                      {item.lines[1]}
                    </p>
                  </div>
                  {idx < RECOVERY_ITEMS.length - 1 && (
                    <div className="flex h-[140px] shrink-0 items-center justify-center">
                      <PlusMark sizeClass="w-6 h-6" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* 신규 추가 인포그래픽 (Figma 845:21 [추가부분] — 회복 경로 3D 아이콘 하단 삽입) */}
        <HealthRecoveryFlow />
      </div>
    </section>
  );
}
