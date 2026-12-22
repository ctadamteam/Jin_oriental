'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAccessibleOverlay } from './useAccessibleOverlay';
import { MainPopupHolidayNotice } from './MainPopupHolidayNotice';
import { MainPopupWinterEvent } from './MainPopupWinterEvent';

const TAB_ORDER = [3, 0, 1, 2] as const;
const AUTO_SLIDE_INTERVAL = 5000;
const SLIDE_DURATION = 650;

export default function MainPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(3);
  const [outgoingTab, setOutgoingTab] = useState<number | null>(null);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const [isAutoSlidePaused, setIsAutoSlidePaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [isHideToday, setIsHideToday] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);

  // 페이지 마운트 시 로컬 스토리지 확인하여 노출 여부 결정 (PC·모바일 모두 월별이벤트(3)를 첫 화면으로 노출)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setActiveTab(3);
      setOutgoingTab(null);
      try {
        const hideUntil = localStorage.getItem('hide_main_popup_until');
        if (!hideUntil || !Number.isFinite(Number(hideUntil)) || Date.now() > Number(hideUntil)) setIsOpen(true);
      } catch {
        setIsOpen(true);
      }
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  // 직접 조작하거나 모션 줄이기를 선택한 경우에는 자동 전환을 멈춥니다.
  useEffect(() => {
    if (!isOpen || isAutoSlidePaused || reducedMotion) return;

    const timer = window.setTimeout(() => {
      if (document.visibilityState !== 'visible') {
        setTimerResetKey((prev) => prev + 1);
        return;
      }
      const currentIndex = TAB_ORDER.indexOf(activeTab as (typeof TAB_ORDER)[number]);
      const nextIndex = (currentIndex + 1) % TAB_ORDER.length;
      const nextTab = TAB_ORDER[nextIndex];
      setOutgoingTab(activeTab);
      setActiveTab(nextTab);
    }, AUTO_SLIDE_INTERVAL);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen, activeTab, timerResetKey, isAutoSlidePaused, reducedMotion]);

  // 슬라이드 이동(650ms) 완료 후 이전 탭을 대기 위치(왼쪽 -100%)로 복귀
  useEffect(() => {
    if (outgoingTab === null) return;

    const cleanupTimer = window.setTimeout(() => {
      setOutgoingTab(null);
    }, SLIDE_DURATION);

    return () => {
      window.clearTimeout(cleanupTimer);
    };
  }, [outgoingTab, activeTab]);

  const handleSelectTab = (nextTab: number) => {
    setTimerResetKey((prev) => prev + 1);
    if (nextTab === activeTab) return;
    setOutgoingTab(activeTab);
    setActiveTab(nextTab);
  };

  const getSlidePanelClass = (tabId: number) => {
    const baseClass = 'absolute inset-0 overflow-y-auto overscroll-contain flex flex-col will-change-transform motion-reduce:transition-none';
    if (tabId === activeTab) {
      return `${baseClass} z-20 translate-x-0 opacity-100 pointer-events-auto ${
        outgoingTab !== null ? 'transition-transform duration-[650ms] ease-in-out' : 'transition-none'
      }`;
    }
    if (tabId === outgoingTab) {
      return `${baseClass} z-10 translate-x-full opacity-100 pointer-events-none transition-transform duration-[650ms] ease-in-out`;
    }
    return `${baseClass} z-0 -translate-x-full opacity-0 pointer-events-none select-none transition-none`;
  };

  const handleClose = () => {
    if (isHideToday) {
      // 24시간(86400000ms) 동안 숨김
      const expiry = new Date().getTime() + 24 * 60 * 60 * 1000;
      try { localStorage.setItem('hide_main_popup_until', expiry.toString()); } catch { /* Closing remains available when storage is blocked. */ }
    }
    setOutgoingTab(null);
    setIsOpen(false);
  };

  useAccessibleOverlay(isOpen, popupRef, handleClose);

  const toggleHideToday = () => {
    setIsHideToday(!isHideToday);
  };

  if (!isOpen) return null;

  return (
    <div ref={popupRef} role="dialog" aria-modal="true" aria-label="진한의원 안내" tabIndex={-1} onPointerDownCapture={() => setIsAutoSlidePaused(true)} onKeyDownCapture={() => setIsAutoSlidePaused(true)} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/65 backdrop-blur-[3px] p-3 sm:p-4 animate-fade-in motion-reduce:animate-none">
      {/* 팝업 카드: 모바일 디자인을 유지하고 화면 높이에 맞춰 내부 스크롤 */}
      <div className="main-popup-root relative w-[min(360px,calc(100vw-24px))] h-[min(600px,calc(100dvh-24px))] lg:w-full lg:max-w-[1080px] lg:h-[min(600px,calc(100dvh-32px))] bg-primary-popup rounded-none overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.35)] flex flex-col lg:flex-row">

        {/* 우측 상단 닫기 X 버튼 (모바일: 1-C 우측 상단 탭 모서리 위 / 데스크톱: 기존 위치·스타일 100% 유지) */}
        <button
          onClick={handleClose}
          className={`absolute top-1.5 right-1.5 lg:top-4 lg:right-4 z-30 text-base lg:text-2xl font-bold w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer select-none lg:text-white/80 lg:hover:text-white lg:bg-black/30 lg:hover:bg-black/45 ${
            activeTab === 0
              ? 'bg-[#0B203E]/15 text-[#0B203E] hover:bg-[#0B203E]/25'
              : 'bg-black/25 text-white/85 hover:text-white hover:bg-black/45'
          }`}
          aria-label="닫기"
        >
          &times;
        </button>

        {/* 카테고리 바 (PC·모바일 공통 순서: ①월별이벤트 ②방송안내 ③휴진안내 ④비대면 다이어트한약) */}
        <div className="w-full h-[88px] lg:h-auto lg:w-[240px] bg-primary-popup flex flex-row lg:flex-col justify-between lg:pt-0 lg:pb-6 shrink-0 select-none">
          <div className="w-full h-full lg:h-auto grid grid-cols-2 grid-rows-2 lg:flex lg:flex-col justify-start">
            <button
              onClick={() => handleSelectTab(0)} aria-pressed={activeTab === 0} aria-controls="clinic-announcement-content"
              className={`order-2 pr-12 lg:pr-6 h-full lg:h-auto lg:py-5 px-2 lg:px-6 flex items-center justify-center lg:block text-center lg:text-left text-xs lg:text-sm xl:text-base font-bold tracking-tight lg:tracking-normal transition-all relative border-b border-white/10 lg:border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] ${
                activeTab === 0
                  ? 'bg-[#EEEFF1] text-primary-dark lg:rounded-r-none'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              방송안내
            </button>
            <button
              onClick={() => handleSelectTab(1)} aria-pressed={activeTab === 1} aria-controls="clinic-announcement-content"
              className={`order-3 h-full lg:h-auto lg:py-5 px-2 lg:px-6 flex items-center justify-center lg:block text-center lg:text-left text-xs lg:text-sm xl:text-base font-bold tracking-tight lg:tracking-normal transition-all relative border-r border-white/10 lg:border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] ${
                activeTab === 1
                  ? 'bg-[#EEEFF1] text-primary-dark lg:rounded-r-none'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              휴진안내
            </button>
            <button
              onClick={() => handleSelectTab(2)} aria-pressed={activeTab === 2} aria-controls="clinic-announcement-content"
              className={`order-4 h-full lg:h-auto lg:py-5 px-2 lg:px-6 flex items-center justify-center lg:block text-center lg:text-left text-xs lg:text-sm xl:text-base font-bold tracking-tight lg:tracking-normal transition-all relative lg:border-none cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-4px] ${
                activeTab === 2
                  ? 'bg-[#EEEFF1] text-primary-dark lg:rounded-r-none'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              비대면 다이어트한약
            </button>
            <button
              onClick={() => handleSelectTab(3)} aria-pressed={activeTab === 3} aria-controls="clinic-announcement-content"
              className={`order-1 h-full lg:h-auto lg:py-5 px-2 lg:px-6 flex items-center justify-center lg:block text-center lg:text-left text-xs lg:text-sm xl:text-base font-bold tracking-tight lg:tracking-normal transition-all relative border-r border-b border-white/10 lg:border-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] ${
                activeTab === 3
                  ? 'bg-[#EEEFF1] text-primary-dark lg:rounded-r-none'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              월별이벤트
            </button>
          </div>

          {/* 탭바 하단 진한의원 로고 (데스크톱 전용) */}
          <div className="hidden lg:flex justify-center items-center px-4 mt-auto pt-8">
            <img
              src="/images/logo.png"
              alt="진한의원"
              className="w-[120px] h-auto object-contain pointer-events-none select-none"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
        </div>

        {/* 우측 콘텐츠 및 상세 영역 */}
        <div className="min-h-0 min-w-0 flex-1 flex flex-col overflow-hidden">

          {/* 작은 화면에서도 콘텐츠와 하단 닫기 버튼에 접근할 수 있도록 내부 스크롤 허용 */}
          <div id="clinic-announcement-content" className="min-h-0 flex-1 relative overflow-hidden">

            {/* ============================================================
                1. 방송안내 탭
               ============================================================ */}
            <div className={getSlidePanelClass(0)} aria-hidden={activeTab !== 0} inert={activeTab !== 0}>
              <>
                {/* [PC 전용] 좌측 컬럼 상단 슬로건 통합 + 우측 인물 무자막 노출 (시안 B) */}
                <div className="hidden lg:flex shrink-0 flex-1 w-full h-full min-h-[460px] lg:min-h-[548px] lg:p-8 xl:p-9 text-white flex-row items-center justify-between relative overflow-hidden select-text bg-[#39322E]">
                  <div
                    className="absolute inset-0 bg-cover bg-no-repeat bg-[position:56%_center] pointer-events-none select-none"
                    style={{ backgroundImage: "url('/images/main/popup/261020_popup3_w.png')" }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none select-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(90deg, rgba(46, 39, 35, 0.92) 0%, rgba(46, 39, 35, 0.78) 22%, rgba(46, 39, 35, 0.35) 33%, rgba(46, 39, 35, 0.08) 40%, rgba(46, 39, 35, 0) 45%)',
                    }}
                  />

                  <div className="h-full max-w-[50%] relative z-10 flex flex-col pt-6 [text-shadow:0_1px_4px_rgba(0,0,0,0.65)]">
                    <div className="pb-3.5 border-b border-white/20">
                      <p className="font-paperlogy font-normal text-[#E5DAC9] text-[18.5px] leading-[1.3] tracking-[-0.04em] mb-1.5">
                        식욕억제 단계만 나눠진
                        <br />
                        기성한약이 아닌
                      </p>
                      <p className="font-paperlogy font-extrabold text-[28px] leading-[1.2] tracking-[-0.04em]">
                        <span className="text-[#94B8FF]">
                          개인별 / 원인별
                          <br />
                          일대일 맞춤한약만
                        </span>
                        <span className="text-white">
                          을
                          <br />
                          고집합니다
                        </span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col items-start">
                      <div className="mb-2.5">
                        <span className="inline-block font-paperlogy font-extrabold italic tracking-tight bg-[#ED193A] px-2 py-0.5 rounded text-xs">
                          KNN
                        </span>
                      </div>

                      <p className="text-[15px] xl:text-[16px] font-medium text-white/85 leading-[1.35] tracking-[-0.02em] mb-1.5">
                        2026년 5월 21일
                      </p>

                      <h3 className="text-[38px] xl:text-[40px] font-extrabold leading-[1.2] tracking-[-0.03em] mb-2.5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
                        KNN 닥터스
                      </h3>

                      <p className="text-[19px] xl:text-[20px] font-bold text-white/95 leading-[1.38] tracking-[-0.03em] mb-7">
                        30대부터 60대까지
                        <br />
                        생애주기별 &apos;순환다이어트&apos;
                      </p>

                      <div>
                        <Link
                          href="/#jin-story"
                          onClick={handleClose}
                          className="inline-flex min-h-11 items-center justify-center bg-white text-blue-900 font-bold px-6 py-2.5 rounded-full text-sm [text-shadow:none] transition-all hover:scale-[1.03] cursor-pointer"
                        >
                          방송 바로보기
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* [모바일 전용] 상단 베이지톤 중앙 정렬 3줄 홍보문구 -> 중단 인물 노출 -> 하단 바닥 밀착형 그라데이션 위 방송정보+버튼 */}
                <div className="flex lg:hidden shrink-0 flex-1 w-full h-full min-h-[460px] lg:min-h-[548px] flex-col justify-between relative overflow-hidden select-text bg-[#2A2421]">
                  {/* 인물 배경 이미지 (중단 우측에 얼굴이 온전히 보이도록 배치하고 하단은 그라데이션 안으로 완전히 수렴) */}
                  <div
                    className="absolute inset-x-0 top-0 h-[460px] bg-[length:100%_auto] bg-no-repeat bg-[position:center_-34px] pointer-events-none select-none"
                    style={{ backgroundImage: "url('/images/main/popup/261020_popup3_h.png')" }}
                  />
                  {/* 상단 벽지 색상(#A89182) 소프트 연결 그라데이션 */}
                  <div
                    className="absolute inset-x-0 top-0 h-[100px] pointer-events-none select-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(180deg, #A89182 0%, rgba(168, 145, 130, 0.88) 58%, rgba(168, 145, 130, 0.45) 82%, rgba(168, 145, 130, 0) 100%)',
                    }}
                  />
                  {/* 하단 다크 브라운 그라데이션 (높이 축소 및 농도 완화) */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-[210px] pointer-events-none select-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(180deg, rgba(42, 36, 33, 0) 0%, rgba(42, 36, 33, 0.28) 18%, rgba(42, 36, 33, 0.62) 38%, rgba(42, 36, 33, 0.82) 60%, rgba(42, 36, 33, 0.92) 82%, #2A2421 100%)',
                    }}
                  />

                  {/* 상단: 베이지톤 위 3줄 홍보 문구 (가운데 정렬 + 크기 확대) */}
                  <div className="relative z-10 px-3 pt-[18px] text-center">
                    <p className="font-paperlogy font-normal text-[#212121] text-[13px] min-[360px]:text-[13.5px] leading-[1.28] tracking-[-0.05em] mb-1">
                      식욕억제 단계만 나눠진 기성한약이 아닌
                    </p>
                    <p className="font-paperlogy font-extrabold text-[18.5px] min-[360px]:text-[20px] leading-[1.18] tracking-[-0.05em]">
                      <span className="text-[#123960]">
                        개인별 / 원인별
                        <br />
                        일대일 맞춤한약만
                      </span>
                      <span className="text-[#212121]">을 고집합니다</span>
                    </p>
                  </div>

                  {/* 하단: 신규 방송정보 문구 + 버튼 */}
                  <div className="relative z-10 px-4 pb-4 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                    <div className="mb-2">
                      <span className="inline-block font-paperlogy font-extrabold italic tracking-tight bg-[#ED193A] px-1.5 py-0.5 rounded text-[10px] shadow-sm">
                        KNN
                      </span>
                    </div>

                    <p className="text-[12.5px] min-[360px]:text-[13px] font-medium text-white/85 leading-[1.3] tracking-[-0.02em] mb-1">
                      2026년 5월 21일
                    </p>

                    <h3 className="text-[33px] min-[360px]:text-[34px] font-extrabold leading-[1.2] tracking-[-0.03em] mb-1.5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                      KNN 닥터스
                    </h3>

                    <p className="text-[15.5px] min-[360px]:text-[16px] font-bold text-white/95 leading-[1.38] tracking-[-0.03em] whitespace-nowrap mb-4">
                      30대부터 60대까지 생애주기별 &apos;순환다이어트&apos;
                    </p>

                    <div>
                      <Link
                        href="/#jin-story"
                        onClick={handleClose}
                        className="inline-flex min-h-11 items-center justify-center bg-white text-blue-900 font-bold px-5 py-1.5 rounded-full text-xs [text-shadow:none] transition-all hover:scale-[1.03] cursor-pointer"
                      >
                        방송 바로보기
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            </div>

            {/* ============================================================
                2. 휴진안내 탭 — 12월 휴진 (Figma 889:114)
               ============================================================ */}
            <div className={getSlidePanelClass(1)} aria-hidden={activeTab !== 1} inert={activeTab !== 1}>
              <MainPopupHolidayNotice />
            </div>

            {/* ============================================================
                3. 비대면 다이어트한약 탭
               ============================================================ */}
            <div className={getSlidePanelClass(2)} aria-hidden={activeTab !== 2} inert={activeTab !== 2}>
              <>
                {/* [PC 전용] 기존 배경 유지 + 좌측 가독성 그라데이션 보강 + 무뱃지 4단 타이포그래피 공지 */}
                <div className="hidden lg:flex shrink-0 flex-1 w-full h-full min-h-[460px] lg:min-h-[548px] lg:px-7 lg:py-6 xl:px-9 xl:py-7 text-white flex-col justify-between relative overflow-hidden select-text">
                  <div
                    className="absolute inset-0 bg-cover bg-[position:30%_center] xl:bg-center pointer-events-none select-none"
                    style={{ backgroundImage: "url('/images/main/popup/popup_bg_3_clean.jpg')" }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none select-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(90deg, rgba(18, 26, 35, 0.90) 0%, rgba(18, 26, 35, 0.84) 36%, rgba(18, 26, 35, 0.62) 50%, rgba(18, 26, 35, 0.18) 62%, rgba(18, 26, 35, 0) 72%)',
                    }}
                  />
                  <div className="absolute top-1/2 -left-12 w-48 h-48 rounded-full bg-[#A4B7CC]/15 blur-xl pointer-events-none select-none" />
                  <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-[#FAFAFA]/5 blur-lg pointer-events-none select-none" />

                  <img
                    src="/images/main/popup/popup_3_phone.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute right-[47px] bottom-[28px] w-[106px] h-auto z-10 pointer-events-none select-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
                  />

                  <div className="w-full max-w-[405px] xl:max-w-[445px] flex-1 flex flex-col justify-center z-10 break-keep [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
                    {/* 1. 제목 및 부제 */}
                    <div className="mb-4">
                      <h3 className="text-[21px] xl:text-[23px] font-extrabold leading-[1.3] tracking-[-0.03em] text-white">
                        비대면 진료 기준이
                        <br />
                        <span className="text-[#93C5FD]">2026년 12월 24일</span>부터 변경됩니다.
                      </h3>
                      <p className="mt-1.5 text-[13px] xl:text-[13.5px] font-semibold text-[#C5D8EC]">
                        (비대면 진료 일부 제한)
                      </p>
                    </div>

                    {/* 2. 도입 문구 + 4개 안내 항목 (한 묶음, 중간 구분선 없음) */}
                    <div className="mb-4">
                      <p className="text-[13.5px] xl:text-[14px] font-semibold text-[#D6E4F3] mb-2">
                        개정 의료법 시행에 따라
                      </p>
                      <ul className="space-y-2 text-[13px] xl:text-[13.5px] leading-[1.45] text-slate-100">
                        <li className="flex items-start gap-2">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">비대면 진료가 없어지는 것은 아닙니다.</strong>
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            다이어트 한약 외에 <strong className="font-bold text-white">치료약, 체질 개선 한약</strong>은 비대면 진료 <strong className="font-bold text-[#93C5FD]">가능</strong>합니다.
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">부산 지역</strong>은 비대면 진료가 <strong className="font-bold text-[#93C5FD]">가능</strong>합니다.{' '}
                            <span className="text-slate-300">(1회 한정 한 달분 처방 가능)</span>
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">부산 외 지역</strong>은 비대면 진료 <strong className="font-bold text-[#F2C97D]">불가</strong>.{' '}
                            <span className="text-slate-300">(12월 24일까지 선결제한 것은 가능)</span>
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* 3. 문의 안내 */}
                    <p className="text-[12.5px] xl:text-[13px] leading-[1.5] text-white/90 mb-4">
                      자세한 문의는{' '}
                      <a href="tel:0517140040" className="font-bold text-white hover:underline underline-offset-2 whitespace-nowrap">
                        051.714.0040
                      </a>{' '}
                      혹은{' '}
                      <a href="tel:01076860041" className="font-bold text-white hover:underline underline-offset-2 whitespace-nowrap">
                        010.7686.0041
                      </a>
                      로 연락 주시면 상세하게 설명드리겠습니다.
                    </p>

                    {/* 4. 기존 설문지 작성 버튼 100% 유지 */}
                    <div>
                      <Link
                        href="/reservation" onClick={handleClose}
                        className="inline-flex min-h-11 items-center justify-center bg-white text-[#08325C] font-bold px-6 py-2.5 rounded-full text-sm [text-shadow:none] transition-all hover:scale-[1.03] cursor-pointer"
                      >
                        비대면 설문지 작성하기
                      </Link>
                    </div>
                  </div>
                </div>

                {/* [모바일 전용] 좌(스마트폰)·중(원장님)·우(모니터) 3요소 비겹침 노출 + 하향 그라데이션 위 4단 공지+버튼 */}
                <div className="flex lg:hidden shrink-0 flex-1 w-full min-h-full flex-col relative overflow-x-hidden select-text bg-[#1D242B] text-white">
                  {/* 상단 진료실 원장님·모니터 전체 폭(100%) 노출 */}
                  <div
                    className="absolute inset-x-0 top-0 h-[182px] min-[360px]:h-[218px] bg-[length:100%_auto] bg-no-repeat bg-[position:center_-10px] min-[360px]:bg-[position:center_-14px] pointer-events-none select-none"
                    style={{ backgroundImage: "url('/images/main/popup/popup_bg_3_clean.jpg')" }}
                  />
                  {/* 원장님 얼굴·어깨·모니터를 56%까지 원본 밝기로 보존하고 하단 텍스트 직전에서만 #1D242B로 수렴 */}
                  <div
                    className="absolute inset-x-0 top-0 h-[183px] min-[360px]:h-[219px] pointer-events-none select-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(180deg, rgba(29, 36, 43, 0) 0%, rgba(29, 36, 43, 0) 56%, rgba(29, 36, 43, 0.35) 68%, rgba(29, 36, 43, 0.88) 83%, #1D242B 95%, #1D242B 100%)',
                    }}
                  />

                  {/* 좌측 상단 스마트폰 목업 그래픽 (우측 모니터·중앙 원장님과 0% 겹침) */}
                  <img
                    src="/images/main/popup/popup_3_phone.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute left-3 top-3 w-[48px] min-[360px]:w-[56px] h-auto z-10 pointer-events-none select-none drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
                  />

                  {/* 하단: 4단 타이포그래피 공지 및 기존 버튼 */}
                  <div className="relative z-10 mt-auto px-3.5 pb-3.5 pt-[108px] min-[360px]:pt-[122px] break-keep [text-shadow:0_1px_2px_rgba(0,0,0,0.35)]">
                    {/* 1. 제목 및 부제 */}
                    <div className="mb-2">
                      <h3 className="text-[16.5px] min-[360px]:text-[17.5px] font-extrabold leading-[1.26] tracking-[-0.03em] text-white">
                        비대면 진료 기준이
                        <br />
                        <span className="text-[#93C5FD]">2026년 12월 24일</span>부터 변경됩니다.
                      </h3>
                      <p className="mt-0.5 text-[11px] min-[360px]:text-[11.5px] font-semibold text-[#C5D8EC]">
                        (비대면 진료 일부 제한)
                      </p>
                    </div>

                    {/* 2. 도입 문구 + 4개 안내 항목 (한 묶음) */}
                    <div className="mb-2.5">
                      <p className="text-[11px] min-[360px]:text-[11.5px] font-semibold text-[#D6E4F3] mb-1">
                        개정 의료법 시행에 따라
                      </p>
                      <ul className="space-y-1 text-[11px] min-[360px]:text-[11.5px] leading-[1.36] text-slate-100">
                        <li className="flex items-start gap-1.5">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">비대면 진료가 없어지는 것은 아닙니다.</strong>
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            다이어트 한약 외에 <strong className="font-bold text-white">치료약, 체질 개선 한약</strong>은 비대면 진료 <strong className="font-bold text-[#93C5FD]">가능</strong>합니다.
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">부산 지역</strong>은 비대면 진료가 <strong className="font-bold text-[#93C5FD]">가능</strong>합니다.{' '}
                            <span className="text-slate-300">(1회 한정 한 달분 처방 가능)</span>
                          </span>
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="text-[#A4B7CC] shrink-0 mt-0.5">✔</span>
                          <span>
                            <strong className="font-bold text-white">부산 외 지역</strong>은 비대면 진료 <strong className="font-bold text-[#F2C97D]">불가</strong>.{' '}
                            <span className="text-slate-300">(12월 24일까지 선결제한 것은 가능)</span>
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* 3. 문의 안내 */}
                    <p className="text-[10.5px] min-[360px]:text-[11px] leading-[1.4] text-white/90 mb-2.5">
                      자세한 문의는{' '}
                      <a href="tel:0517140040" className="font-bold text-white underline-offset-2 whitespace-nowrap">
                        051.714.0040
                      </a>{' '}
                      혹은{' '}
                      <a href="tel:01076860041" className="font-bold text-white underline-offset-2 whitespace-nowrap">
                        010.7686.0041
                      </a>
                      로 연락 주시면 상세하게 설명드리겠습니다.
                    </p>

                    {/* 4. 기존 설문지 작성 버튼 100% 유지 */}
                    <div>
                      <Link
                        href="/reservation" onClick={handleClose}
                        className="inline-flex min-h-11 items-center justify-center bg-white text-[#08325C] font-bold px-5 py-2 rounded-full text-xs [text-shadow:none] transition-all hover:scale-[1.03] cursor-pointer"
                      >
                        비대면 설문지 작성하기
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            </div>

            {/* ============================================================
                4. 월별이벤트 - 겨울이벤트 탭 (Figma 807:213)
               ============================================================ */}
            <div className={getSlidePanelClass(3)} aria-hidden={activeTab !== 3} inert={activeTab !== 3}>
              <MainPopupWinterEvent onClose={handleClose} />
            </div>

          </div>

          {/* 하단 오늘하루보지않기 바 (모바일: 52px 고정 / 데스크톱: 기존 패딩 유지) */}
          <div className="h-[52px] bg-primary-popup text-white text-xs px-4 lg:px-5 flex justify-between items-center select-none font-semibold shrink-0">
            <button
              onClick={toggleHideToday}
              aria-pressed={isHideToday} className="flex min-h-11 items-center gap-2 transition-all cursor-pointer font-bold"
            >
              <div className={`w-4 h-4 border rounded flex items-center justify-center transition-all ${
                isHideToday ? 'bg-primary-dark border-primary-dark text-white' : 'border-primary-dark/50'
              }`}>
                {isHideToday && (
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              오늘 하루 이 창을 열지 않기
            </button>
            <button
              onClick={handleClose}
              className="min-h-11 shrink-0 font-bold transition-all px-5 py-1.5 bg-primary-dark text-white rounded-md cursor-pointer shadow-sm"
            >
              닫기
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
