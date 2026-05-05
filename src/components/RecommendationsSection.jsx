import AppLink from './AppLink';

function RecommendationsSection({ data }) {
  return (
    <section className="section-block" id="recomendations">
      <div className="inner">
        <div className="cards-grid cards-grid--2">
          {data.map((item) => (
            <article key={item.title} className="recommendation-card">
              <img
                src={item.background}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />
              <div className="recommendation-card__overlay">
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <AppLink to={item.url} className="button button--ghost">
                  {item.buttonText}
                </AppLink>
              </div>
              <div className="recommendation-card__footer">
                Есть вопрос? Открой{' '}
                <AppLink to="/knowledge">базу знаний</AppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecommendationsSection;
