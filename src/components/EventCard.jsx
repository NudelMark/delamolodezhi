import { ArrowUpRight, Bookmark } from 'lucide-react';
import AppLink from './AppLink';

function EventCard({ event }) {
  return (
    <article className="site-card site-card--event">
      <AppLink to={`/events/${event.slug}`} className="site-card__image-wrap">
        <img
          src={event.image}
          alt={event.title}
          className="site-card__image"
          loading="lazy"
          decoding="async"
        />
        <div className="site-card__hover">
          <div className="site-card__hover-label">
            <small>{event.category}</small>
            <strong>{event.title}</strong>
          </div>
          <div className="site-card__hover-actions">
            <span aria-label={`Открыть ${event.title}`}>
              <ArrowUpRight size={20} />
            </span>
            <span aria-label="Сохранить в подборку">
              <Bookmark size={18} />
            </span>
          </div>
        </div>
      </AppLink>

      <div className="site-card__meta">
        <h3>
          <AppLink to={`/events/${event.slug}`}>{event.title}</AppLink>
        </h3>
        <div className="site-card__details">
          <div className="site-card__info">
            <small>Дата:</small>
            <span>{event.date}</span>
          </div>
          <div className="site-card__info">
            <small>Город:</small>
            <span>{event.city}</span>
          </div>
          <div className="site-card__info">
            <small>Дедлайн:</small>
            <span>{event.deadline}</span>
          </div>
        </div>
        <div className="site-card__author">
          <small>организатор</small>
          <span className="site-card__organizer-name">{event.organizer}</span>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
