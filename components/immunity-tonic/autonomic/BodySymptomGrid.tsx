import React from 'react';
import { BODY_SIGNAL_ITEMS } from './autonomicData';

export function BodySymptomGrid() {
  return (
    <section className="an-sec03" aria-labelledby="an-sec03-heading">
      <h2 id="an-sec03-heading" className="an-sec-title">
        몸 곳곳에서 나타나는 <strong>이상신호</strong>
      </h2>

      <p className="an-body-text an-sec03__sub">
        증상은 사람마다 다르게 나타날 수 있습니다.
      </p>

      <div className="an-sec03__grid">
        {BODY_SIGNAL_ITEMS.map((item) => (
          <article key={item.id} className="an-signal-card">
            <div className="an-signal-card__copy">
              <h3 className="an-signal-card__title">{item.title}</h3>
              <p className="an-signal-card__desc">
                {item.lines[0]}
                <br className="an-pc-br" />
                <wbr />
                {item.lines[1]}
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.iconSrc}
              alt={item.iconAlt}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="an-signal-card__icon"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
