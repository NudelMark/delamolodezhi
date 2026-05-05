import AppLink from './AppLink';

function HeroSotd({ data }) {
  return (
    <section className="hero-sotd section-block">
      <div className="inner">
        <div className="hero-sotd__meta">
          <span>{data.label}</span>
          <strong className="budget-tag">{data.date}</strong>
          <span>{data.score}</span>
        </div>

        <h1 className="hero-sotd__title">{data.title}</h1>

        <ul className="hero-sotd__credits">
          {data.credits.map((credit) => (
            <li key={credit.name}>
              <AppLink to={credit.profileUrl}>
                <img
                  src={credit.avatar}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span>{credit.name}</span>
                {credit.isPro && <small>PRO</small>}
              </AppLink>
            </li>
          ))}
        </ul>

        <AppLink
          to={data.siteUrl}
          className="hero-sotd__cover"
          aria-label={`Открыть ${data.title}`}
        >
          <img src={data.image} alt={data.title} fetchPriority="high" />
        </AppLink>
      </div>
    </section>
  );
}

export default HeroSotd;
