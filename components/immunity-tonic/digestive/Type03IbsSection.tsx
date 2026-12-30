import React from 'react';
import {
  DG_ASSET_BASE,
  IBS_CAUSES_LEFT,
  IBS_CAUSES_RIGHT,
  IBS_RX_CARDS,
  IBS_SYMPTOMS,
  IBS_TYPES,
} from './digestiveData';

const CHECK_ICON = `${DG_ASSET_BASE}/icon-check-circle.png`;

export function Type03IbsSection() {
  return (
    <section
      className="dg-type-sec dg-type-sec--next"
      aria-labelledby="dg-sec07-title"
    >
      <p className="dg-type-sec__label">TYPE 03</p>
      <h2 id="dg-sec07-title" className="dg-type-sec__title">
        과민성대장증후군
      </h2>

      <div className="dg-type-card">
        {/* 1. 과민성 대장 증후군이란? */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">과민성 대장 증후군이란?</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            장관의 기질적 이상 없이 만성적인 복통 또는
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            복부 불편감, 배변 장애를 동반하는 기능성 장 질환을 말합니다.
          </p>

          <p className="dg-body dg-body--center dg-block__lead">
            만성설사 혹은 만성변비, 또는 변비와 설사가 번갈아 나타나는 등의
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            배변 장애 증상을 가져옵니다. 대부분 대장 내시경이나 엑스선검사로 확인되는
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            특정 질환은 없지만, 식사나 가벼운 스트레스 후 복통,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            복부 팽만감과 같은 불쾌한 소화기 증상이 반복되는 특징이 있습니다.
          </p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src={`${DG_ASSET_BASE}/sec07-ibs-hero.png`}
            alt="복통을 호소하는 여성과 장 통증 일러스트"
            className="dg-hero-illust dg-hero-illust--ibs"
            draggable={false}
          />
        </div>

        {/* 2. 과민성대장증후군의 원인 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">과민성대장증후군의 원인</h3>

          <div className="dg-outline-box dg-outline-box--compact">
            <ul className="dg-checklist dg-checklist--2col">
              {IBS_CAUSES_LEFT.map((leftText, idx) => (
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
                    <span>{IBS_CAUSES_RIGHT[idx]}</span>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>

          <p className="dg-body dg-body--center dg-block__lead">
            과민성 대장증후군 환자의 상당수가 소화 기능이 좋지 않은 경우가 많습니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            잦은 야식, 과식으로 인해서 제대로 소화되지 못한 음식이 장내에서 부패하면서 염증과
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            독소가 생기고 이 또한 장내 환경을 망가뜨리고 염증 반응을 일으키기 때문입니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            또한 잦은 음주와 기름지거나 맵고 짜고 자극적인 음식, 유제품, 밀가루 음식, 찬 물, 냉커피,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            냉음료 등도 과민성 대장증후군의 악화 요인이 됩니다.
          </p>
        </div>

        {/* 3. 과민성대장증후군의 증상 및 유형 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">과민성대장증후군의 증상 및 유형</h3>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              과민성 대장증후군의{' '}
              <span className="dg-outline-box__title-accent">증상</span>
            </h4>

            <ul className="dg-checklist">
              {IBS_SYMPTOMS.map((symptom) => (
                <li key={symptom} className="dg-checklist__item">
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
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              과민성 대장증후군{' '}
              <span className="dg-outline-box__title-accent">유형</span>
            </h4>

            <ul className="dg-ibs-types">
              {IBS_TYPES.map((typeItem) => (
                <li key={typeItem.name} className="dg-ibs-type">
                  <div className="dg-ibs-type__icon-wrap">
                    <span className="dg-ibs-type__circle" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      decoding="async"
                      src={typeItem.image}
                      alt={typeItem.alt}
                      className="dg-ibs-type__img"
                      draggable={false}
                    />
                  </div>
                  <div className="dg-ibs-type__copy">
                    <p className="dg-ibs-type__name">{typeItem.name}</p>
                    <p className="dg-ibs-type__desc">
                      {typeItem.descLines.map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}
                          {idx < typeItem.descLines.length - 1 && (
                            <>
                              <br className="dg-pc-br" />
                              <span className="dg-mob-space"> </span>
                            </>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4. 과민성 대장증후군에 좋은 한약처방 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">과민성 대장증후군에 좋은 한약처방</h3>

          <div className="dg-rx-grid">
            {IBS_RX_CARDS.map((card) => (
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
