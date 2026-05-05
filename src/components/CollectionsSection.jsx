import SectionHeading from './SectionHeading';
import AppLink from './AppLink';

function CollectionsSection({ data }) {
  return (
    <section className="section-block" id="collections">
      <div className="inner">
        <SectionHeading
          eyebrow="Подборки"
          title="Направления для быстрого старта."
        />

        <div className="cards-grid cards-grid--2">
          {data.map((item) => (
            <article key={item.title} className="collection-card">
              <AppLink to={item.url} className="collection-card__image-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                />
                <div className="collection-card__overlay">
                  <small>ПОДБОРКА</small>
                  <span>{item.category}</span>
                </div>
              </AppLink>
              <h3 className="collection-card__title">{item.title}</h3>
            </article>
          ))}
        </div>

        <p className="section-cta">
          <span>Все направления в одном каталоге</span>
          <AppLink to="/events">Открыть события</AppLink>
        </p>
      </div>
    </section>
  );
}

export default CollectionsSection;
