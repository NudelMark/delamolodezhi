import { useEffect, useState } from 'react';
import { X, Mail, Phone, MessageCircle } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, initialTab = 'login' }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    name: '',
    agreement: false,
  });

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('no-scroll');
      
      const floatingMenu = document.querySelector('.floating-menu');
      if (floatingMenu) {
        floatingMenu.classList.add('hidden-via-modal');
      }
      
      const scrollTopButton = document.querySelector('.scroll-top');
      if (scrollTopButton) {
        scrollTopButton.classList.add('hidden-via-modal');
      }
    } else {
      document.body.classList.remove('no-scroll');
      
      const floatingMenu = document.querySelector('.floating-menu');
      if (floatingMenu) {
        floatingMenu.classList.remove('hidden-via-modal');
      }
      
      const scrollTopButton = document.querySelector('.scroll-top');
      if (scrollTopButton) {
        scrollTopButton.classList.remove('hidden-via-modal');
      }
    }
    
    return () => {
      document.body.classList.remove('no-scroll');
      
      const floatingMenu = document.querySelector('.floating-menu');
      if (floatingMenu) {
        floatingMenu.classList.remove('hidden-via-modal');
      }
      
      const scrollTopButton = document.querySelector('.scroll-top');
      if (scrollTopButton) {
        scrollTopButton.classList.remove('hidden-via-modal');
      }
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Здесь будет логика отправки данных
  };

  const handleSocialAuth = (provider) => {
    console.log('Auth with:', provider);
    // Здесь будет логика OAuth
  };

  if (!isOpen) return null;

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-container" onClick={(e) => e.stopPropagation()}>
        <button 
          className="auth-modal-close"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="auth-modal-tabs">
          <button
            className={`auth-modal-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Вход
          </button>
          <button
            className={`auth-modal-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Регистрация
          </button>
        </div>

        <div className="auth-modal-content">
          {activeTab === 'login' ? (
            <form onSubmit={handleSubmit} className="auth-form">
              <h2 className="auth-form-title">Войти в аккаунт</h2>
              
              <div className="auth-form-group">
                <label htmlFor="login-email" className="auth-form-label">
                  Email или телефон
                </label>
                <input
                  id="login-email"
                  type="text"
                  name="email"
                  className="auth-form-input"
                  placeholder="example@mail.ru или +7 900 000 00 00"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="auth-form-group">
                <label htmlFor="login-password" className="auth-form-label">
                  Пароль
                </label>
                <input
                  id="login-password"
                  type="password"
                  name="password"
                  className="auth-form-input"
                  placeholder="Введите пароль"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button type="submit" className="auth-form-submit">
                Войти
              </button>

              <div className="auth-divider">
                <span>или войти через</span>
              </div>

              <div className="auth-social-buttons">
                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('telegram')}
                  title="Войти через Telegram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                  </svg>
                  <span>Telegram</span>
                </button>

                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('vk')}
                  title="Войти через VK"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.15 14.44h-1.39c-.46 0-.6-.37-1.42-1.19-.72-.69-1.04-.78-1.22-.78-.25 0-.32.07-.32.41v1.08c0 .29-.09.46-1.45.46-1.62 0-3.42-.98-4.69-2.81-1.89-2.66-2.41-4.66-2.41-5.07 0-.18.07-.35.41-.35h1.39c.31 0 .42.14.54.47.59 1.73 1.59 3.25 2 3.25.15 0 .22-.07.22-.46v-1.77c-.05-.98-.58-1.06-.58-1.41 0-.15.12-.29.32-.29h2.18c.26 0 .36.14.36.44v2.39c0 .26.12.36.19.36.15 0 .27-.1.54-.37 1.04-1.17 1.79-2.97 1.79-2.97.1-.21.24-.35.55-.35h1.39c.34 0 .42.17.34.44-.14.69-1.46 2.74-1.46 2.74-.12.2-.17.29 0 .52.12.17.51.5.77.8.48.54.85.99 1.01 1.3.16.31.08.47-.23.47z"/>
                  </svg>
                  <span>VK</span>
                </button>

                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('ok')}
                  title="Войти через OK"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5zm0 12c-2.03 0-3.93-.7-5.42-1.88.54-.92 2.42-1.62 4.42-1.62.08 0 .16 0 .24.01.4.09.81.14 1.24.14s.84-.05 1.24-.14c.08-.01.16-.01.24-.01 2 0 3.88.7 4.42 1.62-1.49 1.18-3.39 1.88-5.42 1.88zm0-7c-.83 0-1.5-.67-1.5-1.5S11.17 8.5 12 8.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                  </svg>
                  <span>OK</span>
                </button>
              </div>

              <div className="auth-form-footer">
                <a href="#" className="auth-form-link">Забыли пароль?</a>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="auth-form">
              <h2 className="auth-form-title">Создать аккаунт</h2>
              
              <div className="auth-form-group">
                <label htmlFor="register-name" className="auth-form-label">
                  Имя и фамилия
                </label>
                <input
                  id="register-name"
                  type="text"
                  name="name"
                  className="auth-form-input"
                  placeholder="Иван Иванов"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="auth-form-group">
                <label htmlFor="register-email" className="auth-form-label">
                  Email
                </label>
                <input
                  id="register-email"
                  type="email"
                  name="email"
                  className="auth-form-input"
                  placeholder="example@mail.ru"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="auth-form-group">
                <label htmlFor="register-phone" className="auth-form-label">
                  Телефон
                </label>
                <input
                  id="register-phone"
                  type="tel"
                  name="phone"
                  className="auth-form-input"
                  placeholder="+7 900 000 00 00"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="auth-form-group">
                <label htmlFor="register-password" className="auth-form-label">
                  Пароль
                </label>
                <input
                  id="register-password"
                  type="password"
                  name="password"
                  className="auth-form-input"
                  placeholder="Минимум 8 символов"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  minLength={8}
                />
              </div>

              <div className="auth-form-group">
                <label htmlFor="register-confirm-password" className="auth-form-label">
                  Подтвердите пароль
                </label>
                <input
                  id="register-confirm-password"
                  type="password"
                  name="confirmPassword"
                  className="auth-form-input"
                  placeholder="Повторите пароль"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="auth-form-checkbox">
                <input
                  id="agreement"
                  type="checkbox"
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="agreement">
                  Я согласен с <a href="#">условиями использования</a> и <a href="#">политикой конфиденциальности</a>
                </label>
              </div>

              <button type="submit" className="auth-form-submit">
                Зарегистрироваться
              </button>

              <div className="auth-divider">
                <span>или зарегистрироваться через</span>
              </div>

              <div className="auth-social-buttons">
                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('telegram')}
                  title="Регистрация через Telegram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                  </svg>
                  <span>Telegram</span>
                </button>

                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('vk')}
                  title="Регистрация через VK"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.15 14.44h-1.39c-.46 0-.6-.37-1.42-1.19-.72-.69-1.04-.78-1.22-.78-.25 0-.32.07-.32.41v1.08c0 .29-.09.46-1.45.46-1.62 0-3.42-.98-4.69-2.81-1.89-2.66-2.41-4.66-2.41-5.07 0-.18.07-.35.41-.35h1.39c.31 0 .42.14.54.47.59 1.73 1.59 3.25 2 3.25.15 0 .22-.07.22-.46v-1.77c-.05-.98-.58-1.06-.58-1.41 0-.15.12-.29.32-.29h2.18c.26 0 .36.14.36.44v2.39c0 .26.12.36.19.36.15 0 .27-.1.54-.37 1.04-1.17 1.79-2.97 1.79-2.97.1-.21.24-.35.55-.35h1.39c.34 0 .42.17.34.44-.14.69-1.46 2.74-1.46 2.74-.12.2-.17.29 0 .52.12.17.51.5.77.8.48.54.85.99 1.01 1.3.16.31.08.47-.23.47z"/>
                  </svg>
                  <span>VK</span>
                </button>

                <button
                  type="button"
                  className="auth-social-button"
                  onClick={() => handleSocialAuth('ok')}
                  title="Регистрация через OK"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5 1.57-3.5 3.5-3.5zm0 12c-2.03 0-3.93-.7-5.42-1.88.54-.92 2.42-1.62 4.42-1.62.08 0 .16 0 .24.01.4.09.81.14 1.24.14s.84-.05 1.24-.14c.08-.01.16-.01.24-.01 2 0 3.88.7 4.42 1.62-1.49 1.18-3.39 1.88-5.42 1.88zm0-7c-.83 0-1.5-.67-1.5-1.5S11.17 8.5 12 8.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                  </svg>
                  <span>OK</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
