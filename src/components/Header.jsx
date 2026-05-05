import { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Search,
  Briefcase,
  BookOpen,
  Users,
  Lightbulb,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import AppLink from './AppLink';

// Mock user data - в реальном приложении это будет из контекста/стора
const mockUser = {
  isAuthenticated: true,
  displayName: 'Ду Хайхан',
  avatar: 'https://assets.awwwards.com/awards/avatar/5423/548f2d040742e.jpeg',
};

const opportunityGroups = [
  {
    id: 'career',
    label: 'Карьера',
    icon: Briefcase,
    items: [
      {
        label: 'Стажировки',
        detail: 'Первый опыт и практика',
        href: '/events?category=stazhirovki',
      },
      {
        label: 'Хакатоны',
        detail: '48 часов на прототип',
        href: '/events?category=hakatony',
      },
    ],
  },
  {
    id: 'education',
    label: 'Образование',
    icon: BookOpen,
    items: [
      {
        label: 'Олимпиады',
        detail: 'Кейсы, треки, команды',
        href: '/events?category=olimpiady',
      },
      {
        label: 'Стипендии',
        detail: 'Поддержка учебы и проектов',
        href: '/events?category=stipendii',
      },
    ],
  },
  {
    id: 'community',
    label: 'Сообщество',
    icon: Users,
    items: [
      {
        label: 'Форумы',
        detail: 'Нетворкинг и интенсивы',
        href: '/events?category=forumy',
      },
      {
        label: 'Встречи',
        detail: 'Наставники и сообщества',
        href: '/events?category=vstrechi',
      },
      {
        label: 'Волонтерство',
        detail: 'Штабы и события',
        href: '/events?category=volonterstvo',
      },
    ],
  },
  {
    id: 'development',
    label: 'Развитие',
    icon: Lightbulb,
    items: [
      {
        label: 'Конкурсы',
        detail: 'Идеи, гранты, заявки',
        href: '/events?category=konkursy',
      },
    ],
  },
];

const navItems = [
  { label: 'Возможности', href: '/events', hasArrow: true, hasMenu: true },
  { label: 'Организации', href: '/organizations' },
  { label: 'База знаний', href: '/knowledge' },
  { label: 'Блог', href: '/news' },
];

function Header() {
  const [activeGroup, setActiveGroup] = useState('career');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const profileMenuRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Проверяем, залогинен ли пользователь (проверяем, находимся ли на странице профиля)
  useEffect(() => {
    setIsLoggedIn(location.pathname === '/profile');
  }, [location.pathname]);

  // Временные данные пользователя (в реальном приложении это будет из контекста/стора)
  const userData = {
    displayName: 'Ду Хайхан',
    avatar: 'https://assets.awwwards.com/awards/avatar/5423/548f2d040742e.jpeg',
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };

    if (isMenuOpen || isProfileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.classList.remove('no-scroll');
    };
  }, [isMenuOpen, isProfileMenuOpen]);

  const handleMenuItemClick = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = (e) => {
    e.preventDefault();
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSearchInput = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleLoginClick = () => {
    navigate('/auth');
  };

  const handleRegisterClick = () => {
    navigate('/auth?mode=register');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    setIsProfileMenuOpen(false);
  };

  const handleLogout = () => {
    // В реальном приложении здесь будет логика выхода
    console.log('Logout');
    setIsProfileMenuOpen(false);
  };

  return (
    <header className="header-main" id="top">
      <div className="inner">
        <div className="header-main__container">
          <AppLink
            to="/"
            className="logo logo--wordmark"
            aria-label="Дела молодежи"
          >
            Дела молодежи
          </AppLink>

          <nav className="header-nav" aria-label="Основная навигация">
            {navItems.map((item) =>
              item.hasMenu ? (
                <div
                  key={item.label}
                  className="header-nav__item"
                  ref={menuRef}
                >
                  <button
                    onClick={toggleMenu}
                    className="header-nav__link header-nav__button"
                  >
                    <span>{item.label}</span>
                    {item.hasArrow && (
                      <ChevronDown size={14} strokeWidth={2.2} />
                    )}
                  </button>
                  {isMenuOpen && (
                    <>
                      <div
                        className="header-mega-overlay"
                        onClick={() => setIsMenuOpen(false)}
                      />
                      <div className="header-mega">
                        <div className="inner">
                          <div className="header-mega__container">
                            <nav className="header-mega__sidebar">
                              {opportunityGroups.map((group) => {
                                const IconComponent = group.icon;
                                return (
                                  <button
                                    key={group.id}
                                    className={`header-mega__group ${activeGroup === group.id ? 'active' : ''}`}
                                    onMouseEnter={() =>
                                      setActiveGroup(group.id)
                                    }
                                  >
                                    <IconComponent size={14} />
                                    <span>{group.label}</span>
                                  </button>
                                );
                              })}
                            </nav>
                            <div className="header-mega__content">
                              {opportunityGroups
                                .find((g) => g.id === activeGroup)
                                ?.items.map((item) => (
                                  <AppLink
                                    key={item.label}
                                    to={item.href}
                                    className="header-mega__link"
                                    onClick={handleMenuItemClick}
                                  >
                                    <span>{item.label}</span>
                                    <small>{item.detail}</small>
                                  </AppLink>
                                ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <AppLink
                  key={item.label}
                  to={item.href}
                  className="header-nav__link"
                >
                  <span>{item.label}</span>
                </AppLink>
              )
            )}
          </nav>

          <form
            onSubmit={handleSearch}
            className="header-search"
            aria-label="Поиск по возможностям"
          >
            <Search size={18} strokeWidth={1.8} />
            <input
              type="text"
              placeholder="Поиск по программам"
              value={searchQuery}
              onChange={handleSearchInput}
            />
          </form>

          <div className="header-actions">
            {!isLoggedIn ? (
              <>
                <button onClick={handleLoginClick} className="header-actions__text">
                  Войти
                </button>
                <button onClick={handleRegisterClick} className="header-actions__text">
                  Регистрация
                </button>
              </>
            ) : (
              <button onClick={handleProfileClick} className="header-profile">
                <img 
                  src={userData.avatar} 
                  alt={userData.displayName}
                  className="header-profile__avatar"
                />
                <span className="header-profile__name">{userData.displayName}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
