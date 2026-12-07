import React from 'react';
import { AN_REUSED_ASSETS } from './autonomicData';

export function WaterFireBalanceSection() {
  return (
    <section className="an-sec08" aria-labelledby="an-sec08-heading">
      <h2 id="an-sec08-heading" className="an-sec-title">
        몸의 균형을 잡는 핵심,
        <br />
        <strong className="an-sec08__title-accent">수승화강</strong>
      </h2>

      <p className="an-body-text an-sec08__lead">
        몸의 위아래 기운이 원활하게 순환하려면
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        위쪽의 뜨거운 기운은 내려가고,
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        아래쪽의 차가운 기운은 따뜻해지는 균형이 중요합니다.
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        이를 한의학에서는{' '}
        <span className="an-sec08__lead-accent">수승화강</span>
        이라고 합니다.
      </p>

      {/* 내부 흰색 비교 카드 (Figma 836:264~267) */}
      <div className="an-sec08__card">
        <div className="an-sec08__img-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AN_REUSED_ASSETS.susunghwagang}
            alt="상열하한과 수승화강의 신체 순환 균형 비교 그래픽"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="an-sec08__img"
          />
        </div>

        <div className="an-sec08__labels">
          <p className="an-sec08__label">상열하한</p>
          <p className="an-sec08__label">수승화강</p>
        </div>
      </div>

      <p className="an-body-text an-sec08__bottom-desc">
        뜨거운 기운은 내려가고, 차가운 기운은 올라가야 순환이 잘 되고,
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        병이 안 생기고 건강하게 지낼 수 있다는 뜻입니다.
      </p>
    </section>
  );
}
