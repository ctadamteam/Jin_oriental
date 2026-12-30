import React from 'react';
import {
  DG_ASSET_BASE,
  REFLUX_RX_CARDS,
  REFLUX_SYMPTOMS_LEFT,
  REFLUX_SYMPTOMS_RIGHT,
} from './digestiveData';

const CHECK_ICON = `${DG_ASSET_BASE}/icon-check-circle.png`;

export function Type01RefluxSection() {
  return (
    <section
      className="dg-type-sec dg-type-sec--first"
      aria-labelledby="dg-sec05-title"
    >
      <p className="dg-type-sec__label">TYPE 01</p>
      <h2 id="dg-sec05-title" className="dg-type-sec__title">
        역류성 식도염/역류성 후두염
      </h2>

      <div className="dg-type-card">
        {/* 1. 역류성 식도염/역류성 후두염 이란? */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">역류성 식도염/역류성 후두염 이란?</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            식도를 따라 위장으로 내려가야 할 음식물이 위-식도 괄약근도 헐거워지고,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            위산과 더불어 위장에서 정체되어 있다가 식도로 역류하면서 식도를 헐게 만드는 증상입니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            일부는 기도로 들어가면서 후두를 자극하여 기침, 가래를 유발하고 목 주변이 답답하고
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            무언가 걸려있는 듯한 증상을 유발하는데 이를 한의학에서는 매핵기(梅核氣)라고 합니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            오늘날의 신경성 인두염에 해당합니다.
          </p>

          {/* 정상 vs 역류성 식도염 해부 비교 도해 */}
          <div className="dg-reflux-compare">
            {/* 좌측: 정상 (862:121) */}
            <div
              className="dg-reflux-diagram"
              role="group"
              aria-label="정상적인 식도 및 위 구조 비교"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={`${DG_ASSET_BASE}/sec05-stomach-normal.png`}
                alt="정상적인 식도와 위 단면"
                className="dg-reflux-diagram__stomach dg-reflux-diagram__stomach--normal"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={`${DG_ASSET_BASE}/sec05-endo-normal.png`}
                alt="정상 식도 내시경 단면 확대"
                className="dg-reflux-diagram__endo dg-reflux-diagram__endo--normal"
                draggable={false}
              />

              <svg
                className="dg-reflux-diagram__svg"
                viewBox="0 0 530 505"
                aria-hidden="true"
              >
                <line x1="129" y1="105" x2="264" y2="105" stroke="#161616" strokeWidth="2" />
                <circle cx="264" cy="105" r="4.5" fill="#161616" />

                <line x1="175" y1="177" x2="310" y2="177" stroke="#161616" strokeWidth="2" />
                <circle cx="310" cy="177" r="4.5" fill="#161616" />

                <line x1="111" y1="287" x2="246" y2="287" stroke="#161616" strokeWidth="2" />
                <circle cx="246" cy="287" r="4.5" fill="#161616" />
              </svg>

              <p
                className="dg-reflux-diagram__label dg-reflux-diagram__label--right"
                style={{
                  left: 'calc(0 * var(--dg-du))',
                  top: 'calc(86 * var(--dg-du))',
                  width: 'calc(119 * var(--dg-du))',
                }}
              >
                식도
              </p>
              <p
                className="dg-reflux-diagram__label dg-reflux-diagram__label--right"
                style={{
                  left: 'calc(0 * var(--dg-du))',
                  top: 'calc(158 * var(--dg-du))',
                  width: 'calc(163 * var(--dg-du))',
                }}
              >
                부식도괄약근
                <br />
                (LES)
              </p>
              <p
                className="dg-reflux-diagram__label dg-reflux-diagram__label--right"
                style={{
                  left: 'calc(0 * var(--dg-du))',
                  top: 'calc(268 * var(--dg-du))',
                  width: 'calc(99 * var(--dg-du))',
                }}
              >
                위
              </p>

              <div className="dg-reflux-diagram__badge dg-reflux-diagram__badge--normal">
                정상
              </div>
            </div>

            {/* 우측: 역류성 식도염 (862:122) */}
            <div
              className="dg-reflux-diagram"
              role="group"
              aria-label="역류성 식도염 위산 역류 단면 비교"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={`${DG_ASSET_BASE}/sec05-stomach-reflux.png`}
                alt="역류성 식도염 위산 역류 단면"
                className="dg-reflux-diagram__stomach dg-reflux-diagram__stomach--reflux"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={`${DG_ASSET_BASE}/sec05-endo-reflux.png`}
                alt="역류성 식도염 염증 식도 내시경 단면 확대"
                className="dg-reflux-diagram__endo dg-reflux-diagram__endo--reflux"
                draggable={false}
              />

              <svg
                className="dg-reflux-diagram__svg"
                viewBox="0 0 530 505"
                aria-hidden="true"
              >
                <line x1="128" y1="177" x2="263" y2="177" stroke="#161616" strokeWidth="2" />
                <circle cx="263" cy="177" r="4.5" fill="#161616" />

                <line x1="468" y1="86" x2="324" y2="227" stroke="#161616" strokeWidth="2" />
                <circle cx="324" cy="227" r="4.5" fill="#161616" />
              </svg>

              <p
                className="dg-reflux-diagram__label dg-reflux-diagram__label--right"
                style={{
                  left: 'calc(0 * var(--dg-du))',
                  top: 'calc(158 * var(--dg-du))',
                  width: 'calc(116 * var(--dg-du))',
                }}
              >
                하부식도
                <br />
                괄약근
                <br />
                기능 저하
              </p>
              <p
                className="dg-reflux-diagram__label dg-reflux-diagram__label--right"
                style={{
                  left: 'calc(410 * var(--dg-du))',
                  top: 'calc(30 * var(--dg-du))',
                  width: 'calc(116 * var(--dg-du))',
                }}
              >
                위산 역류
              </p>

              <div className="dg-reflux-diagram__badge dg-reflux-diagram__badge--reflux">
                역류성 식도염
              </div>
            </div>
          </div>
        </div>

        {/* 2. 역류성 식도염의 증상 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">역류성 식도염의 증상</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            역류성 식도염 환자의 상당수가 운동성, 기능성 소화불량증을 갖고 있습니다.
          </p>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              역류성 식도염 증상{' '}
              <span className="dg-outline-box__title-accent">Check!</span>
            </h4>

            <ul className="dg-checklist dg-checklist--2col">
              {REFLUX_SYMPTOMS_LEFT.map((leftText, idx) => (
                <React.Fragment key={leftText}>
                  <li className="dg-checklist__item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      decoding="async"
                      src={CHECK_ICON}
                      alt=""
                      aria-hidden="true"
                      className="dg-checklist__icon"
                      draggable={false}
                    />
                    <span>{leftText}</span>
                  </li>
                  <li className="dg-checklist__item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      decoding="async"
                      src={CHECK_ICON}
                      alt=""
                      aria-hidden="true"
                      className="dg-checklist__icon"
                      draggable={false}
                    />
                    <span>{REFLUX_SYMPTOMS_RIGHT[idx]}</span>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. 역류성 식도염에 좋은 한약처방 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">역류성 식도염에 좋은 한약처방</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            즉, 근본적으로 소화운동이 잘 되어야 역류성 식도염이 좋아집니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            식도 점막의 염증이 심하거나, 염증 범위가 넓거나
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            장시간 염증으로 조직이 변성이 되면 치료기간이 길어집니다.
          </p>

          <div className="dg-rx-grid">
            {REFLUX_RX_CARDS.map((card) => (
              <figure key={card.name} className="dg-rx-card">
                <div className="dg-rx-card__frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    src={card.image}
                    alt={card.alt}
                    className="dg-rx-card__img"
                    draggable={false}
                  />
                </div>
                <figcaption className="dg-rx-card__name">{card.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
