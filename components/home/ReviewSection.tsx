'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { Lock, X } from 'lucide-react';
import { BannerControls } from '../common/BannerControls';
import { SectionTitle } from '../common/SectionTitle';
import { useAccessibleOverlay } from '../common/useAccessibleOverlay';
import type { PublicReviewSummary } from '@/lib/reviews/types';

interface ReviewSectionProps {
  reviews: PublicReviewSummary[];
}

const AUTOPLAY_DELAY_MS = 4000;

export function ReviewSection({ reviews }: ReviewSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: false,
  });

  const [selectedSnap, setSelectedSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(() => Math.max(1, reviews.length));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedReview, setSelectedReview] = useState<PublicReviewSummary | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useAccessibleOverlay(Boolean(selectedReview), modalRef, () => setSelectedReview(null));

  // OS '동작 줄이기(prefers-reduced-motion)' 설정 시 초기 자동 재생 정지
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setIsPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => motion.removeEventListener('change', syncMotion);
  }, []);

  const syncCarousel = useCallback(() => {
    if (!emblaApi) return;
    setSelectedSnap(emblaApi.selectedScrollSnap());
    setSnapCount(Math.max(1, emblaApi.scrollSnapList().length));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onPointerDown = () => setIsDragging(true);
    const onPointerUp = () => setIsDragging(false);

    const frame = requestAnimationFrame(syncCarousel);
    emblaApi
      .on('select', syncCarousel)
      .on('reInit', syncCarousel)
      .on('pointerDown', onPointerDown)
      .on('pointerUp', onPointerUp);

    return () => {
      cancelAnimationFrame(frame);
      emblaApi
        .off('select', syncCarousel)
        .off('reInit', syncCarousel)
        .off('pointerDown', onPointerDown)
        .off('pointerUp', onPointerUp);
    };
  }, [emblaApi, syncCarousel]);

  // PC·모바일 공통 4초 자동 슬라이드 (1장씩 무한 순환 / 호버·포커스·드래그·팝업 오픈 시 자동 정지, 조작 시 타이머 리셋)
  useEffect(() => {
    if (!emblaApi || !isPlaying || isHovered || isFocused || isDragging || selectedReview) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        emblaApi.scrollNext();
      }
    }, AUTOPLAY_DELAY_MS);

    return () => window.clearInterval(timer);
  }, [emblaApi, isPlaying, isHovered, isFocused, isDragging, selectedReview, selectedSnap]);

  const handlePrev = () => emblaApi?.scrollPrev();
  const handleNext = () => emblaApi?.scrollNext();
  const handleTogglePlay = () => setIsPlaying((prev) => !prev);

  return (
    <section id="real-reviews" className="scroll-mt-28 bg-white py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* 기존 5섹션 한글·영문 타이틀 100% 유지 */}
        <SectionTitle
          subtitle="REAL REVIEWS"
          title={
            <span className="flex flex-col items-center justify-center">
              <span>진한의원과 함께한</span>
              <span>고객님들의 솔직한 후기</span>
            </span>
          }
        />

        {/* B안: 4·6섹션과 동일한 max-w-[1320px] 가로 정렬 + PC 4장 / 모바일 스와이프 */}
        <div
          className="mx-auto mt-8 max-w-[1320px] md:mt-12"
          role="region"
          aria-label="진한의원 진료후기 슬라이드"
          aria-roledescription="슬라이더"
        >
          <div
            className="overflow-hidden py-2"
            ref={emblaRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsFocused(false);
              }
            }}
          >
            <div className="flex touch-pan-y -ml-3 md:-ml-4 lg:-ml-5 xl:-ml-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="min-w-0 shrink-0 pl-3 basis-[85%] sm:basis-[68%] md:pl-4 md:basis-1/2 lg:pl-5 lg:basis-1/3 xl:pl-6 xl:basis-1/4"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedReview(review)}
                    aria-label={`${review.label} 상세 내용 보기 (로그인 필요)`}
                    className="group flex h-[296px] md:h-[312px] w-full flex-col rounded-2xl border border-[#D7E1EB] bg-white p-5 xl:p-6 text-left shadow-[0_6px_20px_rgba(8,53,96,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#083560]/45 hover:shadow-[0_10px_28px_rgba(8,53,96,0.11)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083560]"
                  >
                    {/* 상단: 비식별 후기 번호만 깔끔하게 표시 */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#EAF1F8] px-2.5 py-1 text-xs font-extrabold tracking-[0.06em] text-[#083560]">
                        {review.label}
                      </span>
                    </div>

                    {/* 중앙 상단: 검수된 비로그인 공개 첫 문장만 표시 (최대 3줄) */}
                    <p className="mt-4 line-clamp-3 break-keep text-[15px] xl:text-[16px] font-bold leading-[1.6] tracking-[-0.02em] text-[#0F172A]">
                      {review.previewLine}
                    </p>

                    {/* 중앙 하단: 딥 네이비 가려진 본문 실루엣(장식) + 화이트 잠금 안내 1줄 (실제 본문은 서버 격리) */}
                    <div className="mt-auto pt-4">
                      <div className="relative overflow-hidden rounded-xl border border-[#083560]/20 bg-gradient-to-br from-[#1C426B] via-[#13355A] to-[#0C2948] px-3.5 py-[18px] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 group-hover:from-[#16395F] group-hover:via-[#0F2E50] group-hover:to-[#08203B]">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none select-none space-y-2.5 opacity-80 blur-[1.5px]"
                        >
                          <div className="h-2.5 w-[92%] rounded-full bg-white/15" />
                          <div className="h-2.5 w-full rounded-full bg-white/12" />
                          <div className="h-2.5 w-[72%] rounded-full bg-white/10" />
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#0E2C4D]/35 via-[#0E2C4D]/55 to-[#0C2644]/75 px-3">
                          <div className="inline-flex max-w-full items-center justify-center gap-1.5">
                            <Lock
                              size={14}
                              strokeWidth={2.2}
                              aria-hidden="true"
                              className="shrink-0 text-white/95 transition-transform duration-200 group-hover:scale-105"
                            />
                            <span className="break-keep text-[11.5px] sm:text-[12.5px] font-semibold leading-tight tracking-[-0.02em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                              로그인 후 확인하실 수 있습니다.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 최하단: 기존 이용 정보 활용 (임의 날짜·이름 미생성) */}
                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                      <span className="truncate">{review.meta || '네이버 방문자 후기'}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[11px] font-semibold text-[#083560]/75 transition-colors group-hover:text-[#083560]"
                      >
                        보기 →
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 하단 슬라이드 이동 및 자동 재생 컨트롤 (1·2섹션 공통 BannerControls 통일) */}
          <div className="mt-4 md:mt-6">
            <BannerControls
              label="진료후기"
              index={selectedSnap}
              count={snapCount}
              playing={isPlaying}
              previous={handlePrev}
              next={handleNext}
              onToggle={handleTogglePlay}
            />
          </div>

          <p className="mt-2.5 text-center text-xs leading-5 text-slate-400 md:hidden">
            옆으로 밀어 다른 진료후기를 확인하세요.
          </p>

          <p className="mx-auto mt-5 max-w-[1320px] break-keep text-center text-[13px] font-medium leading-6 text-slate-600 md:mt-7 md:text-sm">
            개인마다 치료 효과 및 결과는 다를 수 있습니다.
          </p>
        </div>
      </div>

      {/* 비로그인 잠금 안내 팝업 (3안 — 2단계 로그인 연동 시 실제 로그인·상세 열람으로 교체) */}
      {selectedReview &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-lock-modal-title"
            tabIndex={-1}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
            onClick={(event) => {
              if (event.target === event.currentTarget) setSelectedReview(null);
            }}
          >
            <div className="relative w-full max-w-[420px] rounded-2xl border border-[#D7E1EB] bg-white p-6 sm:p-7 shadow-2xl">
              <button
                type="button"
                data-autofocus
                onClick={() => setSelectedReview(null)}
                aria-label="안내 창 닫기"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-[#083560]"
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF1F8] text-[#083560]">
                <Lock size={22} strokeWidth={2.2} aria-hidden="true" />
              </div>

              <h3
                id="review-lock-modal-title"
                className="mt-4 break-keep text-center text-lg font-bold leading-snug text-[#0F172A]"
              >
                로그인 후 전체 진료후기를
                <br />
                확인하실 수 있습니다.
              </h3>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4">
                <span className="inline-block text-xs font-extrabold tracking-[0.06em] text-[#083560]">
                  {selectedReview.label}
                </span>
                <p className="mt-1.5 line-clamp-2 break-keep text-sm font-semibold leading-6 text-slate-700">
                  {selectedReview.previewLine}
                </p>
              </div>

              <p className="mt-4 break-keep text-center text-[13.5px] leading-6 text-slate-600">
                진료후기 상세 내용은 의료법 준수 및 환자 보호를 위해 회원 로그인 후 열람 가능합니다.
                <br />
                <strong className="font-semibold text-[#083560]">
                  회원 로그인 기능은 현재 준비중입니다.
                </strong>
              </p>

              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                className="mt-6 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#083560] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#062747] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083560]"
              >
                확인
              </button>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
