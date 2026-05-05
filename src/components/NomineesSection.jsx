import SectionHeading from './SectionHeading';
import SiteCard from './SiteCard';
import AppLink from './AppLink';

function NomineesSection({ data }) {
  return (
    <section className="section-block" id="nominees">
      <div className="inner">
        <SectionHeading
          eyebrow="Ближайшие"
          title="ВОЗМОЖНОСТИ"
          description="События и программы, где можно включиться сейчас"
          centered
        />

        <div className="cards-grid cards-grid--3">
          {data.map((item) => (
            <SiteCard key={item.title} item={item} type="nominee" />
          ))}
        </div>

        <p className="section-cta">
          <span>Стажировки, олимпиады, стипендии и хакатоны</span>
          <AppLink to="/events">Все события</AppLink>
        </p>
      </div>
    </section>
  );
}

export default NomineesSection;
