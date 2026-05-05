import { ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import AppLink from './AppLink';

function MarketSection({ data }) {
  return (
    <section className="section-block" id="market">
      <div className="inner">
        <SectionHeading
          eyebrow="Ресурсы"
          title="Инструменты для выбора и подачи заявки."
        />

        <div className="cards-grid cards-grid--4">
          {data.map((product) => (
            <article key={product.title} className="market-card">
              <AppLink to={product.url} className="market-card__image-wrap">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                />
              </AppLink>
              <div className="market-card__content">
                <small>{product.type}</small>
                <h3>
                  <AppLink to={product.url}>{product.title}</AppLink>
                </h3>
              </div>
              <div className="market-card__row">
                <div>
                  <small>От</small>
                  <strong>{product.by}</strong>
                </div>
                <strong>{product.price}</strong>
              </div>
              <AppLink to={product.url} className="market-card__footer">
                <span>Открыть</span>
                <ArrowRight size={22} />
              </AppLink>
            </article>
          ))}
        </div>

        <p className="section-cta">
          <span>Собери маршрут без лишних вкладок</span>
          <AppLink to="/knowledge">База знаний</AppLink>
        </p>
      </div>
    </section>
  );
}

export default MarketSection;
