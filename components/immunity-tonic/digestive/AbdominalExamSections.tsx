import React from 'react';
import {
  ABDOMINAL_EXAM_ITEMS,
  CLINICAL_MEANINGS,
  DG_ASSET_BASE,
} from './digestiveData';

export function AbdominalExamSections() {
  return (
    <>
      {/* SECTION 03 — 복부진찰법이 중요한 이유? (Figma 849:629) */}
      <section className="dg-sec03" aria-labelledby="dg-sec03-title">
        <h2 id="dg-sec03-title" className="dg-sec-title">
          복부진찰법이 <strong>중요한 이유?</strong>
        </h2>

        <div className="dg-sec03__top">
          <div className="dg-sec03__photo-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              src={`${DG_ASSET_BASE}/sec03-abdominal-exam.png`}
              alt="한의사의 복부 진찰 모습"
              className="dg-sec03__photo"
              draggable={false}
            />
          </div>

          <div className="dg-sec03__copy">
            <p className="dg-body">
              복부는 흉부와 달리 흉곽으로 덮여있지 않아
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              복부 안의 장기를 촉진하여 압통처의 반응, 종양유무, 장부의
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              건강 상태 등을 알아볼 수 있습니다.
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              정상적인 경우 일정한 세기로 눌렀을 때 배가 아프거나 단단
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              하거나 피부가 차갑지 않은데 반해서,{' '}
              <mark className="dg-highlight dg-highlight--bold">
                손으로 눌렀을 때
                <br className="dg-pc-br" />
                <span className="dg-mob-space"> </span>
                배가 많이 아프다던지, 단단하던지, 뭉쳤다던지, 차가운 느낌이
                <br className="dg-pc-br" />
                <span className="dg-mob-space"> </span>
                들면 거기 위치해 있는 장기가 편하지 않거나 활동성이
                <br className="dg-pc-br" />
                <span className="dg-mob-space"> </span>
                떨어져 있거나 해당 부위로 혈액·림프 흐름이 저하되어 있을
                <br className="dg-pc-br" />
                <span className="dg-mob-space"> </span>
                확률이 많습니다. (담적이 존재할 확률이 높습니다.)
              </mark>
            </p>

            <p className="dg-body dg-sec03__para2">
              즉, 배가 편하지 않은 사람이 장기의 피로도가
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              쌓여있고 장기주변의 혈류가 좋지 못해서 산소포화도는 낮고
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              염증 물질은 많아서 피가 끈끈해서 머리와 팔다리의
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              혈행도 나빠져서 얼굴과 손발이 잘 붓고 차고 저리다는 증세를
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              호소하게 됩니다.
            </p>
          </div>
        </div>

        <div className="dg-sec03__meaning">
          <h3 className="dg-sec03__meaning-title">복부의 임상적 의미</h3>
          <ol className="dg-sec03__list">
            {CLINICAL_MEANINGS.map((item) => (
              <li key={item.num} className="dg-sec03__item">
                <span className="dg-sec03__badge" aria-hidden="true">
                  {item.num}
                </span>
                <div className="dg-sec03__item-body">
                  <p className="dg-sec03__item-title">{item.title}</p>
                  {'descLines' in item && item.descLines && (
                    <p className="dg-sec03__item-desc">
                      {item.descLines.map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}
                          {idx < item.descLines.length - 1 && (
                            <>
                              <br className="dg-pc-br" />
                              <span className="dg-mob-space"> </span>
                            </>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 04 — 장기별 불편 증상에 따른 복부 진찰법 (Figma 862:2) */}
      <section className="dg-sec04" aria-labelledby="dg-sec04-title">
        <h2 id="dg-sec04-title" className="dg-sec-title">
          장기별 불편 증상에 따른<strong> 복부 진찰법</strong>
        </h2>

        <div className="dg-sec04__grid">
          {ABDOMINAL_EXAM_ITEMS.map((item) => {
            const descBlock = (
              <div className="dg-sec04__desc">
                <p className="dg-sec04__symptoms">
                  {item.symptomLines.map((line, idx) => (
                    <React.Fragment key={idx}>
                      <mark className="dg-highlight dg-sec04__symptom-line">
                        {line}
                      </mark>
                      {idx < item.symptomLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
                {item.subLabel && (
                  <p className="dg-sec04__sub">{item.subLabel}</p>
                )}
              </div>
            );

            const photoCard = (
              <figure className="dg-sec04__card">
                <div className="dg-sec04__img-box">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.image}
                    alt={item.alt}
                    className="dg-sec04__img"
                    draggable={false}
                  />
                  <span
                    className="dg-sec04__organ"
                    style={{
                      left: `${item.organLeftPct}%`,
                      top: `${item.organTopPct}%`,
                    }}
                  >
                    {item.organLabel}
                  </span>
                </div>
                <figcaption className="dg-sec04__area">
                  {item.areaLabel}
                </figcaption>
              </figure>
            );

            return (
              <article
                key={item.id}
                className={`dg-sec04__cell dg-sec04__cell--${item.side}`}
              >
                {item.side === 'left' ? (
                  <>
                    {descBlock}
                    {photoCard}
                  </>
                ) : (
                  <>
                    {photoCard}
                    {descBlock}
                  </>
                )}
              </article>
            );
          })}
        </div>

        <p className="dg-body dg-body--center dg-sec04__summary">
          소화기 질환에서는 복부 진찰이 특히 중요합니다.
          <br className="dg-pc-br" />
          <span className="dg-mob-space"> </span>
          복부 진찰을 통해 담적의 유무를 확인하는데 상당한 도움이 됩니다.
        </p>
      </section>
    </>
  );
}
