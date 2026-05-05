import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import AppLink from '../components/AppLink';
import EventOrganizers from '../components/EventOrganizers';
import EventTimeline from '../components/EventTimeline';
import EventDocuments from '../components/EventDocuments';
import ApplicationFormModal from '../components/ApplicationFormModal';
import SiteCard from '../components/SiteCard';

function EventDetailPage({ events }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const event = events.find((item) => item.slug === slug);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Проверяем hash в URL для автоматического открытия формы
  useEffect(() => {
    if (location.hash === '#register') {
      setIsModalOpen(true);
    }
  }, [location.hash]);

  const handleRegisterClick = () => {
    setIsModalOpen(true);
    // Добавляем hash в URL
    navigate(`${location.pathname}#register`, { replace: true });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Убираем hash из URL
    navigate(location.pathname, { replace: true });
  };

  if (!event) {
    return (
      <main className="route-page">
        <div className="inner detail-empty">
          <h1>Событие не найдено</h1>
          <AppLink to="/events" className="button button--dark">
            Все события
          </AppLink>
        </div>
      </main>
    );
  }

  return (
    <main className="route-page event-detail-page">
      {/* Модальное окно с формой заявки */}
      {event.applicationForm && event.applicationForm.enabled && (
        <ApplicationFormModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          eventSlug={event.slug}
          fields={event.applicationForm.fields}
          submitUrl={event.applicationForm.submitUrl}
        />
      )}

      {/* Hero секция */}
      <article className="event-hero-new">
        <div className="inner">
          {/* Крупные метаданные как в HeroSotd */}
          <div className="hero-sotd__meta">
            <span>{event.category}</span>
            <strong className="budget-tag">{event.date}</strong>
            <span>{event.format}</span>
          </div>

          <h1 className="hero-sotd__title">{event.title}</h1>

          {/* Большая картинка */}
          <div className="event-hero-new__cover">
            <img src={event.image} alt={event.title} fetchPriority="high" />
          </div>

          {/* Описание под картинкой */}
          <div className="event-hero-new__description">
            <p>{event.description}</p>
          </div>

          {/* Информация */}
          <dl className="event-hero-new__info">
            <div>
              <dt>Город</dt>
              <dd>{event.city}</dd>
            </div>
            <div>
              <dt>Дедлайн</dt>
              <dd>{event.deadline}</dd>
            </div>
            <div>
              <dt>Организатор</dt>
              <dd>{event.organizer}</dd>
            </div>
          </dl>
        </div>
      </article>

      {/* Организаторы */}
      {event.organizers && event.organizers.length > 0 && (
        <section className="event-section">
          <div className="inner">
            <h2 className="event-section__title">Организаторы</h2>
            <EventOrganizers organizers={event.organizers} />
          </div>
        </section>
      )}

      {/* Этапы проведения */}
      {event.timeline && event.timeline.length > 0 && (
        <section className="event-section">
          <div className="inner">
            <h2 className="event-section__title">Этапы проведения</h2>
            <EventTimeline timeline={event.timeline} />
          </div>
        </section>
      )}

      {/* Документы */}
      {event.documents && event.documents.length > 0 && (
        <section className="event-section event-section--left">
          <div className="inner">
            <h2 className="event-section__title">Документы</h2>
            <EventDocuments documents={event.documents} />
          </div>
        </section>
      )}

      {/* Похожие мероприятия */}
      <section className="event-section event-section--similar">
        <div className="inner">
          <h2 className="event-section__title">Вам может понравиться</h2>
          <div className="cards-grid cards-grid--3">
            {(() => {
              // Сначала пытаемся найти события той же категории
              let similarEvents = events.filter(
                (e) => e.slug !== event.slug && e.category === event.category
              );

              // Если нет событий той же категории, берем любые другие
              if (similarEvents.length === 0) {
                similarEvents = events.filter((e) => e.slug !== event.slug);
              }

              console.log('Similar events found:', similarEvents.length);

              // Преобразуем события в формат для SiteCard
              return similarEvents.slice(0, 3).map((similarEvent) => {
                const cardData = {
                  title: similarEvent.title,
                  image: similarEvent.image,
                  siteUrl: `/events/${similarEvent.slug}`,
                  eventType: similarEvent.category,
                  date: similarEvent.date,
                  time: similarEvent.format,
                  location: similarEvent.city,
                  author: {
                    name: similarEvent.organizer,
                    avatar:
                      similarEvent.organizers?.[0]?.avatar ||
                      '/assets/default-avatar.jpg',
                    profileUrl: `/events/${similarEvent.slug}`,
                  },
                };

                return (
                  <SiteCard
                    key={similarEvent.slug}
                    item={cardData}
                    type="winner"
                  />
                );
              });
            })()}
          </div>
        </div>
      </section>
    </main>
  );
}

export default EventDetailPage;
