import AppLink from './AppLink';

function OrganizationCard({ organization }) {
  return (
    <article className="organization-card">
      <AppLink to={organization.url} className="organization-card__link">
        <div className="organization-card__header">
          <img
            src={organization.logo}
            alt={organization.name}
            className="organization-card__logo"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="organization-card__content">
          <h3>{organization.name}</h3>
          {organization.category && (
            <div className="organization-card__category">
              <span>{organization.category}</span>
            </div>
          )}
          {organization.description && (
            <p className="organization-card__description">
              {organization.description}
            </p>
          )}
          <div className="organization-card__info">
            <div className="organization-card__info-item">
              <strong>Регион</strong>
              <span>{organization.region}</span>
            </div>
            <div className="organization-card__info-item">
              <strong>Программ</strong>
              <span>{organization.programs}</span>
            </div>
            <div className="organization-card__info-item">
              <strong>Смен</strong>
              <span>{organization.shifts}</span>
            </div>
          </div>
          <div className="organization-card__website">
            <strong>Сайт</strong>
            <span>{organization.website}</span>
          </div>
        </div>
      </AppLink>
    </article>
  );
}

export default OrganizationCard;
