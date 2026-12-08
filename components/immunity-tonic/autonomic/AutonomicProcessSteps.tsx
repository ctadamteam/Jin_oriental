import React from 'react';
import { PROCESS_STEP_ITEMS } from './autonomicData';

export function AutonomicProcessSteps() {
  return (
    <section className="an-sec05" aria-labelledby="an-sec05-heading">
      <h2 id="an-sec05-heading" className="an-sec-title">
        지속되는 긴장,
        <br />
        <strong>무너지는 자율신경의 균형</strong>
      </h2>

      <p className="an-sec05__badge">
        <span>과긴장이&nbsp;</span>
        <span className="an-sec05__badge-accent">자율신경계를 망가뜨리는 기전</span>
      </p>

      <div className="an-sec05__steps">
        {PROCESS_STEP_ITEMS.map((item) => {
          const labelClass = [
            'an-step-card__label',
            item.tightLetterSpacing ? 'an-step-card__label--tight' : '',
            item.threeLines ? 'an-step-card__label--3lines' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <article key={item.step} className="an-step-card">
              <div className="an-step-card__icon-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.iconSrc}
                  alt={item.iconAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="an-step-card__icon"
                  style={{
                    width: `calc(${item.iconWidth} * var(--an-u))`,
                    height: `calc(${item.iconHeight} * var(--an-u))`,
                  }}
                />
              </div>
              <div className="an-step-card__copy">
                <p className="an-step-card__num">{item.step}</p>
                <p className={labelClass}>
                  {item.lines.map((line, i) => (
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
              </div>
            </article>
          );
        })}
      </div>

      <div className="an-sec05__notes">
        <p className="an-body-text">
          365일 24시간 내내 긴장 상태에 놓여 있다 보면 우리 뇌는 이것을
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          생존을 위협하는 위기 상태로 인식하고 교감신경계를 활성화시켜
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          전투모드에 놓여 있게 만드는데 너무 오래 되면, 이 긴장 상태가 고착화 됩니다.
        </p>

        <p className="an-body-text">
          즉 전투가 끝나면 부교감 신경계가 다시 활성화 되어 몸을 안정, 회복, 충전해야 하는데
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          계속 긴장하고 걱정하느라 부교감신경계가 작동할 틈이 없이 있다가
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          너무 당겨진 고무줄이 탁 끊어지듯이 자율신경계 균형이 어느 순간 붕괴되는 것입니다.
        </p>

        <p className="an-body-text">
          일종의 번아웃 상태가 되는 것과 유사합니다.
          <br className="an-pc-br" />
          <span className="lg:hidden"> </span>
          불안장애, 수면장애, 공황장애로 발전하기도 합니다.
        </p>
      </div>
    </section>
  );
}
