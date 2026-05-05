import SectionHeading from './SectionHeading';
import AppLink from './AppLink';

function DirectorySection({ data }) {
  return (
    <section className="section-block" id="directory">
      <div className="inner">
        <SectionHeading
          eyebrow="Организации"
          title="ДМ.КОМАНДЫ"
          description="Команды, штабы и клубы Белгородской области."
          centered
        />

        <div className="cards-grid cards-grid--3">
          {data.featured.map((item) => (
            <article key={item.name} className="directory-featured">
              <AppLink to={item.url} className="directory-featured__preview">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                />
              </AppLink>
              <div className="directory-featured__content">
                <AppLink to={item.url} className="directory-featured__avatar">
                  <img
                    src={item.avatar}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </AppLink>
                <p>{item.location}</p>
                <h3>
                  <AppLink to={item.url}>{item.name}</AppLink>
                </h3>
                <div className="directory-featured__works">
                  <span>Программ</span>
                  <strong>{item.works}</strong>
                </div>
                <div className="directory-featured__footer">
                  <AppLink to={item.url}>{item.site}</AppLink>
                  <span>{item.awards}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="directory-table-wrap">
          <table className="directory-table">
            <thead>
              <tr>
                <th>Название</th>
                <th>Программ</th>
                <th>Направления</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.tableRows.map((row) => (
                <tr key={row.name}>
                  <td>
                    <div className="directory-table__name">
                      <img
                        src={row.avatar}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                      <AppLink to={row.url}>{row.name}</AppLink>
                      {row.badge && <small>{row.badge}</small>}
                    </div>
                  </td>
                  <td>{row.awards}</td>
                  <td className="truncate">{row.categories}</td>
                  <td>
                    <AppLink to={row.url} className="button button--table">
                      Смотреть
                    </AppLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="section-cta section-cta--center">
          <span>
            Найди <strong>сообщество</strong> под свой интерес
          </span>
          <AppLink to="/events?category=organizacii">Все организации</AppLink>
        </p>
      </div>
    </section>
  );
}

export default DirectorySection;
