import React from 'react';
import { VULNERABLE_TYPE_ITEMS } from './autonomicData';

export function VulnerableTypes() {
  return (
    <section className="an-sec04" aria-labelledby="an-sec04-heading">
      <h2 id="an-sec04-heading" className="an-sec-title">
        자율신경실조증에 취약한
        <br />
        <strong>5가지 유형</strong>
      </h2>

      <p className="an-body-text an-sec04__lead">
        자율신경계가 무너지기 쉬운 분들은 보통 내성적이고, 본인 보다 남을 배려하고
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        신경을 많이 쓰는 경향이 있으며 사소한 것도 일일이 다 챙겨야 하는 완벽주의 성향이 많습니다.
        <br className="an-pc-br" />
        <span className="lg:hidden"> </span>
        오랜 시간 뇌 신경 에너지를 많이 써서 뇌가 피로해진 것입니다.
      </p>

      <div className="an-sec04__list">
        {VULNERABLE_TYPE_ITEMS.map((item) => (
          <article
            key={item.id}
            className={`an-type-card an-type-card--${item.variant}`}
          >
            <h3 className="an-type-card__title">{item.title}</h3>
            {item.descLines && item.descLines.length > 0 && (
              <p className="an-type-card__desc">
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
          </article>
        ))}
      </div>
    </section>
  );
}
