import { ArrowUpRight, Bookmark } from 'lucide-react';
import AppLink from './AppLink';

function SiteCard({ item, type = 'winner' }) {
  return (
    <article className={`site-card site-card--${type}`}>
      <AppLink to={item.siteUrl} className="site-card__image-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="site-card__image"
          loading="lazy"
          decoding="async"
        />
        <div className="site-card__hover">
          <div className="site-card__hover-label">
            <small>{item.eventType || 'МЕРОПРИЯТИЕ'}</small>
            <strong>{item.title}</strong>
          </div>
          <div className="site-card__hover-actions">
            <span aria-label={`Открыть ${item.title}`}>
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
          <AppLink to={item.siteUrl}>{item.title}</AppLink>
        </h3>
        <div className="site-card__details">
          {item.date && (
            <div className="site-card__info">
              <small>Дата:</small>
              <span>{item.date}</span>
            </div>
          )}
          {item.time && (
            <div className="site-card__info">
              <small>Время:</small>
              <span>{item.time}</span>
            </div>
          )}
          {item.location && (
            <div className="site-card__info">
              <small>Место:</small>
              <span>{item.location}</span>
            </div>
          )}
        </div>
        <div className="site-card__author">
          <small>организатор</small>
          <AppLink to={item.author.profileUrl}>
            <img
              src={item.author.avatar}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>{item.author.name}</span>
          </AppLink>
        </div>
      </div>
    </article>
  );
}

export default SiteCard;
