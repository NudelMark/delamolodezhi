import { useState, useMemo } from 'react';
import SiteCard from '../components/SiteCard';

function EventsPage({ events }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('');

  const filteredEvents = useMemo(() => {
    let filtered = [...events];

    if (selectedCategory) {
      const categoryMap = {
        internships: 'Стажировки',
        olympiads: 'Олимпиады',
        scholarships: 'Стипендии',
        hackathons: 'Хакатоны',
        forums: 'Форумы',
        contests: 'Конкурсы',
        meetings: 'Встречи',
      };
      filtered = filtered.filter(
        (event) => event.category === categoryMap[selectedCategory]
      );
    }

    if (selectedCity) {
      const cityMap = {
        belgorod: 'Белгород',
        region: 'Белгородская область',
        staryoskol: 'Старый Оскол',
        allregion: 'Регион',
      };
      filtered = filtered.filter(
        (event) => event.city === cityMap[selectedCity]
      );
    }

    if (selectedFormat) {
      const formatMap = {
        offline: 'Очно',
        online: 'Онлайн',
        hybrid: 'Гибрид',
      };
      filtered = filtered.filter(
        (event) => event.format === formatMap[selectedFormat]
      );
    }

    return filtered;
  }, [events, selectedCategory, selectedCity, selectedFormat]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? '' : category);
  };

  const handleCityClick = (city) => {
    setSelectedCity(selectedCity === city ? '' : city);
  };

  const handleFormatClick = (format) => {
    setSelectedFormat(selectedFormat === format ? '' : format);
  };

  const handleReset = () => {
    setSelectedCategory('');
    setSelectedCity('');
    setSelectedFormat('');
  };

  return (
    <main className="route-page">
      <section className="section-block">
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
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('internships');
                            }}
                            className={
                              selectedCategory === 'internships' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Стажировки</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('olympiads');
                            }}
                            className={
                              selectedCategory === 'olympiads' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Олимпиады</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('scholarships');
                            }}
                            className={
                              selectedCategory === 'scholarships' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Стипендии</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('hackathons');
                            }}
                            className={
                              selectedCategory === 'hackathons' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Хакатоны</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('forums');
                            }}
                            className={
                              selectedCategory === 'forums' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Форумы</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('contests');
                            }}
                            className={
                              selectedCategory === 'contests' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Конкурсы</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCategoryClick('meetings');
                            }}
                            className={
                              selectedCategory === 'meetings' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Встречи</span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Город</span>
                      <svg className="filter-arrow" viewBox="0 0 20 20" width="8">
                        <path d="M10 12l-5-5h10z" fill="currentColor" />
                      </svg>
                    </span>
                    <div className="filter-dropdown">
                      <ul className="filter-options">
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCityClick('belgorod');
                            }}
                            className={selectedCity === 'belgorod' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Белгород</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCityClick('staryoskol');
                            }}
                            className={
                              selectedCity === 'staryoskol' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Старый Оскол</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCityClick('region');
                            }}
                            className={selectedCity === 'region' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Белгородская область</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleCityClick('allregion');
                            }}
                            className={
                              selectedCity === 'allregion' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Регион</span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Формат</span>
                      <svg className="filter-arrow" viewBox="0 0 20 20" width="8">
                        <path d="M10 12l-5-5h10z" fill="currentColor" />
                      </svg>
                    </span>
                    <div className="filter-dropdown">
                      <ul className="filter-options">
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleFormatClick('offline');
                            }}
                            className={
                              selectedFormat === 'offline' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Очно</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleFormatClick('online');
                            }}
                            className={selectedFormat === 'online' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Онлайн</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleFormatClick('hybrid');
                            }}
                            className={selectedFormat === 'hybrid' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Гибрид</span>
                          </a>
                        </li>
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

          <div className="cards-grid cards-grid--3">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                <SiteCard
                  key={event.slug}
                  item={{
                    title: event.title,
                    image: event.image,
                    siteUrl: `/events/${event.slug}`,
                    eventType: event.category,
                    date: event.date,
                    time: event.format,
                    location: event.city,
                    author: {
                      name: event.organizer,
                      avatar: event.organizers?.[0]?.avatar || '/assets/default-avatar.png',
                      profileUrl: `/events?organizer=${event.organizer}`,
                    },
                  }}
                  type="event"
                />
              ))
            ) : (
              <div className="detail-empty">
                <h1>Ничего не найдено</h1>
                <p
                  style={{
                    fontSize: 'clamp(20px, 1.3vw, 32px)',
                    color: 'var(--muted)',
                  }}
                >
                  Попробуйте изменить параметры фильтров
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default EventsPage;
