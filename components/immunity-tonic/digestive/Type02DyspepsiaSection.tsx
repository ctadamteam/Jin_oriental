import React from 'react';
import { GASTRIC_ENDO_STAGES, NSAID_ITEMS } from './digestiveData';

export function Type02DyspepsiaSection() {
  return (
    <section
      className="dg-type-sec dg-type-sec--next"
      aria-labelledby="dg-sec06-title"
    >
      <p className="dg-type-sec__label">TYPE 02</p>
      <h2 id="dg-sec06-title" className="dg-type-sec__title">
        기능성 소화불량증
      </h2>
      <p className="dg-type-sec__subtitle">
        소화불량/위염/위궤양/위축성 위염/장상피화생
      </p>

      <div className="dg-type-card dg-type-card--with-sub">
        {/* 1. 기능성 소화불량증이란? */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">기능성 소화불량증이란?</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            특별한 원인 질병 없이 속쓰림, 더부룩함, 구토, 울렁거림 등 여러 가지
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            위장관 증상이 3개월 이상 지속되는 만성질환입니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            상부 위장관 증상으로 복통, 구역감, 구토, 속쓰림, 더부룩함, 소화불량 등이 있고,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            하부 위장관 증상으로 설사, 변비, 가스팽만, 복통, 부글거림 등이 나타납니다.
          </p>

          <p className="dg-body dg-body--center dg-block__lead">
            보통 위 내시경이나 대장 내시경으로 검사를 했을 때
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            아무런 이상이 없는 경우, 또는 약간의 위염 정도 있는데, 심하지 않는 경우에
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            신경성 또는 기능성 위장장애라고 진단을 받습니다.
          </p>
        </div>

        {/* 2. 위축성 위염과 장상피화생 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">위축성 위염과 장상피화생</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            위장 점막에 염증이 반복되다 보면 위점막 세포의 재생에 문제가
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            생기면서 점막도 얇아지고 주름도 소실되는 만성 위축성 위염으로 이어지게 됩니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            위축성 위염의 일부는 위의 점막 세포가
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            장 세포와 유사하게 변화하는데 이를 장상피화생이라고 합니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            장상피화생은 위암의 원인이 되기도 합니다.
          </p>

          <p className="dg-body dg-body--center dg-block__lead">
            대개는 위축성 위염이나 장상피화생으로 내원하시는 분들은 위장병이 있은 지
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            10년이 넘는 경우가 많습니다.
          </p>

          <div className="dg-endo3-grid">
            {GASTRIC_ENDO_STAGES.map((stage) => (
              <figure key={stage.label} className="dg-endo3-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  loading="lazy"
                  decoding="async"
                  src={stage.image}
                  alt={stage.alt}
                  className="dg-endo3-item__img"
                  draggable={false}
                />
                <figcaption className="dg-endo3-item__badge">
                  {stage.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* 3. 위장질환의 악화 원인 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">위장질환의 악화 원인</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            잦은 음주와 맵고 짜고 자극적인 음식도 원인이지만 관절염이나
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            통증 치료를 위한 목적으로 복용한 소염진통제(NSAID), 항생제, 아스피린, 스테로이드의
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            장기 복용도 역류성 식도염, 만성위염의 중요한 원인 중 하나입니다.
          </p>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              진통소염제는 위를{' '}
              <span className="dg-outline-box__title-accent">자극</span>할 수 있습니다
            </h4>

            <div className="dg-nsaid-grid">
              {NSAID_ITEMS.map((item) => (
                <div key={item.name} className="dg-nsaid-item">
                  <div className="dg-nsaid-item__circle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={item.alt}
                      className={`dg-nsaid-item__img${
                        item.isCapsule ? ' dg-nsaid-item__img--capsule' : ''
                      }`}
                      draggable={false}
                    />
                  </div>
                  <p className="dg-nsaid-item__name">{item.name}</p>
                </div>
              ))}
            </div>

            <p className="dg-nsaid-caption">
              위염·위궤양·출혈 위험을 높일 수 있습니다.
            </p>
          </div>

          <div className="dg-callout">
            <span className="dg-callout__badge">Check Point</span>
            <p className="dg-callout__text">
              타이레놀의 주성분인 아세트아미노펜은 NSAID계열의 진통소염제와는
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              달라서 위궤양의 위험은 NSAID보다는 낮은 편입니다. 하지만
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              아세트아미노펜(타이레놀)도 무조건 많이 먹어도 되는 것은 아닙니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
