import { useParams } from 'react-router-dom';
import AppLink from '../components/AppLink';
import RecommendationSection from '../components/RecommendationSection';

// Уникальный контент для каждого блога
const blogContent = {
  'otkryt-nabor-v-laboratoriyu-proektov': {
    sections: [
      {
        type: 'intro',
        heading: 'О программе',
        content: 'Лаборатория молодежных проектов — это интенсивная программа для команд, которые хотят превратить идею в реальный проект. За несколько недель участники пройдут путь от концепции до готовой презентации с дорожной картой и бюджетом.'
      },
      {
        type: 'text',
        heading: 'Что входит в программу',
        content: 'Программа включает серию воркшопов, индивидуальные консультации с наставниками и работу в команде. Участники научатся анализировать целевую аудиторию, формулировать ценностное предложение, планировать ресурсы и готовить убедительную презентацию.'
      },
      {
        type: 'list',
        heading: 'Основные модули',
        items: [
          'Анализ аудитории и проблемы',
          'Формирование команды и распределение ролей',
          'Бюджетирование и поиск ресурсов',
          'Упаковка проекта и публичная защита'
        ]
      },
      {
        type: 'quote',
        text: 'Лучший способ научиться делать проекты — это делать их. Лаборатория дает структуру, инструменты и поддержку для первых шагов.'
      },
      {
        type: 'text',
        heading: 'Кто может участвовать',
        content: 'Программа открыта для школьников старших классов, студентов и молодых специалистов до 35 лет. Можно подавать заявку индивидуально или готовой командой до 5 человек.'
      }
    ]
  },
  'forum-dobro-nachinaetsya-zdes': {
    sections: [
      {
        type: 'intro',
        heading: 'О форуме',
        content: 'Форум добровольцев объединит активистов из всех районов области. Это площадка для обмена опытом, знакомства с новыми практиками и создания межрайонных команд.'
      },
      {
        type: 'text',
        heading: 'Программа форума',
        content: 'Участников ждут панельные дискуссии, мастер-классы от опытных волонтеров, воркшопы по командообразованию и проектной работе. Отдельный трек посвящен медиаволонтерству и работе с контентом.'
      },
      {
        type: 'quote',
        text: 'Волонтерство — это не только помощь другим, но и возможность найти единомышленников, получить новые навыки и стать частью большого движения.'
      },
      {
        type: 'list',
        heading: 'Треки форума',
        items: [
          'Городские инициативы и благоустройство',
          'Наставничество и работа с детьми',
          'Помощь на событиях и фестивалях',
          'Медиаволонтерство и SMM'
        ]
      },
      {
        type: 'text',
        heading: 'Как принять участие',
        content: 'Регистрация открыта на сайте до 15 мая. Участие бесплатное, организаторы обеспечивают питание и материалы. Для иногородних предусмотрена компенсация проезда.'
      }
    ]
  },
  'hakaton-po-gorodskim-servisam': {
    sections: [
      {
        type: 'intro',
        heading: 'О хакатоне',
        content: 'Хакатон по городским сервисам — это 48 часов интенсивной работы над прототипами цифровых решений для города. Участники будут создавать сервисы для навигации, событий, спорта и молодежных пространств.'
      },
      {
        type: 'text',
        heading: 'Формат участия',
        content: 'Хакатон пройдет в гибридном формате: можно работать в коворкинге или подключиться онлайн. Команды формируются на питчинге идей в первый день, но можно прийти и с готовой командой.'
      },
      {
        type: 'list',
        heading: 'Кто нужен в команде',
        items: [
          'Разработчики (frontend, backend, mobile)',
          'Дизайнеры (UI/UX, графика)',
          'Аналитики и исследователи',
          'Проджект-менеджеры'
        ]
      },
      {
        type: 'quote',
        text: 'Хакатон — это не только про код. Это про умение быстро находить решения, работать в команде и создавать продукт, который реально нужен людям.'
      },
      {
        type: 'text',
        heading: 'Призы и менторство',
        content: 'Победители получат денежные призы и возможность доработать проект с поддержкой IT-Hub. Все участники получат сертификаты и доступ к менторам из IT-компаний региона.'
      }
    ]
  },
  'stipendialnyy-kalendar-obnovlen': {
    sections: [
      {
        type: 'intro',
        heading: 'Обновление календаря',
        content: 'В календарь стипендий добавлены новые возможности: региональные конкурсы, университетские выплаты и проектные стипендии. Теперь можно заранее спланировать подачу заявок на весь год.'
      },
      {
        type: 'text',
        heading: 'Что нового',
        content: 'Добавлены стипендии для студентов творческих специальностей, гранты на исследовательские проекты и выплаты за участие в олимпиадах. Для каждой возможности указаны требования, сроки и контакты.'
      },
      {
        type: 'list',
        heading: 'Типы стипендий',
        items: [
          'Академические стипендии за успехи в учебе',
          'Исследовательские гранты для научных работ',
          'Социальные стипендии для нуждающихся',
          'Проектные стипендии за реализацию инициатив'
        ]
      },
      {
        type: 'quote',
        text: 'Стипендия — это не только финансовая поддержка, но и признание твоих достижений. Не упускай возможность подать заявку.'
      },
      {
        type: 'text',
        heading: 'Как пользоваться календарем',
        content: 'Календарь доступен на сайте в разделе "Возможности". Можно фильтровать по типу стипендии, дедлайну и требованиям. Для каждой позиции есть ссылка на официальный источник и чек-лист документов.'
      }
    ]
  }
};

function NewsDetailPage({ news, knowledge, events, organizations }) {
  const { slug } = useParams();
  const item = news.find((n) => n.slug === slug);

  if (!item) {
    return (
      <main className="route-page">
        <div className="inner detail-empty">
          <h1>Новость не найдена</h1>
          <AppLink to="/news" className="button button--dark">
            Все новости
          </AppLink>
        </div>
      </main>
    );
  }

  // Получаем уникальный контент для этого блога
  const content = blogContent[slug] || { sections: [] };

  // Генерируем оглавление из секций
  const tableOfContents = content.sections
    .filter(section => section.heading)
    .map((section, index) => ({
      id: `section-${index}`,
      title: section.heading,
      type: section.type
    }));

  return (
    <main className="route-page">
      <article className="detail-hero detail-hero--with-sidebar">
        <div className="inner">
          <div className="detail-hero__meta-row">
            <div className="hero-sotd__meta detail-hero__meta-left">
              {item.author && (
                <>
                  <div className="detail-hero__author-inline">
                    <img 
                      src={item.author.avatar} 
                      alt={item.author.name}
                      className="detail-hero__author-avatar-small"
                      width="24"
                      height="24"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="detail-hero__author-name-small">{item.author.name}</span>
                  </div>
                  <span className="detail-hero__meta-separator">•</span>
                </>
              )}
              <span>Новости</span>
              <span>{item.category}</span>
              <strong className="budget-tag">{item.date}</strong>
            </div>
          </div>

          <h1 className="detail-hero__title-centered">{item.title}</h1>

          <div className="detail-hero__content-wrapper">
            {/* Основной контент */}
            <div className="post__main-content">
              <div className="detail-hero__image-wrapper">
                <img src={item.image} alt={item.title} fetchPriority="high" decoding="async" />
                <small className="detail-hero__image-caption">{item.title}</small>
              </div>

              <div className="post__entry">
              {/* Основной текст из данных */}
              <p className="post__lead">{item.body}</p>

              {/* Уникальный контент для каждого блога */}
              {content.sections.map((section, index) => {
                if (section.type === 'intro' || section.type === 'text') {
                  return (
                    <div key={index} id={`section-${index}`}>
                      <h2>{section.heading}</h2>
                      <p>{section.content}</p>
                    </div>
                  );
                }

                if (section.type === 'quote') {
                  return (
                    <blockquote key={index} className="post__quote">
                      {section.text}
                    </blockquote>
                  );
                }

                if (section.type === 'list') {
                  return (
                    <div key={index} id={`section-${index}`}>
                      <h3>{section.heading}</h3>
                      <ul className="post__list">
                        {section.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                return null;
              })}
              </div>
            </div>
          </div>
        </div>
      </article>

      <RecommendationSection
        news={news.filter((n) => n.slug !== slug).slice(0, 4)}
      />
    </main>
  );
}

export default NewsDetailPage;
