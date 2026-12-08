import React from 'react';
import { AN_ASSET_BASE, AN_REUSED_ASSETS } from './autonomicData';

export function AutonomicHero() {
  return (
    <>
      {/* 상단 페이지 타이틀 및 점선 구분선 (Figma 809:861, 809:860) */}
      <header className="an-top-header">
        <h1 className="an-top-header__title">자율신경실조증</h1>
        <svg
          className="an-top-header__divider"
          viewBox="0 0 1440 1"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0.5"
            x2="1440"
            y2="0.5"
            stroke="#000000"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>
      </header>

      {/* SECTION 01 — 자율신경실조증 히어로 (Figma 809:554, 숨김 809:563 제외) */}
      <section className="an-hero" aria-label="자율신경실조증 소개">
        <div className="an-hero__photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${AN_ASSET_BASE}/sec01-hero-photo.png`}
            alt="밤에 잠들지 못하고 불안해하는 모습"
            className="an-hero__photo"
            draggable={false}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AN_REUSED_ASSETS.heroLogo}
            alt="해운대 진한의원"
            className="an-hero__logo"
            draggable={false}
          />
        </div>

        <div className="an-hero__panel">
          <p className="an-hero__kicker">몸과 마음의 균형이 무너질 때</p>
          <h2 className="an-hero__title">
            <span className="an-hero__title-line1">자율신경실조증</span>
            <span className="an-hero__title-line2">(자율신경계 이상)</span>
          </h2>

          <p className="an-hero__desc">
            과로, 스트레스, 수면 부족, 지나친 긴장 등으로
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            자율신경계에 이상이 생기고, 교감신경과
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            부교감신경의 균형이 무너지면서 다양한 심리적·
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            신체적 증상이 나타납니다.
          </p>

          <p className="an-hero__desc an-hero__desc--second">
            각종 검사에서도 정상이다 보니 ‘신경성이겠지’
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            하며 지나치기 쉽지만, 오래 방치하면 삶의 질이
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            떨어지고 질병으로 발전하기도 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
