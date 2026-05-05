import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AppLink from './AppLink';

const defaultItems = [
  { label: 'Возможности', href: '/#nominees' },
  { label: 'База', href: '/knowledge' },
  { label: 'Организации', href: '/#directory' },
  { label: 'Блог', href: '/news' },
];

function FloatingMenu({ 
  onRegisterClick,
  // Auth props
  authMode,
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onSubmit,
  canGoNext = true,
  // Profile props
  activeTab,
  onTabChange
}) {
  const location = useLocation();
  
  // Проверяем, находимся ли мы на странице деталей новости
  const isNewsDetailPage = location.pathname.startsWith('/news/');
  // Проверяем, находимся ли мы на странице деталей базы знаний
  const isKnowledgeDetailPage = location.pathname.startsWith('/knowledge/');
  // Проверяем, находимся ли мы на странице деталей события
  const isEventDetailPage = location.pathname.startsWith('/events/') && location.pathname !== '/events';
  // Проверяем, находимся ли мы на странице авторизации
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/auth';
  // Проверяем, находимся ли мы на странице профиля
  const isProfilePage = location.pathname === '/profile';

  // Если это страница авторизации, показываем auth floating menu
  if (isAuthPage && authMode) {
    const isLogin = authMode === 'login';
    const isFirstStep = currentStep === 1;
    const isLastStep = currentStep === totalSteps;

    const handleNext = () => {
      if (isLastStep) {
        onSubmit?.();
      } else {
        onNext?.();
      }
    };

    return (
      <div className="auth-floating-menu">
        <div className="auth-floating-menu__container">
          {isLogin ? (
            // Для входа показываем только кнопку "Войти"
            <button 
              type="button"
              onClick={onSubmit}
              className="auth-floating-menu__button auth-floating-menu__button--primary"
            >
              Войти
            </button>
          ) : (
            // Для регистрации показываем навигацию по шагам
            <>
              {!isFirstStep && (
                <button 
                  type="button"
                  onClick={onPrev}
                  className="auth-floating-menu__button auth-floating-menu__button--secondary"
                >
                  <ArrowLeft size={20} strokeWidth={1.8} />
                  <span>Назад</span>
                </button>
              )}
              
              <button 
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                className="auth-floating-menu__button auth-floating-menu__button--primary"
                style={{ flex: isFirstStep ? 1 : 'initial' }}
              >
                <span>{isLastStep ? 'Зарегистрироваться' : 'Далее'}</span>
                {!isLastStep && <ArrowRight size={20} strokeWidth={1.8} />}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Обычное floating menu для остальных страниц
  return (
    <div className="floating-menu">
      <div className="floating-menu__inner">
        <AppLink
          to="/"
          className="floating-menu__logo"
          aria-label="Дела молодежи"
        >
          ДМ
        </AppLink>
        
        {isNewsDetailPage ? (
          <nav className="floating-menu__nav" aria-label="Навигация">
            <AppLink to="/news">← Вернуться к новостям</AppLink>
          </nav>
        ) : isKnowledgeDetailPage ? (
          <nav className="floating-menu__nav" aria-label="Навигация">
            <AppLink to="/knowledge">← Вернуться к базе знаний</AppLink>
          </nav>
        ) : isEventDetailPage ? (
          <nav className="floating-menu__nav floating-menu__nav--event" aria-label="Навигация">
            <AppLink to="/events" className="floating-menu__back">
              ← Вернуться к событиям
            </AppLink>
            <button 
              className="floating-menu__bookmark" 
              aria-label="Добавить в закладки"
              title="Добавить в закладки"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 2C4.44772 2 4 2.44772 4 3V18L10 14L16 18V3C16 2.44772 15.5523 2 15 2H5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button 
              className="floating-menu__register"
              onClick={onRegisterClick}
            >
              Зарегистироваться
            </button>
          </nav>
        ) : isProfilePage ? (
          <nav className="floating-menu__nav floating-menu__nav--profile" aria-label="Навигация профиля">
            <button 
              className={`floating-menu__tab ${activeTab === 'info' ? 'floating-menu__tab--active' : ''}`}
              onClick={() => onTabChange?.('info')}
            >
              Личная информация
            </button>
            <button 
              className={`floating-menu__tab ${activeTab === 'applications' ? 'floating-menu__tab--active' : ''}`}
              onClick={() => onTabChange?.('applications')}
            >
              Мои заявки
            </button>
            <button 
              className={`floating-menu__tab ${activeTab === 'achievements' ? 'floating-menu__tab--active' : ''}`}
              onClick={() => onTabChange?.('achievements')}
            >
              Достижения
            </button>
            <button 
              className={`floating-menu__tab ${activeTab === 'settings' ? 'floating-menu__tab--active' : ''}`}
              onClick={() => onTabChange?.('settings')}
            >
              Настройки
            </button>
          </nav>
        ) : (
          <nav className="floating-menu__nav" aria-label="Навигация по разделам">
            {defaultItems.map((item) => (
              <AppLink key={item.label} to={item.href}>
                {item.label}
              </AppLink>
            ))}
          </nav>
        )}
        
        {!isEventDetailPage && !isProfilePage && (
          <AppLink to="/events" className="floating-menu__cta">
            Все события
          </AppLink>
        )}
      </div>
    </div>
  );
}

export default FloatingMenu;
