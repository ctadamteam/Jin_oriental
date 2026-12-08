import React from 'react';
import { HEART_COMPARE_CARDS, SYMPTOM_POINT_ITEMS } from './autonomicData';

export function AutonomicSymptomsSection() {
  return (
    <section className="an-sec07" aria-labelledby="an-sec07-heading">
      <h2 id="an-sec07-heading" className="an-sec-title">
        자율신경실조증의 <strong>증상</strong>
      </h2>

      {/* 1) POINT 01~07 증상 카드 (PC: 4개 + 3개 중앙 정렬 / 모바일: 2열 + 마지막 중앙 정렬) */}
      <div className="an-sec07__points">
        {SYMPTOM_POINT_ITEMS.map((item) => (
          <article key={item.point} className="an-point-card">
            <div className="an-point-card__icon-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.iconSrc}
                alt={item.iconAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="an-point-card__icon"
                style={{
                  width: `calc(${item.iconWidth} * var(--an-u))`,
                  height: `calc(${item.iconHeight} * var(--an-u))`,
                }}
              />
            </div>

            <p className="an-point-card__num">{item.point}</p>

            <h3
              className={`an-point-card__title${
                item.singleLineTitle ? ' an-point-card__title--single' : ''
              }`}
            >
              {item.titleLines.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
              {item.subNote && (
                <span className="an-point-card__sub">{item.subNote}</span>
              )}
            </h3>
          </article>
        ))}
      </div>

      {/* 2) 심장열·심기허 원형 교차 인포그래픽 (Figma 836:239 — SVG clipPath 3색 + HTML 텍스트) */}
      <div
        className="an-venn"
        role="group"
        aria-label="심장열과 심기허의 균형 인포그래픽"
      >
        <div className="an-venn__stage">
          <svg
            className="an-venn__svg"
            viewBox="0 0 1000 600"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="an-venn-left-clip">
                <circle cx="300" cy="300" r="300" />
              </clipPath>
            </defs>
            {/* 왼쪽 원 (836:240 #BBCFE7) */}
            <circle cx="300" cy="300" r="300" fill="#BBCFE7" />
            {/* 오른쪽 원 (836:241 #083560) */}
            <circle cx="700" cy="300" r="300" fill="#083560" />
            {/* 마스크 교차 영역 (836:242 #5D88B2) */}
            <circle
              cx="700"
              cy="300"
              r="300"
              fill="#5D88B2"
              clipPath="url(#an-venn-left-clip)"
            />
          </svg>

          {/* 왼쪽 원 내부 텍스트 (836:245) */}
          <div className="an-venn__col an-venn__col--left">
            <p className="an-venn__name">심장열</p>
            <p className="an-venn__hanja">(心火)</p>
            <hr className="an-venn__rule" aria-hidden="true" />
            <p className="an-venn__desc">
              흥분ㆍ긴장하는
              <br />
              교감신경
            </p>
            <p className="an-venn__tag">(감정조절)</p>
          </div>

          {/* 중앙 교차 영역 텍스트 (836:257) */}
          <p className="an-venn__center">
            적절한
            <br />
            균형
          </p>

          {/* 오른쪽 원 내부 텍스트 (836:251) */}
          <div className="an-venn__col an-venn__col--right">
            <p className="an-venn__name">심기허</p>
            <p className="an-venn__hanja">(心氣虛)</p>
            <hr className="an-venn__rule" aria-hidden="true" />
            <p className="an-venn__desc">
              이완ㆍ휴식하는
              <br />
              부교감신경
            </p>
            <p className="an-venn__tag">(장기조절)</p>
          </div>
        </div>
      </div>

      {/* 3) 하단 심장열·심기허 비교 카드 (Figma 836:216, 836:228) */}
      <div className="an-sec07__compare">
        {HEART_COMPARE_CARDS.map((card) => (
          <article
            key={card.id}
            className={`an-heart-card an-heart-card--${card.id}`}
          >
            <h3 className="an-heart-card__header">{card.headerTitle}</h3>
            <ul className="an-heart-card__list">
              {card.items.map((item) => (
                <li key={item.title} className="an-heart-card__item">
                  <h4 className="an-heart-card__item-title">{item.title}</h4>
                  {item.descLines && item.descLines.length > 0 && (
                    <p className="an-heart-card__item-desc">
                      {item.descLines.map((line, i) => (
                        <React.Fragment key={i}>
                          {i > 0 && (
                            <>
                              <br className="an-pc-br" />
                              <span className="lg:hidden"> </span>
                            </>
                          )}
                          {line}
                        </React.Fragment>
                      ))}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
