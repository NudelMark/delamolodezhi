import { useState, useMemo } from 'react';
import './InterestsSelector.css';

const InterestsSelector = ({ onComplete, onBack, minSelection = 3, isSubmitting = false }) => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const interests = [
    {
      id: 0,
      name: 'Чебурашка',
      meta: '2022, Комедия',
      image: 'https://img18.rl0.ru/afisha/e1x1q85i/s.afisha.ru/mediastorage/3e/c0/aa2c8d49db664f869da875b0c03e.jpg',
      type: 'rectangle'
    },
    {
      id: 1,
      name: 'Кино',
      image: '/img/common/quiz/cinema.svg',
      type: 'circle'
    },
    {
      id: 2,
      name: 'Мастер и Маргарита',
      meta: '2023, Фэнтези',
      image: 'https://img18.rl0.ru/afisha/e1x1q85i/s2.afisha.ru/mediastorage/6a/62/b92cd35af0ae484f96ad0083626a.jpg',
      type: 'rectangle'
    },
    {
      id: 3,
      name: 'Холоп',
      meta: '2019, Комедия',
      image: 'https://img14.rl0.ru/afisha/e1x1q85i/s2.afisha.ru/mediastorage/4b/5b/df52f973d28644e78d3fdf415b4b.jpg',
      type: 'rectangle'
    },
    {
      id: 4,
      name: 'Комедия',
      image: '/img/common/quiz/comedies.svg',
      type: 'circle'
    },
    {
      id: 5,
      name: 'Мальчик и птица',
      meta: '2023, Мультфильм',
      image: 'https://img-ng.rl0.ru/afisha/e1x1q85i/s2.afisha.ru/mediastorage/68/94/7e477d0db7d041239d33f4da9468.jpeg',
      type: 'rectangle'
    },
    {
      id: 6,
      name: 'Концерт',
      image: '/img/common/quiz/concert.svg',
      type: 'circle'
    },
    {
      id: 7,
      name: 'Джон Уик',
      meta: '2014, Боевик',
      image: 'https://img12.rl0.ru/afisha/e1x1q85i/s3.afisha.ru/mediastorage/13/f5/2a1d368b5a3842d2a2e36572f513.jpg',
      type: 'rectangle'
    },
    {
      id: 8,
      name: 'Стендап по-Женски',
      meta: 'Юмор, Стендап',
      image: 'https://img12.rl0.ru/afisha/e1x1q85i/s2.afisha.ru/mediastorage/a4/3f/ddd856d7bb574beb9e1d84133fa4.jpg',
      type: 'rectangle'
    },
    {
      id: 9,
      name: 'Приключение',
      image: '/img/common/quiz/adventure.svg',
      type: 'circle'
    },
    {
      id: 10,
      name: 'Вивальди. Времена Года',
      meta: 'Классика',
      image: 'https://img14.rl0.ru/afisha/e1x1q85i/s1.afisha.ru/mediastorage/9f/a4/33a10afdcb6b4094a684987aa49f.jpg',
      type: 'rectangle'
    },
    {
      id: 11,
      name: 'Спектакли',
      image: '/img/common/quiz/performance.svg',
      type: 'circle'
    },
    {
      id: 12,
      name: 'Пикник Афиши x Сбер 2025',
      meta: 'Поп, Рок',
      image: 'https://img14.rl0.ru/afisha/e1x1q85i/s5.afisha.ru/mediastorage/73/15/1b0e2d5f1c1544fda74eac831573.jpg',
      type: 'rectangle'
    },
    {
      id: 13,
      name: 'Щелкунчик',
      meta: 'Балет, Детский',
      image: 'https://img12.rl0.ru/afisha/e1x1q85i/s.afisha.ru/mediastorage/22/81/3417b22999c349d785cd27f58122.jpg',
      type: 'rectangle'
    },
    {
      id: 14,
      name: 'Юрий Борисов',
      image: 'https://img16.rl0.ru/afisha/e1x1q85i/s2.afisha.ru/mediastorage/9b/f0/a1c4188651cc4dcdae0eafcbf09b.jpeg',
      type: 'circle'
    },
    {
      id: 15,
      name: 'Идеальный муж',
      meta: 'Драматический',
      image: 'https://img-ng.rl0.ru/afisha/e1x1q85i/s5.afisha.ru/mediastorage/f1/cb/b6239c8d9f6c4e66ac63e258cbf1.jpg',
      type: 'rectangle'
    },
    {
      id: 16,
      name: 'Каренина',
      meta: 'Премьеры, Драматический',
      image: 'https://img19.rl0.ru/afisha/e1x1q85i/s1.afisha.ru/mediastorage/85/79/ed5be874d43049ad922b3af07985.jpg',
      type: 'rectangle'
    },
    {
      id: 17,
      name: 'Великий уравнитель',
      meta: '2014, Боевик',
      image: 'https://img12.rl0.ru/afisha/e1x1q85i/s3.afisha.ru/mediastorage/9c/69/02d8a8e0bc3f4808b22b8258699c.jpg',
      type: 'rectangle'
    },
    {
      id: 18,
      name: 'Драма',
      image: '/img/common/quiz/drama.svg',
      type: 'circle'
    },
    {
      id: 19,
      name: 'Батя-2. Дед',
      meta: '2025, Комедия',
      image: 'https://img14.rl0.ru/afisha/e1x1q85i/s4.afisha.ru/mediastorage/e4/ad/d2a02fa7441c43668172cd40ade4.jpg',
      type: 'rectangle'
    },
    {
      id: 20,
      name: 'Беспринципные в деревне',
      meta: '2023, Комедия',
      image: 'https://img13.rl0.ru/afisha/e1x1q85i/s5.afisha.ru/mediastorage/77/57/e52cc5bdd23a49578029524d5777.jpg',
      type: 'rectangle'
    }
  ];

  const handleToggleInterest = (id) => {
    setSelectedInterests(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleComplete = () => {
    if (selectedInterests.length >= minSelection && onComplete) {
      onComplete(selectedInterests);
    }
  };

  const isSelected = (id) => selectedInterests.includes(id);
  const canComplete = selectedInterests.length >= minSelection;

  // Фильтрация интересов по поисковому запросу
  const filteredInterests = useMemo(() => {
    if (!searchQuery.trim()) {
      return interests;
    }
    const query = searchQuery.toLowerCase();
    return interests.filter(interest => 
      interest.name.toLowerCase().includes(query) ||
      (interest.meta && interest.meta.toLowerCase().includes(query))
    );
  }, [searchQuery, interests]);

  // Разделяем на выбранные и невыбранные
  const selectedItems = filteredInterests.filter(interest => isSelected(interest.id));
  const unselectedItems = filteredInterests.filter(interest => !isSelected(interest.id));
  const displayedInterests = [...selectedItems, ...unselectedItems];

  return (
    <div className="interests-selector">
      {/* Логотип слева */}
      <div className="interests-selector__logo">
        <a href="/" className="interests-selector__logo-link">
          Дела молодежи
        </a>
      </div>

      {/* Скроллируемый контент */}
      <div className="interests-selector__content">
        {/* Заголовок (скроллится вместе с контентом) */}
        <div className="interests-selector__header">
          <h2 className="interests-selector__title">Выберите, что вам интересно</h2>
          <p className="interests-selector__subtitle">
            Минимум {minSelection} лайка. Больше отмечаете — точнее рекомендации
          </p>
        </div>

        {/* Сетка карточек */}
        <div className="interests-selector__grid">
          {displayedInterests.length > 0 ? (
            displayedInterests.map((interest) => (
          <div
            key={interest.id}
            className={`interest-item ${isSelected(interest.id) ? 'interest-item--selected' : ''}`}
            onClick={() => handleToggleInterest(interest.id)}
            data-type={interest.type}
          >
            <div className="interest-item__image-wrapper">
              <div className={`interest-item__image-container ${interest.type === 'circle' ? 'interest-item__image-container--circle' : ''}`}>
                <img
                  src={interest.image}
                  alt={interest.name}
                  className="interest-item__image"
                  loading="lazy"
                />
                <div className="interest-item__overlay">
                  <svg className="interest-item__heart" width="66" height="66" viewBox="0 0 66 66">
                    <path
                      d="M33 55L28.5 51C15 39 6 31 6 21C6 13.5 11.5 8 19 8C23 8 27 10 29.5 13C32 10 36 8 40 8C47.5 8 53 13.5 53 21C53 31 44 39 30.5 51L33 55Z"
                      fill="white"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
            </div>
            <div className="interest-item__name">{interest.name}</div>
            {interest.meta && (
              <div className="interest-item__meta">{interest.meta}</div>
            )}
          </div>
            ))
          ) : (
            <div className="interests-selector__no-results">
              <p>Ничего не найдено по запросу "{searchQuery}"</p>
              <button 
                className="interests-selector__clear-search"
                onClick={() => setSearchQuery('')}
              >
                Очистить поиск
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterestsSelector;
