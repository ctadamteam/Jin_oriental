import React from 'react';
import { TREATMENT_ITEMS } from './autonomicData';

export function AutonomicTreatmentSection() {
  return (
    <section className="an-sec09" aria-labelledby="an-sec09-heading">
      <h2 id="an-sec09-heading" className="an-sec-title">
        무너진 균형을 되찾기 위한
        <br />
        <strong>한방 관리</strong>
      </h2>

      <p className="an-body-text an-sec09__lead">
        한의학에서는 몸의 상태가 한쪽으로 치우치지 않고
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        심장의 열과 기운이 적절한 균형을 이루는 것을 중요하게 봅니다.
      </p>

      {/* Y좌표 순 7종 한방 관리 (숨김 809:831 습담탕 제외) */}
      <div className="an-sec09__list">
        {TREATMENT_ITEMS.map((item) => (
          <article key={item.id} className="an-treatment-row">
            <div className="an-treatment-row__img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imgSrc}
                alt={item.imgAlt}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="an-treatment-row__img"
              />
            </div>

            <div
              className="an-treatment-row__copy"
              style={{
                paddingTop: `calc(${item.titleTopOffset} * var(--an-u))`,
              }}
            >
              <h3 className="an-treatment-row__name">{item.name}</h3>
              <p
                className="an-treatment-row__desc"
                style={{
                  marginTop: `calc(${item.descTopOffset - item.titleTopOffset - 60} * var(--an-u))`,
                }}
              >
                {item.lines.map((line, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && (
                      <>
                        <br className="an-pc-br" />
                        <span className="lg:hidden"> </span>
                      </>
                    )}
                    {line.letterSpacing !== undefined ? (
                      <span
                        className="an-treatment-row__line"
                        style={{
                          letterSpacing: `calc(${line.letterSpacing} * var(--an-u))`,
                        }}
                      >
                        {line.text}
                      </span>
                    ) : (
                      line.text
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
