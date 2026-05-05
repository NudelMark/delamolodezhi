import SectionHeading from './SectionHeading';
import SiteCard from './SiteCard';
import AppLink from './AppLink';

function WinnersSection({ data }) {
  return (
    <section className="section-block" id="winners">
      <div className="inner">
        <SectionHeading eyebrow="Актуальное" title="Программы этой недели." />

        <div className="cards-grid cards-grid--3">
          {data.map((item) => (
            <SiteCard key={item.title} item={item} />
          ))}
        </div>

        <p className="section-cta">
          <span>Выбери формат под свой следующий шаг</span>
          <AppLink to="/events">Смотреть каталог</AppLink>
        </p>
      </div>
    </section>
  );
}

export default WinnersSection;
