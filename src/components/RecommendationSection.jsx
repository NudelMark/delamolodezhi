import SiteCard from './SiteCard';
import OrganizationCard from './OrganizationCard';

function RecommendationSection({ news, knowledge, events, organizations }) {
  return (
    <section className="section-block recommendation-section">
      <div className="inner">
        <h2 className="recommendation-section__title">Вам может понравиться</h2>

        <div className="cards-grid cards-grid--4">
          {news &&
            news.map((item) => (
              <article key={item.slug} className="blog-card blog-card--awwwards">
                <div className="blog-card__header">
                  <div className="blog-card__date-category">
                    {item.date && <p className="blog-card__date">{item.date}</p>}
                    {item.category && (
                      <span className="blog-card__category">{item.category}</span>
                    )}
                  </div>
                  <h3 className="blog-card__title">
                    <a href={item.url}>{item.title}</a>
                  </h3>
                </div>

                <div className="blog-card__body">
                  <a href={item.url} className="blog-card__image-link">
                    <figure className="blog-card__figure">
                      <img
                        className="blog-card__image"
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  </a>

                  {item.author && (
                    <div className="blog-card__author-info">
                      <small className="blog-card__by">by</small>
                      <div className="blog-card__authors">
                        <ul className="blog-card__authors-list">
                          <li className="blog-card__author-item">
                            <figure className="blog-card__author-figure">
                              <a
                                href={item.author.url || '#'}
                                className="blog-card__author-link"
                                aria-label={item.author.name}
                              >
                                <img
                                  className="blog-card__author-avatar"
                                  src={item.author.avatar}
                                  width="36"
                                  height="36"
                                  alt=""
                                  loading="lazy"
                                  decoding="async"
                                />
                                <figcaption className="blog-card__author-caption">
                                  <strong className="blog-card__author-name">
                                    {item.author.name}
                                  </strong>
                                  {item.author.badge && (
                                    <sup className="blog-card__author-badge">
                                      {item.author.badge}
                                    </sup>
                                  )}
                                </figcaption>
                              </a>
                            </figure>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="blog-card__excerpt">{item.excerpt}</div>

                  <div className="blog-card__footer">
                    <div className="blog-card__read-more">
                      <a href={item.url} className="blog-card__read-link">
                        <svg
                          className="blog-card__arrow"
                          viewBox="0 0 20 20"
                          width="16"
                        >
                          <path
                            d="M10 5l5 5-5 5M15 10H5"
                            stroke="currentColor"
                            strokeWidth="2"
                            fill="none"
                          />
                        </svg>
                        <strong className="blog-card__read-text">
                          Читать
                        </strong>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}

          {knowledge &&
            knowledge.map((item) => (
              <article key={item.slug} className="market-card">
                <a href={item.url} className="market-card__image-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="market-card__content">
                  <small>{item.instructor}</small>
                  <h3>
                    <a href={item.url}>{item.title}</a>
                  </h3>
                </div>
                <div className="market-card__row">
                  <div>
                    <small>Время</small>
                    <strong>{item.scoreLabel}</strong>
                  </div>
                </div>
              </article>
            ))}

          {events &&
            events.map((item) => (
              <SiteCard key={item.slug} item={item} type="winner" />
            ))}

          {organizations &&
            organizations.map((org) => (
              <OrganizationCard key={org.name} organization={org} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default RecommendationSection;
