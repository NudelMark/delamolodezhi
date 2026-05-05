import { useState, useMemo } from 'react';
import { Grid, List } from 'lucide-react';
import OrganizationCard from '../components/OrganizationCard';
import AppLink from '../components/AppLink';

function OrganizationsPage({ organizations }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  const filteredOrganizations = useMemo(() => {
    let filtered = [...organizations];

    if (selectedCategory) {
      filtered = filtered.filter((org) => org.category === selectedCategory);
    }

    if (selectedRegion) {
      filtered = filtered.filter((org) => org.region === selectedRegion);
    }

    return filtered;
  }, [organizations, selectedCategory, selectedRegion]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? '' : category);
  };

  const handleRegionClick = (region) => {
    setSelectedRegion(selectedRegion === region ? '' : region);
  };

  const handleReset = () => {
    setSelectedCategory('');
    setSelectedRegion('');
  };

  const categories = [
    'Волонтерство',
    'Проекты',
    'Технологии',
    'Образование',
    'Медиа',
    'Стипендии',
  ];

  const regions = [
    'Белгородская область',
    'Белгород',
    'Старый Оскол',
    'Регион',
  ];

  return (
    <main className="route-page">
      <section className="section-block" id="organizations">
        <div className="inner">
          <div className="filters-container" style={{ marginBottom: '60px' }}>
            <div className="filters-wrapper">
              <div className="filters-left">
                <ul className="filters-list">
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Категория</span>
                      <svg className="filter-arrow" viewBox="0 0 20 20" width="8">
                        <path d="M10 12l-5-5h10z" fill="currentColor" />
                      </svg>
                    </span>
                    <div className="filter-dropdown">
                      <ul className="filter-options">
                        {categories.map((category) => (
                          <li key={category}>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                handleCategoryClick(category);
                              }}
                              className={
                                selectedCategory === category ? 'active' : ''
                              }
                            >
                              <span className="filter-radio"></span>
                              <span>{category}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Регион</span>
                      <svg className="filter-arrow" viewBox="0 0 20 20" width="8">
                        <path d="M10 12l-5-5h10z" fill="currentColor" />
                      </svg>
                    </span>
                    <div className="filter-dropdown">
                      <ul className="filter-options">
                        {regions.map((region) => (
                          <li key={region}>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                handleRegionClick(region);
                              }}
                              className={
                                selectedRegion === region ? 'active' : ''
                              }
                            >
                              <span className="filter-radio"></span>
                              <span>{region}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="filters-right">
                <ul className="filters-list">
                  <li className="filter-item">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleReset();
                      }}
                      className="filter-reset"
                    >
                      <span className="filter-text">Сбросить фильтры</span>
                      <svg className="filter-icon" viewBox="0 0 20 20" width="17">
                        <path
                          d="M10 3v14M3 10h14"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '60px', marginTop: '60px' }}>
            <h1
              style={{
                fontSize: 'clamp(48px, 6vw, 96px)',
                fontWeight: '700',
                margin: '0 0 20px 0',
                lineHeight: '1.1',
              }}
            >
              Хаб Организаций
            </h1>
            <p
              style={{
                fontSize: 'clamp(18px, 1.5vw, 24px)',
                color: 'var(--muted)',
                margin: '0',
                fontWeight: '400',
              }}
            >
              вступил. нашел друзей. стал лучше
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '40px',
            }}
          >
            <div style={{ fontSize: '16px', color: 'var(--muted)' }}>
              <strong style={{ color: 'var(--text)', fontSize: '18px' }}>
                {filteredOrganizations.length}
              </strong>{' '}
              {filteredOrganizations.length === 1
                ? 'организация'
                : filteredOrganizations.length < 5
                  ? 'организации'
                  : 'организаций'}
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '10px 16px',
                  background: viewMode === 'grid' ? 'var(--text)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--bg)' : 'var(--text)',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                }}
              >
                <Grid size={16} />
                Карточки
              </button>
              <button
                onClick={() => setViewMode('table')}
                style={{
                  padding: '10px 16px',
                  background: viewMode === 'table' ? 'var(--text)' : 'transparent',
                  color: viewMode === 'table' ? 'var(--bg)' : 'var(--text)',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                }}
              >
                <List size={16} />
                Таблица
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="cards-grid cards-grid--3">
              {filteredOrganizations.map((org) => (
                <OrganizationCard key={org.name} organization={org} />
              ))}
            </div>
          ) : (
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
                  {filteredOrganizations.map((org) => (
                    <tr key={org.name}>
                      <td>
                        <div className="directory-table__name">
                          <img
                            src={org.logo}
                            alt=""
                            loading="lazy"
                            decoding="async"
                          />
                          <AppLink to={org.url}>{org.name}</AppLink>
                        </div>
                      </td>
                      <td>{org.programs}</td>
                      <td className="truncate">{org.category}</td>
                      <td>
                        <AppLink to={org.url} className="button button--table">
                          Смотреть
                        </AppLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredOrganizations.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'var(--muted)',
              }}
            >
              <p style={{ fontSize: '18px', margin: 0 }}>
                Организации не найдены. Попробуйте изменить фильтры.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default OrganizationsPage;
