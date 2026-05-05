import { useEffect } from 'react';
import MultiStepApplicationForm from './MultiStepApplicationForm';

const ApplicationFormModal = ({ isOpen, onClose, eventSlug, fields, submitUrl }) => {
  // Блокировка скролла и скрытие элементов при открытии модального окна
  useEffect(() => {
    if (isOpen) {
      // Блокируем скролл
      document.body.classList.add('no-scroll');
      
      // Скрываем header / floating menu / scroll-top через класс
      const header = document.querySelector('.header-main');
      if (header) {
        header.classList.add('hidden-via-modal');
      }
      
      const floatingMenu = document.querySelector('.floating-menu');
      if (floatingMenu) {
        floatingMenu.classList.add('hidden-via-modal');
      }
      
      const scrollTopButton = document.querySelector('.scroll-top');
      if (scrollTopButton) {
        scrollTopButton.classList.add('hidden-via-modal');
      }
    } else {
      // Восстанавливаем всё обратно
      document.body.classList.remove('no-scroll');
      
      const header = document.querySelector('.header-main');
      if (header) {
        header.classList.remove('hidden-via-modal');
      }
      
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
      
      const header = document.querySelector('.header-main');
      if (header) {
        header.classList.remove('hidden-via-modal');
      }
      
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

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="application-modal-overlay">
      <div className="application-modal-container">
        {/* Контент с многошаговой формой */}
        <div className="application-modal-body">
          {fields && fields.length > 0 ? (
            <MultiStepApplicationForm
              eventSlug={eventSlug}
              fields={fields}
              submitUrl={submitUrl}
              onClose={onClose}
              showProgressInHeader={true}
            />
          ) : (
            <p className="application-modal-empty">Нет полей для отображения</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationFormModal;
