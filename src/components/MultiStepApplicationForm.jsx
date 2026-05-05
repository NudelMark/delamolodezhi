import { useState, useEffect } from 'react';
import FormField from './FormField';

const MultiStepApplicationForm = ({ eventSlug, fields, submitUrl, onClose, showProgressInHeader }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [toast, setToast] = useState(null);

  // Разделяем поля на шаги (по 3 поля на шаг)
  const fieldsPerStep = 3;
  const steps = [];
  for (let i = 0; i < fields.length; i += fieldsPerStep) {
    steps.push(fields.slice(i, i + fieldsPerStep));
  }

  const totalSteps = steps.length;
  const currentFields = steps[currentStep] || [];

  // Загрузка сохраненных данных из localStorage
  useEffect(() => {
    const savedData = localStorage.getItem(`form_draft_${eventSlug}`);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed.formData || {});
        setCurrentStep(parsed.currentStep || 0);
      } catch (e) {
        console.error('Error loading saved form data:', e);
      }
    }
  }, [eventSlug]);

  // Автосохранение как черновик
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      const draftData = {
        formData,
        currentStep,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(`form_draft_${eventSlug}`, JSON.stringify(draftData));
    }
  }, [formData, currentStep, eventSlug]);

  const handleFieldChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
    
    if (errors[fieldName]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const validateCurrentStep = () => {
    const newErrors = {};

    currentFields.forEach((field) => {
      const value = formData[field.name];

      if (field.required) {
        if (!value || (Array.isArray(value) && value.length === 0)) {
          newErrors[field.name] = 'Обязательное поле';
          return;
        }
      }

      if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          newErrors[field.name] = 'Некорректный email';
        }
      }

      if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
          newErrors[field.name] = 'Некорректный телефон';
        }
      }

      if (field.minLength && value && value.length < field.minLength) {
        newErrors[field.name] = `Минимум ${field.minLength} символов`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    // Short, non-blocking toast lifetime to avoid perceived lag
    setTimeout(() => setToast(null), 2200);
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps - 1) {
        setCurrentStep(currentStep + 1);
        showToast('Прогресс сохранен', 'success');
      }
    } else {
      showToast('Заполните все обязательные поля', 'error');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    const draftData = {
      formData,
      currentStep,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(`form_draft_${eventSlug}`, JSON.stringify(draftData));
    showToast('Черновик сохранен', 'success');
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      showToast('Заполните все обязательные поля', 'error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Remove artificial network delay to make interactions instant.
      await Promise.resolve();

      console.log('Form submitted:', {
        eventSlug,
        submitUrl,
        data: formData,
      });

      setSubmitStatus('success');
      showToast('Заявка успешно отправлена!', 'success');
      
      localStorage.removeItem(`form_draft_${eventSlug}`);
      
      // Close immediately after success for snappy UX
      onClose();
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitStatus('error');
      showToast('Произошла ошибка при отправке', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="application-form-success">
        <div className="application-form-success__icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M8 12.5L10.5 15L16 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="application-form-success__title">Заявка отправлена</h3>
        <p className="application-form-success__text">Спасибо за регистрацию! Мы свяжемся с вами в ближайшее время.</p>
      </div>
    );
  }

  return (
    <div className="application-form-new">
      {toast && (
        <div className={`application-form-toast application-form-toast--${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* Прогресс бар вверху с кнопками навигации */}
      <div className="application-form-progress">
        <div className="application-form-progress__top">
          <div className="application-form-progress__info">
            <span className="application-form-progress__text">Шаг {currentStep + 1} из {totalSteps}</span>
          </div>
          <div className="application-form-nav">
            {currentStep > 0 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="application-form-btn application-form-btn--secondary application-form-btn--small"
                disabled={isSubmitting}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Назад
              </button>
            )}
            
            {currentStep < totalSteps - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="application-form-btn application-form-btn--primary application-form-btn--small"
                disabled={isSubmitting}
              >
                Далее
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="application-form-btn application-form-btn--primary application-form-btn--small"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="application-form-btn__spinner"></span>
                    Отправка...
                  </>
                ) : (
                  <>
                    Отправить
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
        <div className="application-form-progress__bar">
          <div 
            className="application-form-progress__fill"
            style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Header с кнопкой закрытия */}
      <div className="application-form-header">
        <div className="application-form-header__left">
          <h2 className="application-form-header__title">Заявка на участие</h2>
          <p className="application-form-header__subtitle">Заполните все поля на текущем шаге</p>
        </div>
        <button 
          className="application-form-header__close"
          onClick={onClose}
          aria-label="Закрыть"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Поля текущего шага */}
      <div className="application-form-body">
        <div className="application-form-fields">
          {currentFields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              value={formData[field.name]}
              onChange={handleFieldChange}
              error={errors[field.name]}
            />
          ))}
        </div>
      </div>

      {/* Footer с кнопкой сохранения */}
      <div className="application-form-footer">
        <button
          type="button"
          onClick={handleSaveDraft}
          className="application-form-btn application-form-btn--secondary"
          disabled={isSubmitting}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16L21 8V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M17 21V13H7V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 3V8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Сохранить черновик
        </button>
      </div>
    </div>
  );
};

export default MultiStepApplicationForm;
