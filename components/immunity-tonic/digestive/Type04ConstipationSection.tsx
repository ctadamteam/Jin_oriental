import React from 'react';
import {
  CONSTIPATION_CAUSES,
  CONSTIPATION_RX_CARDS,
  CONSTIPATION_STAGES,
  CONSTIPATION_SYMPTOMS_LEFT,
  CONSTIPATION_SYMPTOMS_RIGHT,
  DG_ASSET_BASE,
  LAXATIVE_COLUMNS,
  LAXATIVE_SIDE_EFFECTS,
  LAXATIVE_TABLE_ROWS,
} from './digestiveData';

const CHECK_ICON = `${DG_ASSET_BASE}/icon-check-circle.png`;

export function Type04ConstipationSection() {
  return (
    <section
      className="dg-type-sec dg-type-sec--next"
      aria-labelledby="dg-sec08-title"
    >
      <p className="dg-type-sec__label">TYPE 04</p>
      <h2 id="dg-sec08-title" className="dg-type-sec__title">
        변비
      </h2>

      <div className="dg-type-card">
        {/* 1. 변비란? */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비란?</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            변비는 배변이 어려운 상태로 보통 일주일에 세 번 이하로
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            배변을 하거나 대변이 너무 단단하여 배출하기 힘든 경우를 포함합니다.
          </p>

          <p className="dg-body dg-body--center dg-block__lead">
            대체로 가스가 자주 차고 방귀 냄새가 독해지고,
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            심하면 거의 하루 종일 하복부에 묵직한 이물감이나 잔변감이 지속되거나
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            힘주는 과정에서 항문 주변 혈관이나 점막 조직이
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            돌출되고, 항문 근처 상피조직이 찢어져 출혈이 생기기도 합니다.
          </p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src={`${DG_ASSET_BASE}/sec08-constipation-hero.png`}
            alt="복통과 변비 불편을 호소하는 장 건강 일러스트"
            className="dg-hero-illust dg-hero-illust--constipation"
            draggable={false}
          />
        </div>

        {/* 2. 변비의 증상 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비의 증상</h3>

          <div className="dg-outline-box dg-outline-box--compact">
            <ul className="dg-checklist dg-checklist--2col">
              {CONSTIPATION_SYMPTOMS_LEFT.map((leftText, idx) => (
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
                    <span>{CONSTIPATION_SYMPTOMS_RIGHT[idx]}</span>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. 변비의 발생 원인과 진행과정 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비의 발생 원인과 진행과정</h3>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              변비의{' '}
              <span className="dg-outline-box__title-accent">발생 원인</span>
            </h4>

            <ul className="dg-checklist dg-checklist--inline">
              {CONSTIPATION_CAUSES.map((cause) => (
                <li key={cause} className="dg-checklist__item">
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
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dg-outline-box">
            <h4 className="dg-outline-box__title">
              변비의{' '}
              <span className="dg-outline-box__title-accent">진행 과정</span>
            </h4>

            {/* 상단 5단계 화살표 바 (890:498) */}
            <div className="dg-stage-bar" aria-label="변비 진행 5단계">
              {CONSTIPATION_STAGES.map((stage, idx) => (
                <React.Fragment key={stage}>
                  <span className="dg-stage-bar__step">{stage}</span>
                  {idx < CONSTIPATION_STAGES.length - 1 && (
                    <svg
                      className="dg-stage-bar__arrow"
                      viewBox="0 0 26 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="8" x2="23" y2="8" stroke="#083560" strokeWidth="2" />
                      <path
                        d="M17 2L24 8L17 14"
                        stroke="#083560"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* 중앙 반투명 대장 도해 + SVG 지시선 5개 + HTML 라벨 (890:497) */}
            <div
              className="dg-colon-diagram"
              role="group"
              aria-label="대장 내 대변 상태 변화 도해"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                loading="lazy"
                decoding="async"
                src={`${DG_ASSET_BASE}/sec08-constipation-colon.png`}
                alt="반투명 장기와 대변이 보이는 소화기관"
                className="dg-colon-diagram__img"
                draggable={false}
              />

              <svg
                className="dg-colon-diagram__svg"
                viewBox="0 0 914 511"
                aria-hidden="true"
              >
                {/* 죽 상태 (Arrow 6) */}
                <line x1="131" y1="51" x2="312" y2="51" stroke="#000000" strokeWidth="2" />
                <circle cx="312" cy="51" r="4.5" fill="#000000" />

                {/* 액체상태 (Arrow 5) */}
                <line x1="129" y1="296" x2="310" y2="296" stroke="#000000" strokeWidth="2" />
                <circle cx="310" cy="296" r="4.5" fill="#000000" />

                {/* 단단한 변 (Arrow 4) */}
                <line x1="225" y1="418" x2="406" y2="418" stroke="#000000" strokeWidth="2" />
                <circle cx="406" cy="418" r="4.5" fill="#000000" />

                {/* 반유동상태 (Arrow 7) */}
                <line x1="756" y1="51" x2="575" y2="51" stroke="#000000" strokeWidth="2" />
                <circle cx="575" cy="51" r="4.5" fill="#000000" />

                {/* 고형화 (Arrow 8) */}
                <line x1="750" y1="340" x2="569" y2="340" stroke="#000000" strokeWidth="2" />
                <circle cx="569" cy="340" r="4.5" fill="#000000" />
              </svg>

              <p
                className="dg-colon-diagram__label dg-colon-diagram__label--right"
                style={{
                  left: 'calc(23 * var(--dg-cu))',
                  top: 'calc(26 * var(--dg-cu))',
                  width: 'calc(95 * var(--dg-cu))',
                }}
              >
                죽 상태
              </p>
              <p
                className="dg-colon-diagram__label dg-colon-diagram__label--right"
                style={{
                  left: 'calc(0 * var(--dg-cu))',
                  top: 'calc(271 * var(--dg-cu))',
                  width: 'calc(116 * var(--dg-cu))',
                }}
              >
                액체상태
              </p>
              <p
                className="dg-colon-diagram__label dg-colon-diagram__label--right"
                style={{
                  left: 'calc(90 * var(--dg-cu))',
                  top: 'calc(393 * var(--dg-cu))',
                  width: 'calc(123 * var(--dg-cu))',
                }}
              >
                단단한 변
              </p>
              <p
                className="dg-colon-diagram__label"
                style={{
                  left: 'calc(769 * var(--dg-cu))',
                  top: 'calc(26 * var(--dg-cu))',
                }}
              >
                반유동상태
              </p>
              <p
                className="dg-colon-diagram__label"
                style={{
                  left: 'calc(763 * var(--dg-cu))',
                  top: 'calc(315 * var(--dg-cu))',
                }}
              >
                고형화
              </p>
            </div>
          </div>

          <div className="dg-callout">
            <span className="dg-callout__badge">변비를 예방하려면</span>
            <p className="dg-callout__text">
              변의가 느껴질 때 참지 말고 되도록 바로 화장실을 가는 것이
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              좋습니다. 대변을 참을수록 장 내에서 대변이 건조해져서
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              딱딱해지고 배변 신호를 무시하는 만큼 변의를 잘 못느끼게 되어
              <br className="dg-pc-br" />
              <span className="dg-mob-space"> </span>
              변비가 악화됩니다.
            </p>
          </div>
        </div>

        {/* 4. 변비약의 종류와 특징 (시맨틱 HTML 비교표) */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비약의 종류와 특징</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            일반적으로 팽창성 변비약을 제일 먼저 고려하고
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            2차적으로 삼투성이나 염류성 변비약을 쓰고
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            가장 마지막 단계로 자극성 변비약을 복용하게 됩니다.
          </p>

          <p className="dg-table-hint" aria-hidden="true">
            ← 표를 좌우로 밀어 확인하세요 →
          </p>

          <div className="dg-table-scroll">
            <table className="dg-laxative-table">
              <colgroup>
                <col className="dg-col-label" />
                <col className="dg-col-data" />
                <col className="dg-col-data" />
                <col className="dg-col-data" />
                <col className="dg-col-data" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" aria-label="구분" />
                  {LAXATIVE_COLUMNS.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LAXATIVE_TABLE_ROWS.map((row) => (
                  <tr
                    key={row.label}
                    style={{
                      height: `calc(${row.heightFigma} * var(--dg-u))`,
                    }}
                  >
                    <th scope="row">{row.label}</th>
                    {row.cells.map((cell, cIdx) => (
                      <td
                        key={`${row.label}-${cIdx}`}
                        className={cell.tightTracking ? 'dg-td--tight' : undefined}
                      >
                        {cell.lines.map((line, lIdx) => (
                          <React.Fragment key={lIdx}>
                            {line}
                            {lIdx < cell.lines.length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 모바일 전용 (<= 639px): 가로 스크롤 없는 변비약 4종 세로 비교 카드 (PC/태블릿 숨김) */}
          <div
            className="dg-laxative-mobile"
            aria-label="변비약의 종류와 특징 비교"
          >
            {LAXATIVE_COLUMNS.map((colName, cIdx) => (
              <article key={colName} className="dg-laxative-card">
                <h4 className="dg-laxative-card__header">{colName}</h4>
                <dl className="dg-laxative-card__list">
                  {LAXATIVE_TABLE_ROWS.map((row) => {
                    const cell = row.cells[cIdx];
                    return (
                      <div key={row.label} className="dg-laxative-card__row">
                        <dt className="dg-laxative-card__term">{row.label}</dt>
                        <dd className="dg-laxative-card__desc">
                          <span>
                            {cell.lines.map((line, lIdx) => (
                              <React.Fragment key={lIdx}>
                                {line}
                                {lIdx < cell.lines.length - 1 &&
                                  (line.endsWith('!') ? <br /> : ' ')}
                              </React.Fragment>
                            ))}
                          </span>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            ))}
          </div>

          <p className="dg-body dg-body--center dg-table-note">
            자극성 변비약은 일반의약품이라서
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            약국에서 쉽게 구입이 가능하다보니 남용되는 경향이 있습니다.
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            오래 쓰다 보면 대장 기능을 저하시켜 장이 무력해지고
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            그 외 다양한 부작용이 우려되므로 쓰더라도 가장 마지막 단계로 단기간 쓰게 됩니다.
          </p>
        </div>

        {/* 5. 변비약의 주요 부작용 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비약의 주요 부작용</h3>

          <div className="dg-outline-box dg-outline-box--compact">
            <ul className="dg-side-effects">
              {LAXATIVE_SIDE_EFFECTS.map((item) => (
                <li key={item.name} className="dg-side-effects__row">
                  <div className="dg-side-effects__term">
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
                    <span>{item.name}</span>
                  </div>
                  <p className="dg-side-effects__desc">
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
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 6. 변비에 좋은 한약 처방 */}
        <div className="dg-block">
          <h3 className="dg-pill-heading">변비에 좋은 한약 처방</h3>

          <p className="dg-body dg-body--center dg-block__lead">
            자극성 변비약에 이미 길들여져 있다면 일반적인 한약 변비약에도
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            반응이 없는 경우도 많으므로 처음부터 강력하고 즉각적인 변비약을 쓰기보다
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            근본적으로 대장의 점액 분비를 늘리고 장의 운동을
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            활발하게 도와주는 한약 처방을 우선 고려해 보는 것을 추천드립니다.
          </p>

          <p className="dg-body dg-body--center dg-block__lead">
            처음에 한약 변비약을 쓰게 되면 자극성 변비약을 쓸 때에 비해
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            바로 즉각적으로 시원하게 나오지 않더라도
            <br className="dg-pc-br" />
            <span className="dg-mob-space"> </span>
            장기간 꾸준히 쓰면서 자극성 변비약의 복용 빈도와 양을 줄여 나가도록 합니다.
          </p>

          <div className="dg-rx-grid">
            {CONSTIPATION_RX_CARDS.map((card) => (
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
