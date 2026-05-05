import { useParams } from 'react-router-dom';
import AppLink from '../components/AppLink';
import RecommendationSection from '../components/RecommendationSection';

// Уникальный контент для каждой статьи базы знаний
const knowledgeContent = {
  'kak-vybrat-programmu': {
    sections: [
      {
        type: 'text',
        heading: 'Шаг 1: Определи цель',
        content: 'Перед тем как искать программу, сформулируй одну конкретную цель. Это может быть: получить опыт в новой сфере, собрать команду для проекта, выиграть грант, пополнить портфолио или подготовиться к поступлению. Чёткая цель помогает отсеять неподходящие варианты и сосредоточиться на том, что действительно важно.'
      },
      {
        type: 'text',
        heading: 'Шаг 2: Проверь дедлайны и формат',
        content: 'Отфильтруй программы по срокам подачи заявок и формату участия. Если у тебя экзамены в июне, не стоит выбирать очную программу на это время. Если нет опыта публичных выступлений, начни с онлайн-форматов или программ с небольшими группами.'
      },
      {
        type: 'list',
        heading: 'На что обратить внимание',
        items: [
          'Требования к участникам: возраст, регион, уровень подготовки',
          'Формат: онлайн, офлайн, гибридный',
          'Длительность: от одного дня до нескольких месяцев',
          'Результат: сертификат, проект, рекомендация, контакты'
        ]
      },
      {
        type: 'text',
        heading: 'Шаг 3: Оцени результат',
        content: 'После участия должен появиться конкретный результат, который можно использовать дальше. Это может быть сертификат для портфолио, готовый проект для конкурса, контакт с организацией для стажировки или рекомендация от наставника. Если программа не даёт понятного результата, подумай, стоит ли тратить на неё время.'
      }
    ]
  },
  'zayavka-na-stazhirovku': {
    sections: [
      {
        type: 'intro',
        heading: 'Структура заявки',
        content: 'Хорошая заявка на стажировку состоит из трёх частей: почему тебе интересна программа, что ты уже сделал в этой области и какой результат готов принести команде. Даже если опыта мало, можно показать учебные проекты, волонтёрские роли или личные инициативы.'
      },
      {
        type: 'video',
        heading: 'Как писать мотивационное письмо',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        caption: 'Разбор структуры мотивационного письма на примере реальных заявок'
      },
      {
        type: 'text',
        heading: 'Что писать, если опыта нет',
        content: 'Отсутствие опыта работы не значит отсутствие опыта вообще. Учебные проекты, курсовые, дипломы, участие в олимпиадах, хакатонах, волонтёрство на событиях, организация мероприятий в университете — всё это опыт. Главное — описать его через задачу, действие и результат.'
      },
      {
        type: 'list',
        heading: 'Примеры формулировок',
        items: [
          'Вместо "участвовал в хакатоне" → "разработал прототип мобильного приложения за 48 часов в команде из 4 человек"',
          'Вместо "был волонтёром" → "координировал регистрацию 200+ участников на форуме, работал с таблицами и коммуникацией"',
          'Вместо "учусь на программиста" → "изучаю Python, сделал 3 pet-проекта: бот для Telegram, парсер данных, веб-приложение на Flask"'
        ]
      },
      {
        type: 'quote',
        text: 'Заявка работает, когда видно, что ты уже начал двигаться в нужном направлении. Не жди идеального момента — покажи, что делаешь сейчас.'
      }
    ]
  },
  'portfolio-dlya-konkursa': {
    sections: [
      {
        type: 'intro',
        heading: 'Зачем нужно портфолио',
        content: 'Портфолио — это не просто список проектов, а доказательство того, что ты умеешь делать. Для конкурсов, форумов и грантов важно показать не количество, а качество: какую задачу решал, какую роль выполнял, какой результат получил.'
      },
      {
        type: 'text',
        heading: 'Структура кейса',
        content: 'Каждый проект в портфолио должен быстро отвечать на вопросы: что это было, что ты делал, за какой срок, с кем работал и что получилось. Не нужно длинных описаний — достаточно 3-5 предложений и ссылки на подтверждение (сайт, презентация, видео, статья).'
      },
      {
        type: 'list',
        heading: 'Что включить в кейс',
        items: [
          'Название проекта и краткое описание (1-2 предложения)',
          'Твоя роль: что именно ты делал',
          'Срок реализации: от идеи до результата',
          'Результат: метрики, отзывы, публикации, награды',
          'Ссылка на подтверждение: сайт, GitHub, презентация, видео'
        ]
      },
      {
        type: 'quote',
        text: 'Лучше пять сильных кейсов с понятными результатами, чем длинный список проектов без контекста.'
      },
      {
        type: 'text',
        heading: 'Как оформить портфолио',
        content: 'Можно использовать Notion, Google Sites, Tilda, Behance или GitHub Pages. Главное — чтобы было удобно читать и быстро находить нужное. Добавь фото, скриншоты, ссылки на работы. Если проект командный, укажи свою роль и вклад.'
      }
    ]
  },
  'volonterstvo-kak-opyt': {
    sections: [
      {
        type: 'intro',
        heading: 'Почему волонтёрство — это опыт',
        content: 'Волонтёрство часто недооценивают, хотя это полноценный опыт работы в команде, с дедлайнами, задачами и результатами. Регистрация участников, координация смены, медиасопровождение, логистика, работа с партнёрами — всё это навыки, которые ценятся в резюме и заявках.'
      },
      {
        type: 'video',
        heading: 'Как волонтёры описывают свой опыт',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        caption: 'Интервью с волонтёрами форумов и фестивалей о том, как они используют опыт в карьере'
      },
      {
        type: 'text',
        heading: 'Как описывать волонтёрский опыт',
        content: 'Фиксируй не только часы, но и конкретные задачи. Вместо "был волонтёром на форуме" пиши "координировал регистрацию 300 участников, работал с Google Таблицами, решал организационные вопросы, взаимодействовал с командой из 15 человек". Такой список легко превратить в резюме или рассказ для собеседования.'
      },
      {
        type: 'list',
        heading: 'Какие навыки даёт волонтёрство',
        items: [
          'Работа в команде и координация задач',
          'Коммуникация с участниками и партнёрами',
          'Управление временем и дедлайнами',
          'Решение нестандартных ситуаций',
          'Работа с документами и отчётностью',
          'Медиасопровождение и создание контента'
        ]
      },
      {
        type: 'quote',
        text: 'Волонтёрство — это не только про помощь другим, но и про развитие навыков, которые пригодятся в любой профессии.'
      },
      {
        type: 'text',
        heading: 'Как использовать опыт дальше',
        content: 'Волонтёрский опыт можно добавить в резюме, портфолио, заявку на форум или стажировку. Запрашивай рекомендательные письма от организаторов, сохраняй фото и видео с событий, фиксируй результаты. Всё это пригодится, когда будешь рассказывать о себе.'
      }
    ]
  }
};

function KnowledgeDetailPage({ knowledge, news, events, organizations }) {
  const { slug } = useParams();
  const item = knowledge.find((entry) => entry.slug === slug);

  if (!item) {
    return (
      <main className="route-page">
        <div className="inner detail-empty">
          <h1>Материал не найден</h1>
          <AppLink to="/knowledge" className="button button--dark">
            База знаний
          </AppLink>
        </div>
      </main>
    );
  }

  // Получаем уникальный контент для этой статьи
  const content = knowledgeContent[slug] || { sections: [] };

  return (
    <main className="route-page">
      <article className="detail-hero detail-hero--with-sidebar">
        <div className="inner">
          <div className="detail-hero__meta-row">
            <div className="hero-sotd__meta detail-hero__meta-left">
              <span>База знаний</span>
              <span>{item.instructor}</span>
              <strong className="budget-tag">{item.scoreLabel}</strong>
            </div>
          </div>

          <h1 className="detail-hero__title-centered">{item.title}</h1>

          <div className="detail-hero__content-wrapper">
            {/* Основной контент */}
            <div className="post__main-content">
              <div className="detail-hero__image-wrapper">
                <img src={item.image} alt={item.title} fetchPriority="high" />
                <small className="detail-hero__image-caption">{item.title}</small>
              </div>

              <div className="post__entry">
                <p className="post__lead">{item.body}</p>

                {/* Уникальный контент для каждой статьи */}
                {content.sections.map((section, index) => {
                  if (section.type === 'intro' || section.type === 'text') {
                    return (
                      <div key={index} id={`section-${index}`}>
                        <h2>{section.heading}</h2>
                        <p>{section.content}</p>
                      </div>
                    );
                  }

                  if (section.type === 'video') {
                    return (
                      <div key={index} id={`section-${index}`} className="post__video-section">
                        <h2>{section.heading}</h2>
                        <div className="post__video-wrapper">
                          <iframe
                            src={section.videoUrl}
                            title={section.heading}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                        {section.caption && (
                          <small className="post__video-caption">{section.caption}</small>
                        )}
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
        knowledge={knowledge.filter((k) => k.slug !== slug).slice(0, 4)}
      />
    </main>
  );
}

export default KnowledgeDetailPage;
