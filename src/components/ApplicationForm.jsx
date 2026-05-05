import { useState, useEffect } from 'react';
import FormField from './FormField';

const ApplicationForm = ({ eventSlug, fields, submitUrl }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'success', 'error'
  const [toast, setToast] = useState(null);

  // Загрузка сохраненных данных из localStorage
  useEffect(() => {
    const savedData = localStorage.getItem(`form_${eventSlug}`);
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (e) {
        console.error('Error loading saved form data:', e);
      }
    }
  }, [eventSlug]);

  // Сохранение данных в localStorage при изменении
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      localStorage.setItem(`form_${eventSlug}`, JSON.stringify(formData));
    }
  }, [formData, eventSlug]);

  const handleFieldChange = (fieldName, value) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
    // Очистка ошибки при изменении поля
    if (errors[fieldName]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    fields.forEach((field) => {
      const value = formData[field.name];

      // Проверка обязательных полей
      if (field.required) {
        if (!value || (Array.isArray(value) && value.length === 0)) {
          newErrors[field.name] = 'Это поле обязательно для заполнения';
          return;
        }
      }

      // Валидация email
      if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          newErrors[field.name] = 'Введите корректный email';
        }
      }

      // Валидация телефона
      if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
          newErrors[field.name] = 'Введите корректный номер телефона';
        }
      }

      // Валидация минимальной длины
      if (field.minLength && value && value.length < field.minLength) {
        newErrors[field.name] = `Минимум ${field.minLength} символов`;
      }

      // Валидация файла
      if (field.type === 'file' && field.required && !value) {
        newErrors[field.name] = 'Загрузите файл';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    // Short toast to avoid slow UX
    setTimeout(() => setToast(null), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast('Пожалуйста, исправьте ошибки в форме', 'error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Remove artificial delay so submission feels instant
      await Promise.resolve();

      console.log('Form submitted:', {
        eventSlug,
        submitUrl,
        data: formData,
      });

      setSubmitStatus('success');
      showToast('Заявка успешно отправлена!', 'success');

      // Очистка формы и localStorage после успешной отправки
      setFormData({});
      localStorage.removeItem(`form_${eventSlug}`);
    } catch (error) {
      console.error('Submit error:', error);
      setSubmitStatus('error');
      showToast('Произошла ошибка при отправке. Попробуйте еще раз.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Вы уверены, что хотите очистить форму?')) {
      setFormData({});
      setErrors({});
      localStorage.removeItem(`form_${eventSlug}`);
      showToast('Форма очищена', 'success');
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="application-form__success">
        <div className="application-form__success-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76489 14.1003 1.98232 16.07 2.86"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22 4L12 14.01L9 11.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3>Заявка успешно отправлена!</h3>
        <p>Мы свяжемся с вами в ближайшее время.</p>
        <button
          className="button button--rounded"
          onClick={() => setSubmitStatus(null)}
        >
          Отправить еще одну заявку
        </button>
      </div>
    );
  }

  return (
    <div className="application-form">
      {toast && (
        <div
          className={`application-form__toast application-form__toast--${toast.type}`}
        >
          {toast.message}
        </div>
      )}

      <form id="application-form" onSubmit={handleSubmit} className="application-form__form">
        <div className="application-form__fields">
          {fields.map((field) => (
            <FormField
              key={field.name}
              field={field}
              value={formData[field.name]}
              onChange={handleFieldChange}
              error={errors[field.name]}
            />
          ))}
        </div>

        <div className="application-form__actions">
          <button
            type="button"
            onClick={handleReset}
            className="button button--outline--rounded"
            disabled={isSubmitting}
          >
            Очистить форму
          </button>
          <button
            type="submit"
            className="button button--rounded"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="button__spinner"></span>
                Отправка...
              </>
            ) : (
              'Отправить заявку'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
