import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';
import AppLink from '../components/AppLink';
import AuthFloatingMenu from '../components/AuthFloatingMenu';

const LoginPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Login fields
    email: '',
    password: '',
    rememberMe: false,
    // Register fields
    name: '',
    phone: '',
  });

  // Этапы регистрации: 1 - Личные данные, 2 - Контакты, 3 - Пароль
  const totalSteps = 3;
  
  // Прогресс для входа: считаем заполненность полей
  const getLoginProgress = () => {
    let filled = 0;
    if (formData.email) filled += 50;
    if (formData.password) filled += 50;
    return filled;
  };
  
  const progress = activeTab === 'register' 
    ? (currentStep / totalSteps) * 100 
    : getLoginProgress();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit(e);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'login') {
      console.log('Login submitted:', formData);
      // Здесь будет логика авторизации
    } else {
      console.log('Register submitted:', formData);
      // Здесь будет логика регистрации
    }
  };

  const handleFloatingSubmit = () => {
    if (activeTab === 'login') {
      handleSubmit({ preventDefault: () => {} });
    } else {
      handleNextStep({ preventDefault: () => {} });
    }
  };

  const handleSocialAuth = (provider) => {
    console.log('Auth with:', provider);
    // Здесь будет логика OAuth
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentStep(1); // Сброс шага при смене таба
  };

  return (
    <div className="auth-page">
      <div className="auth-progress-bar">
        <div className="auth-progress-bar__fill" style={{ width: `${progress}%` }}></div>
        <div className="auth-progress-bar__text">{Math.round(progress)}%</div>
      </div>

      <header className="auth-page-header-simple">
        <div className="inner">
          <AppLink to="/" className="auth-page-logo">
            Дела молодежи
          </AppLink>
        </div>
      </header>

      <div className="auth-page-content">
        <div className="auth-page-wrapper">
          <div className="auth-page-tabs">
            <button
              className={`auth-page-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => handleTabChange('login')}
            >
              Вход
            </button>
            <button
              className={`auth-page-tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => handleTabChange('register')}
            >
              Регистрация
            </button>
          </div>

          <div className="auth-page-header">
            <h1 className="auth-page-title">
              {activeTab === 'login' ? 'Войти в аккаунт' : `Шаг ${currentStep} из ${totalSteps}`}
            </h1>
            <p className="auth-page-subtitle">
              {activeTab === 'login' 
                ? 'Получите доступ к возможностям для молодежи'
                : currentStep === 1 
                  ? 'Расскажите о себе'
                  : currentStep === 2
                    ? 'Как с вами связаться?'
                    : 'Придумайте надежный пароль'}
            </p>
          </div>

          <form onSubmit={activeTab === 'login' ? handleSubmit : handleNextStep} className="auth-page-form">
            {activeTab === 'login' ? (
              <>
                <div className="auth-page-social-buttons">
                  <button
                    type="button"
                    className="auth-page-social-btn"
                    onClick={() => handleSocialAuth('telegram')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                    </svg>
                    Продолжить с Telegram
                  </button>

                  <button
                    type="button"
                    className="auth-page-social-btn"
                    onClick={() => handleSocialAuth('vk')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.15 14.44h-1.39c-.46 0-.6-.37-1.42-1.19-.72-.69-1.04-.78-1.22-.78-.25 0-.32.07-.32.41v1.08c0 .29-.09.46-1.45.46-1.62 0-3.42-.98-4.69-2.81-1.89-2.66-2.41-4.66-2.41-5.07 0-.18.07-.35.41-.35h1.39c.31 0 .42.14.54.47.59 1.73 1.59 3.25 2 3.25.15 0 .22-.07.22-.46v-1.77c-.05-.98-.58-1.06-.58-1.41 0-.15.12-.29.32-.29h2.18c.26 0 .36.14.36.44v2.39c0 .26.12.36.19.36.15 0 .27-.1.54-.37 1.04-1.17 1.79-2.97 1.79-2.97.1-.21.24-.35.55-.35h1.39c.34 0 .42.17.34.44-.14.69-1.46 2.74-1.46 2.74-.12.2-.17.29 0 .52.12.17.51.5.77.8.48.54.85.99 1.01 1.3.16.31.08.47-.23.47z"/>
                    </svg>
                    Продолжить с VK
                  </button>

                  <button
                    type="button"
                    className="auth-page-social-btn"
                    onClick={() => handleSocialAuth('ok')}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5zm0 12c-2.03 0-3.93-.7-5.42-1.88.54-.92 2.42-1.62 4.42-1.62.08 0 .16 0 .24.01.4.09.81.14 1.24.14s.84-.05 1.24-.14c.08-.01.16-.01.24-.01 2 0 3.88.7 4.42 1.62-1.49 1.18-3.39 1.88-5.42 1.88zm0-7c-.83 0-1.5-.67-1.5-1.5S11.17 8.5 12 8.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                    </svg>
                    Продолжить с OK
                  </button>

                  <button
                    type="button"
                    className="auth-page-social-btn"
                    onClick={() => handleSocialAuth('phone')}
                  >
                    <Phone size={16} strokeWidth={1.8} />
                    Продолжить с номером телефона
                  </button>
                </div>

                <div className="auth-page-divider">
                  <span>ИЛИ</span>
                </div>

                <div className="auth-page-input-wrapper">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="auth-page-input"
                    placeholder="Адрес электронной почты"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="auth-page-input-wrapper">
                  <input
                    id="password"
                    type="password"
                    name="password"
                    className="auth-page-input"
                    placeholder="Пароль"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <button type="submit" className="auth-page-submit" style={{ display: 'none' }}>
                  Войти
                </button>
              </>
            ) : (
              <>
                {currentStep === 1 && (
                  <div className="auth-page-input-wrapper">
                    <input
                      id="name"
                      type="text"
                      name="name"
                      className="auth-page-input"
                      placeholder="Имя и фамилия"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                )}

                {currentStep === 2 && (
                  <>
                    <div className="auth-page-input-wrapper">
                      <input
                        id="email"
                        type="email"
                        name="email"
                        className="auth-page-input"
                        placeholder="Адрес электронной почты"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="auth-page-input-wrapper">
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        className="auth-page-input"
                        placeholder="Номер телефона"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </>
                )}

                {currentStep === 3 && (
                  <div className="auth-page-input-wrapper">
                    <input
                      id="password"
                      type="password"
                      name="password"
                      className="auth-page-input"
                      placeholder="Пароль (минимум 8 символов)"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      minLength={8}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', gap: '12px' }}>
                  {currentStep > 1 && (
                    <button 
                      type="button" 
                      onClick={handlePrevStep}
                      className="auth-page-submit"
                      style={{ background: 'transparent', color: 'var(--text)', border: '1px solid rgba(0,0,0,0.15)', display: 'none' }}
                    >
                      Назад
                    </button>
                  )}
                  <button type="submit" className="auth-page-submit" style={{ flex: 1, display: 'none' }}>
                    {currentStep === totalSteps ? 'Зарегистрироваться' : 'Далее'}
                  </button>
                </div>

                {currentStep === 3 && (
                  <div className="auth-page-agreement">
                    Нажимая "Зарегистрироваться", вы соглашаетесь с <a href="#">условиями использования</a> и <a href="#">политикой конфиденциальности</a>
                  </div>
                )}
              </>
            )}
          </form>

          <div className="auth-page-footer">
            {activeTab === 'login' ? (
              <a href="#" className="auth-page-footer-link">Забыли пароль?</a>
            ) : (
              <>
                <a href="#" className="auth-page-footer-link">Условия использования</a>
                <a href="#" className="auth-page-footer-link">Политика конфиденциальности</a>
              </>
            )}
          </div>
        </div>
      </div>

      <AuthFloatingMenu
        mode={activeTab}
        currentStep={currentStep}
        totalSteps={totalSteps}
        onPrev={handlePrevStep}
        onNext={() => handleNextStep({ preventDefault: () => {} })}
        onSubmit={handleFloatingSubmit}
        canGoNext={true}
      />
    </div>
  );
};

export default LoginPage;
