import { ArrowRight } from 'lucide-react';
import { useState, useMemo } from 'react';
import SectionHeading from './SectionHeading';
import AppLink from './AppLink';

function AcademySection({ data, standalone }) {
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const filteredData = useMemo(() => {
    let filtered = [...data];

    if (selectedSection) {
      const sectionMap = {
        navigation: 'Навигация',
        career: 'Карьера',
        projects: 'Проекты',
        volunteering: 'Волонтерство',
      };
      filtered = filtered.filter(
        (item) => item.instructor === sectionMap[selectedSection]
      );
    }

    if (selectedTime) {
      filtered = filtered.filter((item) => {
        const minutes = parseInt(item.scoreLabel);
        if (selectedTime === 'short') return minutes < 5;
        if (selectedTime === 'medium') return minutes >= 5 && minutes <= 10;
        if (selectedTime === 'long') return minutes > 10;
        return true;
      });
    }

    return filtered;
  }, [data, selectedSection, selectedTime]);

  const handleSectionClick = (section) => {
    setSelectedSection(selectedSection === section ? '' : section);
  };

  const handleTimeClick = (time) => {
    setSelectedTime(selectedTime === time ? '' : time);
  };

  const handleReset = () => {
    setSelectedSection('');
    setSelectedTime('');
  };

  return (
    <section className="section-block" id="courses">
      <div className="inner">
        {standalone && (
          <div className="filters-container" style={{ marginBottom: '40px' }}>
            <div className="filters-wrapper">
              <div className="filters-left">
                <ul className="filters-list">
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Раздел</span>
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
                              handleSectionClick('navigation');
                            }}
                            className={
                              selectedSection === 'navigation' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Навигация</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleSectionClick('career');
                            }}
                            className={
                              selectedSection === 'career' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Карьера</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleSectionClick('projects');
                            }}
                            className={
                              selectedSection === 'projects' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Проекты</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleSectionClick('volunteering');
                            }}
                            className={
                              selectedSection === 'volunteering' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Волонтерство</span>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Время чтения</span>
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
                              handleTimeClick('short');
                            }}
                            className={selectedTime === 'short' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>До 5 минут</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleTimeClick('medium');
                            }}
                            className={selectedTime === 'medium' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>5-10 минут</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleTimeClick('long');
                            }}
                            className={selectedTime === 'long' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Более 10 минут</span>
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
        )}

        {standalone ? (
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h1 style={{ fontSize: '64px', fontWeight: '700', margin: '0' }}>
              База знаний
            </h1>
          </div>
        ) : (
          <SectionHeading
            eyebrow="База знаний"
            title="Короткие материалы для заявки и старта."
          />
        )}

        <div className="cards-grid cards-grid--4">
          {filteredData.map((course) => (
            <article key={course.title} className="academy-card">
              <AppLink to={course.url} className="academy-card__image-wrap">
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  decoding="async"
                />
              </AppLink>
              <div className="academy-card__content">
                <h3>
                  <AppLink to={course.url}>{course.title}</AppLink>
                </h3>
              </div>
              <div className="academy-card__row">
                <strong>Раздел</strong>
                <span>{course.instructor}</span>
              </div>
              <AppLink to={course.url} className="academy-card__footer">
                <div>
                  <strong>{course.scoreLabel}</strong>
                  <div className="academy-card__bar">
                    <span style={{ width: `${course.score}%` }} />
                  </div>
                </div>
                <ArrowRight size={34} />
              </AppLink>
            </article>
          ))}
        </div>

        {!standalone && (
          <p className="section-cta">
            <span>
              Материалы для <strong>заявок</strong> и роста
            </span>
            <AppLink to="/knowledge">Открыть базу</AppLink>
          </p>
        )}
      </div>
    </section>
  );
}

export default AcademySection;
