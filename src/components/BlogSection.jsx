import { useState, useMemo } from 'react';
import SectionHeading from './SectionHeading';
import AppLink from './AppLink';

function BlogSection({ data, standalone }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const filteredData = useMemo(() => {
    let filtered = [...data];

    if (selectedCategory) {
      const categoryMap = {
        projects: 'Проекты',
        volunteering: 'Волонтерство',
        hackathons: 'Хакатоны',
        scholarships: 'Стипендии',
      };
      filtered = filtered.filter(
        (item) => item.category === categoryMap[selectedCategory]
      );
    }

    if (selectedDate) {
      const today = new Date('2026-05-01');
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.date + ' 2026');
        const diffTime = today - itemDate;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (selectedDate === 'today') return diffDays === 0;
        if (selectedDate === 'week') return diffDays >= 0 && diffDays <= 7;
        if (selectedDate === 'month') return diffDays >= 0 && diffDays <= 30;
        return true;
      });
    }

    return filtered;
  }, [data, selectedCategory, selectedDate]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(selectedCategory === category ? '' : category);
  };

  const handleDateClick = (date) => {
    setSelectedDate(selectedDate === date ? '' : date);
  };

  const handleReset = () => {
    setSelectedCategory('');
    setSelectedDate('');
  };

  return (
    <section className="section-block" id="blog">
      <div className="inner">
        {standalone && (
          <div className="filters-container" style={{ marginBottom: '0px' }}>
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
                              handleCategoryClick('projects');
                            }}
                            className={
                              selectedCategory === 'projects' ? 'active' : ''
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
                              handleCategoryClick('volunteering');
                            }}
                            className={
                              selectedCategory === 'volunteering' ? 'active' : ''
                            }
                          >
                            <span className="filter-radio"></span>
                            <span>Волонтерство</span>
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
                      </ul>
                    </div>
                  </li>
                  <li className="filter-item">
                    <span className="filter-button">
                      <span className="filter-text">Дата</span>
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
                              handleDateClick('today');
                            }}
                            className={selectedDate === 'today' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Сегодня</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDateClick('week');
                            }}
                            className={selectedDate === 'week' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Эта неделя</span>
                          </a>
                        </li>
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDateClick('month');
                            }}
                            className={selectedDate === 'month' ? 'active' : ''}
                          >
                            <span className="filter-radio"></span>
                            <span>Этот месяц</span>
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
            <h1 style={{ fontSize: '64px', fontWeight: '700', margin: '0', opacity: 0, height: 0, overflow: 'hidden' }}>
              Блог
            </h1>
          </div>
        ) : (
          <SectionHeading eyebrow="" title="Что происходит в регионе." />
        )}

        <div className="cards-grid cards-grid--3">
          {filteredData.map((post) => (
            <article key={post.title} className="blog-card blog-card--awwwards">
              <div className="blog-card__header">
                <div className="blog-card__date-category">
                  {post.date && <p className="blog-card__date">{post.date}</p>}
                  {post.category && (
                    <span className="blog-card__category">{post.category}</span>
                  )}
                </div>
                <h3 className="blog-card__title">
                  <AppLink to={post.url}>{post.title}</AppLink>
                </h3>
              </div>

              <div className="blog-card__body">
                <AppLink to={post.url} className="blog-card__image-link">
                  <figure className="blog-card__figure">
                    <img
                      className="blog-card__image"
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </AppLink>

                {post.author && (
                  <div className="blog-card__author-info">
                    <small className="blog-card__by">by</small>
                    <div className="blog-card__authors">
                      <ul className="blog-card__authors-list">
                        <li className="blog-card__author-item">
                          <figure className="blog-card__author-figure">
                            <AppLink
                              to={post.author.url || '#'}
                              className="blog-card__author-link"
                              aria-label={post.author.name}
                            >
                              <img
                                className="blog-card__author-avatar"
                                src={post.author.avatar}
                                width="36"
                                height="36"
                                alt=""
                                loading="lazy"
                                decoding="async"
                              />
                              <figcaption className="blog-card__author-caption">
                                <strong className="blog-card__author-name">
                                  {post.author.name}
                                </strong>
                                {post.author.badge && (
                                  <sup className="blog-card__author-badge">
                                    {post.author.badge}
                                  </sup>
                                )}
                              </figcaption>
                            </AppLink>
                          </figure>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                <div className="blog-card__excerpt">{post.excerpt}</div>

                <div className="blog-card__footer">
                  <div className="blog-card__read-more">
                    <AppLink to={post.url} className="blog-card__read-link">
                      <svg
                        className="blog-card__arrow"
                        viewBox="0 0 20 20"
                        width="16"
                      >
                        <path
                          d="M10 5l5 5-5 5M15 10H5"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                      <strong className="blog-card__read-text">
                        Читать
                      </strong>
                    </AppLink>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {!standalone && (
          <p className="section-cta">
            <span>Следи за наборами и дедлайнами</span>
            <AppLink to="/news">Все записи</AppLink>
          </p>
        )}
      </div>
    </section>
  );
}

export default BlogSection;
