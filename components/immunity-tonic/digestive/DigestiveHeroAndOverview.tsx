import React from 'react';
import { DG_ASSET_BASE } from './digestiveData';

export function DigestiveHeroAndOverview() {
  return (
    <>
      {/* 상단 페이지 타이틀 및 점선 구분선 (Figma 847:557, 847:556) */}
      <header className="dg-top-header">
        <h1 className="dg-top-header__title">담적병(식도염, 소화불량을 비롯한 위장질환)</h1>
        <svg
          className="dg-top-header__divider"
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

      {/* SECTION 01 — 담적병 히어로 (Figma 847:404) */}
      <section className="dg-hero" aria-label="담적병 소개">
        <div className="dg-hero__visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${DG_ASSET_BASE}/sec01-hero-stomach.png`}
            alt="정상적인 위와 담적 환자의 위 단면 비교"
            className="dg-hero__img"
            draggable={false}
          />
        </div>

        <div className="dg-hero__panel">
          <p className="dg-hero__kicker">소화기 건강의 핵심!</p>
          <h2 className="dg-hero__title">
            담적병 (식도염,
            <br />
            소화불량을
            <br />
            비롯한 <span className="dg-hero__title-accent">위장질환</span>)
          </h2>

          <p className="dg-hero__desc">
            담적은 담음과 식적이 합쳐진 개념으로,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            한의학에서는 위와 장 주변 조직이 굳어지고
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            운동성이 떨어져 소화기 질환과 전신 증상을
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            유발하는 병리적 상태로 봅니다. 이를
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            십병구담(十病九痰)이라 하여 많은 질병의
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            원인으로 보았습니다.
          </p>
        </div>
      </section>

      {/* SECTION 02 — 담적은 왜 발생할까요? (Figma 848:561) */}
      <section className="dg-sec02" aria-labelledby="dg-sec02-title">
        <h2 id="dg-sec02-title" className="dg-sec-title">
          담적은 왜 <strong>발생</strong>할까요?
        </h2>

        <p className="dg-body dg-body--center dg-sec02__para1">
          담은 담(痰)이라는 글자에 보면 염증(炎)이라는 한자가 들어 있습니다.
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          즉 오랜 시간 동안 뭉쳐 있는 염증이라는 뜻으로
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          특정 질병이기보다 질병을 유발하는 병리 물질입니다.
        </p>

        <p className="dg-body dg-body--center dg-sec02__para2">
          선천적으로 위장이 약하거나 과식, 폭식, 본인 체질에
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          맞지 않는 음식, 과로, 스트레스, 각종 약물 등 다양한 원인으로 인해 음식물이
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          제대로 소화되지 못하거나 남아있는 음식 찌꺼기가 부패하면서
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          독소가 위장 점막을 손상 시키고 위장 근육층에 쌓여 굳어지는 현상으로 보았으며
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          역류성 식도염, 위염, 기능성 소화불량, 위궤양, 복부 팽만감, 잦은 가스,
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          배변의 이상 등 소화기 질환의 상당 부분이 담적병에 속한다고 볼 수 있습니다.
        </p>
      </section>
    </>
  );
}
