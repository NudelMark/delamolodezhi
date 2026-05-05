import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import InterestsSelector from '../components/InterestsSelector';
import AuthFloatingMenu from '../components/AuthFloatingMenu';

const AUTH_MODES = {
  LOGIN: 'login',
  REGISTER: 'register',
  RESET: 'reset'
};

const REGISTER_STEPS = {
  CREDENTIALS: 0,
  NAME: 1,
  PERSONAL: 2,
  INTERESTS: 3
};

const REGISTER_PROGRESS_STEPS = [
  { id: REGISTER_STEPS.CREDENTIALS, label: 'Контакт' },
  { id: REGISTER_STEPS.NAME, label: 'Имя' },
  { id: REGISTER_STEPS.PERSONAL, label: 'Данные' },
  { id: REGISTER_STEPS.INTERESTS, label: 'Интересы' }
];

const SOCIAL_AUTH_OPTIONS = [
  {
    id: 'vk',
    label: 'VK',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.15 14.44h-1.39c-.46 0-.6-.37-1.42-1.19-.72-.69-1.04-.78-1.22-.78-.25 0-.32.07-.32.41v1.08c0 .29-.09.46-1.45.46-1.62 0-3.42-.98-4.69-2.81-1.89-2.66-2.41-4.66-2.41-5.07 0-.18.07-.35.41-.35h1.39c.31 0 .42.14.54.47.59 1.73 1.59 3.25 2 3.25.15 0 .22-.07.22-.46v-1.77c-.05-.98-.58-1.06-.58-1.41 0-.15.12-.29.32-.29h2.18c.26 0 .36.14.36.44v2.39c0 .26.12.36.19.36.15 0 .27-.1.54-.37 1.04-1.17 1.79-2.97 1.79-2.97.1-.21.24-.35.55-.35h1.39c.34 0 .42.17.34.44-.14.69-1.46 2.74-1.46 2.74-.12.2-.17.29 0 .52.12.17.51.5.77.8.48.54.85.99 1.01 1.3.16.31.08.47-.23.47z"/>
      </svg>
    )
  },
  {
    id: 'telegram',
    label: 'Telegram',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
      </svg>
    )
  },
  {
    id: 'ok',
    label: 'OK',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5zm0 12c-2.03 0-3.93-.7-5.42-1.88.54-.92 2.42-1.62 4.42-1.62.08 0 .16 0 .24.01.4.09.81.14 1.24.14s.84-.05 1.24-.14c.08-.01.16-.01.24-.01 2 0 3.88.7 4.42 1.62-1.49 1.18-3.39 1.88-5.42 1.88zm0-7c-.83 0-1.5-.67-1.5-1.5S11.17 8.5 12 8.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      </svg>
    )
  }
];

function AuthPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [mode, setMode] = useState(() => {
    const rawMode = searchParams.get('mode');
    return rawMode === AUTH_MODES.REGISTER ? AUTH_MODES.REGISTER : AUTH_MODES.LOGIN;
  });
  
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('2000-01-01');
  const [gender, setGender] = useState('male');
  const [registerStep, setRegisterStep] = useState(REGISTER_STEPS.CREDENTIALS);
  const [registerStepDirection, setRegisterStepDirection] = useState('forward');
  const [selectedInterests, setSelectedInterests] = useState([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [infoText, setInfoText] = useState('');

  const isRegisterMode = mode === AUTH_MODES.REGISTER;
  const isLoginMode = mode === AUTH_MODES.LOGIN;
  const totalSteps = REGISTER_PROGRESS_STEPS.length;
  const progress = isRegisterMode ? ((registerStep + 1) / totalSteps) * 100 : 100;

  // Доступные интересы
  const availableInterests = [
    { id: 1, name: 'Спорт', color: '#FF6B6B' },
    { id: 2, name: 'Музыка', color: '#4ECDC4' },
    { id: 3, name: 'Искусство', color: '#FFE66D' },
    { id: 4, name: 'Технологии', color: '#95E1D3' },
    { id: 5, name: 'Наука', color: '#A8E6CF' },
    { id: 6, name: 'Путешествия', color: '#FFD3B6' },
    { id: 7, name: 'Кино', color: '#FFAAA5' },
    { id: 8, name: 'Книги', color: '#FF8B94' },
    { id: 9, name: 'Фотография', color: '#C7CEEA' },
    { id: 10, name: 'Кулинария', color: '#FFDAC1' },
    { id: 11, name: 'Мода', color: '#B5EAD7' },
    { id: 12, name: 'Игры', color: '#E2F0CB' }
  ];

  useEffect(() => {
    const rawMode = searchParams.get('mode');
    setMode(rawMode === AUTH_MODES.REGISTER ? AUTH_MODES.REGISTER : AUTH_MODES.LOGIN);
  }, [searchParams]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrorText('');
    setInfoText('');
    setRegisterStep(REGISTER_STEPS.CREDENTIALS);
    setRegisterStepDirection('forward');
    
    const nextParams = new URLSearchParams(searchParams);
    if (nextMode === AUTH_MODES.REGISTER) {
      nextParams.set('mode', AUTH_MODES.REGISTER);
    } else {
      nextParams.delete('mode');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const moveRegisterStep = (nextStep) => {
    const clampedStep = Math.min(
      REGISTER_STEPS.INTERESTS,
      Math.max(REGISTER_STEPS.CREDENTIALS, nextStep)
    );

    setRegisterStepDirection(clampedStep < registerStep ? 'backward' : 'forward');
    setRegisterStep(clampedStep);
  };

  const handleBackStep = () => {
    setErrorText('');
    setInfoText('');
    if (isRegisterMode) {
      moveRegisterStep(registerStep - 1);
    }
  };

  const validateRegisterStep = () => {
    const cleanIdentifier = identifier.trim();

    if (registerStep === REGISTER_STEPS.CREDENTIALS) {
      if (!cleanIdentifier) {
        setErrorText('Укажите email или номер телефона.');
        return false;
      }
      if (!password.trim()) {
        setErrorText('Укажите пароль.');
        return false;
      }
      if (password.length < 6) {
        setErrorText('Пароль должен быть не короче 6 символов.');
        return false;
      }
      return true;
    }

    if (registerStep === REGISTER_STEPS.NAME) {
      if (!firstName.trim()) {
        setErrorText('Укажите имя.');
        return false;
      }
      if (!lastName.trim()) {
        setErrorText('Укажите фамилию.');
        return false;
      }
      return true;
    }

    if (registerStep === REGISTER_STEPS.PERSONAL) {
      if (!birthDate) {
        setErrorText('Укажите дату рождения.');
        return false;
      }
      if (gender !== 'male' && gender !== 'female') {
        setErrorText('Выберите пол.');
        return false;
      }
      return true;
    }

    if (registerStep === REGISTER_STEPS.INTERESTS) {
      if (selectedInterests.length === 0) {
        setErrorText('Выберите хотя бы один интерес.');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleSocialAuth = (providerId) => {
    setInfoText(`Вход через ${providerId} скоро будет доступен.`);
  };

  const toggleInterest = (interestId) => {
    setSelectedInterests((current) => {
      if (current.includes(interestId)) {
        return current.filter((id) => id !== interestId);
      }
      return [...current, interestId];
    });
  };

  const handleContinue = async (event) => {
    event.preventDefault();
    setErrorText('');
    setInfoText('');

    const cleanIdentifier = identifier.trim();

    if (isLoginMode) {
      if (!cleanIdentifier) {
        setErrorText('Укажите email или номер телефона.');
        return;
      }
      if (!password.trim()) {
        setErrorText('Укажите пароль.');
        return;
      }

      try {
        setIsSubmitting(true);
        // Здесь будет логика авторизации
        console.log('Login:', { identifier: cleanIdentifier, password });
        await new Promise(resolve => setTimeout(resolve, 1000));
        navigate('/profile', { replace: true });
      } catch (error) {
        setErrorText(error?.message || 'Не удалось выполнить вход.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!validateRegisterStep()) {
      return;
    }

    if (registerStep < REGISTER_STEPS.INTERESTS) {
      moveRegisterStep(registerStep + 1);
      return;
    }

    try {
      setIsSubmitting(true);
      // Здесь будет логика регистрации
      console.log('Register:', {
        identifier: cleanIdentifier,
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        birthDate,
        gender,
        interests: selectedInterests
      });
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/profile', { replace: true });
    } catch (error) {
      setErrorText(error?.message || 'Не удалось завершить регистрацию.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mainButtonText = isSubmitting
    ? 'Подождите...'
    : isRegisterMode
      ? registerStep === REGISTER_STEPS.INTERESTS
        ? 'Создать аккаунт'
        : 'Продолжить'
      : 'Продолжить';

  const showAuxiliaryAuth = isLoginMode || (isRegisterMode && registerStep === REGISTER_STEPS.CREDENTIALS);
  const canGoBackRegisterStep = isRegisterMode && registerStep > REGISTER_STEPS.CREDENTIALS;
  const registerStepClass = registerStepDirection === 'backward' 
    ? 'auth-login-step-switcher--backward' 
    : 'auth-login-step-switcher--forward';

  return (
    <main className={`auth-login-page ${isRegisterMode && registerStep === REGISTER_STEPS.INTERESTS ? 'auth-login-page--fullscreen' : ''}`}>
      {/* Progress bar вверху */}
      {isRegisterMode && (
        <div className="auth-top-progress">
          <div className="auth-top-progress__bar" style={{ width: `${progress}%` }}></div>
          <div className="auth-top-progress__text">{Math.round(progress)}%</div>
        </div>
      )}

      {/* Логотип слева вверху на всех этапах */}
      <div className="auth-fixed-logo">
        <Link to="/" className="auth-fixed-logo__link">
          Дела молодежи
        </Link>
      </div>

      <header className="auth-page-header-simple" style={{ display: 'none' }}>
        <div className="inner">
          <Link to="/" className="auth-page-logo">
            Дела молодежи
          </Link>
        </div>
      </header>

      <div className={`auth-login-panel ${isRegisterMode && registerStep === REGISTER_STEPS.INTERESTS ? 'auth-login-panel--fullscreen' : ''}`}>
        {isRegisterMode && registerStep !== REGISTER_STEPS.INTERESTS && (
          <div className="auth-login-header">
            <h1>Создать учетную запись</h1>
          </div>
        )}

        {!isRegisterMode && (
          <div className="auth-login-header">
            <h1>С возвращением</h1>
          </div>
        )}

        {isRegisterMode && registerStep !== REGISTER_STEPS.INTERESTS && (
          <div className="auth-login-progress-wrap" style={{ display: 'none' }}>
            <div
              className="auth-login-progress"
              style={{ gridTemplateColumns: `repeat(${REGISTER_PROGRESS_STEPS.length}, minmax(0, 1fr))` }}
            >
              {REGISTER_PROGRESS_STEPS.map((step, index) => {
                const isDone = index < registerStep;
                const isActive = index === registerStep;

                return (
                  <div
                    key={step.id}
                    className={`auth-login-progress__segment ${isDone ? 'auth-login-progress__segment--done' : ''} ${isActive ? 'auth-login-progress__segment--active' : ''}`}
                  />
                );
              })}
            </div>
          </div>
        )}

        <form className="auth-login-form" onSubmit={handleContinue}>
          {isLoginMode && (
            <>
              <div className="auth-login-input-wrap">
                <input
                  type="text"
                  name="email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Email или телефон"
                  autoComplete="username"
                  className="auth-login-input"
                />
              </div>

              <div className="auth-login-input-wrap">
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Пароль"
                  autoComplete="current-password"
                  className="auth-login-input"
                />
              </div>
            </>
          )}

          {isRegisterMode && (
            <div
              key={`register-step-${registerStep}`}
              className={`auth-login-step-switcher ${registerStepClass}`}
            >
              {registerStep === REGISTER_STEPS.CREDENTIALS && (
                <>
                  <div className="auth-login-input-wrap">
                    <input
                      type="text"
                      name="email"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Email или телефон"
                      autoComplete="username"
                      className="auth-login-input"
                    />
                  </div>
                  <div className="auth-login-input-wrap">
                    <input
                      type="password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Пароль"
                      autoComplete="new-password"
                      className="auth-login-input"
                    />
                  </div>
                </>
              )}

              {registerStep === REGISTER_STEPS.NAME && (
                <>
                  <div className="auth-login-input-wrap">
                    <input
                      type="text"
                      name="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Имя"
                      className="auth-login-input"
                    />
                  </div>
                  <div className="auth-login-input-wrap">
                    <input
                      type="text"
                      name="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Фамилия"
                      className="auth-login-input"
                    />
                  </div>
                </>
              )}

              {registerStep === REGISTER_STEPS.PERSONAL && (
                <div className="auth-login-personal-step">
                  <div className="auth-login-input-wrap">
                    <input
                      type="date"
                      name="birthDate"
                      value={birthDate}
                      onChange={(e) => setBirthDate(e.target.value)}
                      className="auth-login-input"
                    />
                  </div>
                  <div className="auth-login-gender">
                    <button
                      type="button"
                      className={`auth-login-gender__btn ${gender === 'male' ? 'auth-login-gender__btn--active' : ''}`}
                      onClick={() => setGender('male')}
                    >
                      Мужской
                    </button>
                    <button
                      type="button"
                      className={`auth-login-gender__btn ${gender === 'female' ? 'auth-login-gender__btn--active' : ''}`}
                      onClick={() => setGender('female')}
                    >
                      Женский
                    </button>
                  </div>
                </div>
              )}

              {registerStep === REGISTER_STEPS.INTERESTS && (
                <div className="auth-login-interests-step auth-login-interests-step--fullwidth">
                  <InterestsSelector 
                    onComplete={(interests) => {
                      setSelectedInterests(interests);
                      // Автоматически отправляем форму после выбора
                      setTimeout(() => {
                        const form = document.querySelector('.auth-login-form');
                        if (form) {
                          form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                        }
                      }, 100);
                    }}
                    onBack={handleBackStep}
                    minSelection={3}
                    isSubmitting={isSubmitting}
                  />
                </div>
              )}
            </div>
          )}

          <div className="auth-login-actions" style={{ display: 'none' }}>
            {canGoBackRegisterStep && registerStep !== REGISTER_STEPS.INTERESTS && (
              <button 
                className="auth-login-back-step" 
                type="button" 
                onClick={handleBackStep} 
                disabled={isSubmitting}
              >
                Вернуться к предыдущему шагу
              </button>
            )}

            {registerStep !== REGISTER_STEPS.INTERESTS && (
              <button 
                className="auth-login-continue" 
                type="submit" 
                disabled={isSubmitting}
              >
                {mainButtonText}
              </button>
            )}
          </div>

          {showAuxiliaryAuth && (
            <p className="auth-login-register-text">
              {isRegisterMode ? 'У вас уже есть учетная запись?' : 'У вас нет учетной записи?'}{' '}
              <button
                type="button"
                className="auth-login-register-link auth-login-register-link--btn"
                onClick={() => switchMode(isRegisterMode ? AUTH_MODES.LOGIN : AUTH_MODES.REGISTER)}
              >
                {isRegisterMode ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </p>
          )}

          {showAuxiliaryAuth && (
            <div className="auth-login-divider">
              <span>или</span>
            </div>
          )}

          {showAuxiliaryAuth && (
            <div className="auth-login-provider-list">
              {SOCIAL_AUTH_OPTIONS.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  className="auth-login-provider"
                  onClick={() => handleSocialAuth(provider.label)}
                  disabled={isSubmitting}
                >
                  <span className="auth-login-provider__icon">
                    {provider.icon}
                  </span>
                  Продолжить с {provider.label}
                </button>
              ))}
            </div>
          )}

          {(infoText || errorText) && (
            <p className={`auth-login-message ${errorText ? 'auth-login-message--error' : ''}`}>
              {errorText || infoText}
            </p>
          )}
        </form>
      </div>

      <AuthFloatingMenu
        mode={mode}
        currentStep={registerStep}
        totalSteps={totalSteps}
        onPrev={handleBackStep}
        onNext={() => {
          if (registerStep < REGISTER_STEPS.INTERESTS) {
            moveRegisterStep(registerStep + 1);
          }
        }}
        onSubmit={handleContinue}
        canGoNext={true}
      />
    </main>
  );
}

export default AuthPage;
