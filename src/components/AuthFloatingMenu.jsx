import { ArrowLeft, ArrowRight } from 'lucide-react';
import AppLink from './AppLink';

const AuthFloatingMenu = ({ 
  mode = 'login', // 'login' или 'register'
  currentStep = 0,
  totalSteps = 4,
  onPrev,
  onNext,
  onSubmit,
  canGoNext = true
}) => {
  const isLogin = mode === 'login';
  const isFirstStep = currentStep === 0; // Первый шаг это 0 (25%)
  const isLastStep = currentStep === 3; // Последний шаг это 3 (100%)

  const handleNext = () => {
    if (isLastStep) {
      onSubmit?.();
    } else {
      onNext?.();
    }
  };

  return (
    <div className="auth-floating-menu-full">
      <div className="auth-floating-menu-full__inner">
        <AppLink
          to="/"
          className="auth-floating-menu-full__logo"
          aria-label="Дела молодежи"
        >
          ДМ
        </AppLink>
        
        <nav className="auth-floating-menu-full__nav" aria-label="Навигация по регистрации">
          {isLogin ? (
            // Для входа показываем кнопки в другом порядке
            <>
              <AppLink to="/" className="auth-floating-menu-full__back">
                На главную
              </AppLink>
              <button 
                type="button"
                onClick={onSubmit}
                className="auth-floating-menu-full__button auth-floating-menu-full__button--primary"
              >
                Войти
              </button>
            </>
          ) : (
            // Для регистрации показываем навигацию по шагам
            <div className="auth-floating-menu-full__controls">
              {!isFirstStep && (
                <button 
                  type="button"
                  onClick={onPrev}
                  className="auth-floating-menu-full__button auth-floating-menu-full__button--secondary"
                >
                  <ArrowLeft size={20} strokeWidth={1.8} />
                  <span>Назад</span>
                </button>
              )}
              
              <button 
                type="button"
                onClick={handleNext}
                disabled={!canGoNext}
                className="auth-floating-menu-full__button auth-floating-menu-full__button--primary"
              >
                <span>{isLastStep ? 'Зарегистрироваться' : 'Далее'}</span>
                {!isLastStep && <ArrowRight size={20} strokeWidth={1.8} />}
              </button>
            </div>
          )}
        </nav>
        
        {!isLogin && (
          <AppLink to="/" className="auth-floating-menu-full__back">
            На главную
          </AppLink>
        )}
      </div>
    </div>
  );
};

export default AuthFloatingMenu;
