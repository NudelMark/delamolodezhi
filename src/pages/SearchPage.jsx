import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import AppLink from '../components/AppLink';
import SectionHeading from '../components/SectionHeading';

function SearchPage({ events, knowledge, news }) {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState({
    events: [],
    knowledge: [],
    news: [],
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const query = searchParams.get('q');
    setSearchQuery(query || '');

    if (query) {
      const lowerQuery = query.toLowerCase();

      const filteredEvents = events.filter(
        (event) =>
          event.title.toLowerCase().includes(lowerQuery) ||
          event.description.toLowerCase().includes(lowerQuery) ||
          event.category.toLowerCase().includes(lowerQuery)
      );

      const filteredKnowledge = knowledge.filter(
        (item) =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery) ||
          item.category.toLowerCase().includes(lowerQuery)
      );

      const filteredNews = news.filter(
        (item) =>
          item.title.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery)
      );

      setResults({
        events: filteredEvents,
        knowledge: filteredKnowledge,
        news: filteredNews,
      });
    }
  }, [searchParams, events, knowledge, news]);

  const totalResults =
    results.events.length + results.knowledge.length + results.news.length;

  return (
    <main className="route-page">
      <section className="section-block">
        <div className="inner">
          <SectionHeading
            eyebrow="Результаты поиска"
            title={searchQuery ? `"${searchQuery}"` : 'Поиск'}
            description={
              searchQuery
                ? totalResults > 0
                  ? `Найдено результатов: ${totalResults}`
                  : 'Ничего не найдено'
                : 'Введите запрос в поле поиска выше'
            }
          />

          {!searchQuery && (
            <div className="detail-empty">
              <h1>Начните поиск</h1>
              <p
                style={{
                  fontSize: 'clamp(20px, 1.3vw, 32px)',
                  color: 'var(--muted)',
                }}
              >
                Используйте поле поиска в шапке сайта для поиска по
                возможностям, базе знаний и новостям
              </p>
            </div>
          )}

          {totalResults === 0 && searchQuery && (
            <div className="detail-empty">
              <h1>Ничего не найдено</h1>
              <p
                style={{
                  fontSize: 'clamp(20px, 1.3vw, 32px)',
                  color: 'var(--muted)',
                }}
              >
                Попробуйте изменить поисковый запрос или использовать другие
                ключевые слова
              </p>
            </div>
          )}

          {results.events.length > 0 && (
            <div style={{ marginBottom: 'clamp(40px, 5vw, 80px)' }}>
              <h2
                style={{
                  fontSize: 'clamp(36px, 3vw, 64px)',
                  marginBottom: 'clamp(20px, 3vw, 40px)',
                  fontWeight: 600,
                }}
              >
                Возможности ({results.events.length})
              </h2>
              <div className="events-list">
                {results.events.map((event) => (
                  <article key={event.slug} className="event-row">
                    <AppLink
                      to={`/events/${event.slug}`}
                      className="event-row__image"
                    >
                      <img
                        src={event.image}
                        alt={event.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </AppLink>
                    <div className="event-row__content">
                      <span>{event.category}</span>
                      <h2>
                        <AppLink to={`/events/${event.slug}`}>
                          {event.title}
                        </AppLink>
                      </h2>
                      <p>{event.description}</p>
                    </div>
                    <div className="event-row__meta">
                      <strong>{event.date}</strong>
                      <span>{event.city}</span>
                      <small>Дедлайн {event.deadline}</small>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {results.knowledge.length > 0 && (
            <div style={{ marginBottom: 'clamp(40px, 5vw, 80px)' }}>
              <h2
                style={{
                  fontSize: 'clamp(36px, 3vw, 64px)',
                  marginBottom: 'clamp(20px, 3vw, 40px)',
                  fontWeight: 600,
                }}
              >
                База знаний ({results.knowledge.length})
              </h2>
              <div className="events-list">
                {results.knowledge.map((item) => (
                  <article key={item.slug} className="event-row">
                    <AppLink
                      to={`/knowledge/${item.slug}`}
                      className="event-row__image"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </AppLink>
                    <div className="event-row__content">
                      <span>{item.category}</span>
                      <h2>
                        <AppLink to={`/knowledge/${item.slug}`}>
                          {item.title}
                        </AppLink>
                      </h2>
                      <p>{item.description}</p>
                    </div>
                    <div className="event-row__meta">
                      <span>База знаний</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {results.news.length > 0 && (
            <div style={{ marginBottom: 'clamp(40px, 5vw, 80px)' }}>
              <h2
                style={{
                  fontSize: 'clamp(36px, 3vw, 64px)',
                  marginBottom: 'clamp(20px, 3vw, 40px)',
                  fontWeight: 600,
                }}
              >
                Новости ({results.news.length})
              </h2>
              <div className="events-list">
                {results.news.map((item) => (
                  <article key={item.slug} className="event-row">
                    <AppLink
                      to={`/news/${item.slug}`}
                      className="event-row__image"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </AppLink>
                    <div className="event-row__content">
                      <span>Новости</span>
                      <h2>
                        <AppLink to={`/news/${item.slug}`}>
                          {item.title}
                        </AppLink>
                      </h2>
                      <p>{item.description}</p>
                    </div>
                    <div className="event-row__meta">
                      <span>{item.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default SearchPage;
