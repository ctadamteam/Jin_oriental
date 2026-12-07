import React from 'react';
import { AN_REUSED_ASSETS } from './autonomicData';

export function HrvTestSection() {
  return (
    <section className="an-sec06" aria-labelledby="an-sec06-heading">
      <h2 id="an-sec06-heading" className="an-sec-title">
        내 몸의 자율신경 균형,
        <br />
        <strong>검사로 확인합니다</strong>
      </h2>

      <div className="an-sec06__body">
        {/* 좌측 검사 이미지(835:152) + 결과지(835:160) 원본 중첩 구도 */}
        <div className="an-sec06__visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AN_REUSED_ASSETS.hrvTest}
            alt="자율신경계검사(HRV) 측정 장비"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="an-sec06__photo"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={AN_REUSED_ASSETS.hrvReport}
            alt="자율신경균형검사 결과지 예시"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="an-sec06__report"
          />
        </div>

        {/* 우측 검사 설명 및 소요 시간 */}
        <div className="an-sec06__copy">
          <h3 className="an-sec06__name">
            자율신경계검사(HRV) &amp;
            <br />
            혈관노화도 검사
          </h3>

          <p className="an-sec06__desc">
            자율신경계의 활성도와 균형 상태를
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            분석·평가하고, 현재 자율신경이 어느 정도 안정적으로
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            기능하고 있는지 확인할 수 있는 검사입니다.
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            또한 신체 나이와 비교한 혈관 노화도까지 함께 확인해
            <br className="an-pc-br" />
            <span className="lg:hidden"> </span>
            전반적인 몸의 균형 상태를 살펴볼 수 있습니다.
          </p>

          <div className="an-sec06__duration">
            <span className="an-sec06__clock-circle" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={AN_REUSED_ASSETS.clockIcon}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="an-sec06__clock-icon"
              />
            </span>
            <span className="an-sec06__duration-label">소요 시간</span>
            <span className="an-sec06__duration-value">5분 정도</span>
          </div>
        </div>
      </div>
    </section>
  );
}
