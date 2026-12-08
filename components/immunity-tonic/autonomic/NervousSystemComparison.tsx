import React from 'react';
import { NERVOUS_COMPARE_CARDS } from './autonomicData';

function DownArrowSvg() {
  return (
    <svg
      className="an-nervous-card__arrow"
      viewBox="0 0 22 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 2V20M11 20L3.5 12.5M11 20L18.5 12.5"
        stroke="#083560"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NervousSystemComparison() {
  return (
    <section className="an-sec02" aria-labelledby="an-sec02-heading">
      <h2 id="an-sec02-heading" className="an-sec-title">
        우리 몸의 균형을 조절하는
        <br />
        <strong>자율신경계</strong>
      </h2>

      <div className="an-sec02__leads">
        <p className="an-body-text">
          자율신경은 의식적으로 명령하지 않아도
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          몸 스스로 심장박동, 혈압, 체온, 소화, 땀 등을 조절하는 신경계입니다.
        </p>

        <p className="an-body-text">
          교감신경과 부교감신경은 상황에 맞춰 함께 작동하는데
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          교감신경은 주로 활동하거나 긴장할 때 몸을 준비시킨다면, 부교감신경은 휴식이나 안정,
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          음식 섭취, 수면 시에 주로 작동하면서 몸을 이완시키는 역할을 합니다.
        </p>

        <p className="an-body-text">
          교감신경계가 활발할 때에는 심박수가 빨라지고
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          뇌와 근육으로의 혈류량이 증가하는 반면, 소화기와 내분비계, 생식기로의
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          혈류량이 줄어들고, 부교감신경계가 활발할 때에는 이와 반대가 되어
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          심박수가 느려지고 뇌와 근육은 휴식 상태, 소화, 배변, 배뇨 활동이 촉진됩니다.
        </p>
      </div>

      {/* 하단 연회색 비교 영역 (Figma 811:885) */}
      <div className="an-sec02__compare-box">
        <h3 className="an-sec02__badge">자율신경계의 두가지 종류</h3>

        <p className="an-body-text an-sec02__compare-lead">
          자율신경계는 교감신경과 부교감신경이 서로 균형을 맞춘 상태로
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          존재하며 균형이 무너지면 여러 질환을 유발할 수 있습니다.
        </p>

        <div className="an-sec02__cards">
          {NERVOUS_COMPARE_CARDS.map((card) => (
            <article
              key={card.id}
              className={`an-nervous-card an-nervous-card--${card.id}`}
            >
              <h4 className="an-nervous-card__header">{card.title}</h4>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.gaugeSrc}
                alt={card.gaugeAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="an-nervous-card__gauge"
              />

              <p className="an-nervous-card__state">{card.stateLabel}</p>
              <DownArrowSvg />
              <p className="an-nervous-card__effect">{card.effectLabel}</p>

              <div className="an-nervous-card__symptoms">
                <p>
                  {card.symptomLines[0]}
                  <br className="an-pc-br" />
                  <span className="lg:hidden"> </span>
                  {card.symptomLines[1]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
