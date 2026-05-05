import { useState } from 'react';

const FormField = ({ field, value, onChange, error }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      onChange(field.name, file);
    }
  };

  const handleMultiselectChange = (optionValue) => {
    const currentValues = value || [];
    const newValues = currentValues.includes(optionValue)
      ? currentValues.filter((v) => v !== optionValue)
      : [...currentValues, optionValue];
    onChange(field.name, newValues);
  };

  const renderField = () => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <input
            type={field.type}
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            className="form-field__input"
          />
        );

      case 'date':
        return (
          <input
            type="date"
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(field.name, e.target.value)}
            required={field.required}
            className="form-field__input"
          />
        );

      case 'dateRange':
        return (
          <div className="form-field__date-range">
            <input
              type="date"
              name={`${field.name}_start`}
              value={value?.start || ''}
              onChange={(e) =>
                onChange(field.name, { ...value, start: e.target.value })
              }
              placeholder="От"
              className="form-field__input"
            />
            <span className="form-field__separator">—</span>
            <input
              type="date"
              name={`${field.name}_end`}
              value={value?.end || ''}
              onChange={(e) =>
                onChange(field.name, { ...value, end: e.target.value })
              }
              placeholder="До"
              className="form-field__input"
            />
          </div>
        );

      case 'textarea':
        return (
          <textarea
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            rows={field.rows || 4}
            minLength={field.minLength}
            className="form-field__textarea"
          />
        );

      case 'select':
        return (
          <select
            name={field.name}
            value={value || ''}
            onChange={(e) => onChange(field.name, e.target.value)}
            required={field.required}
            className="form-field__select"
          >
            <option value="">Выберите...</option>
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'radio':
        return (
          <div className="form-field__radio-group">
            {field.options?.map((option) => (
              <label key={option.value} className="form-field__radio-label">
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => onChange(field.name, e.target.value)}
                  required={field.required}
                  className="form-field__radio"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );

      case 'multiselect':
        return (
          <div className="form-field__checkbox-group">
            {field.options?.map((option) => (
              <label key={option.value} className="form-field__checkbox-label">
                <input
                  type="checkbox"
                  name={`${field.name}_${option.value}`}
                  value={option.value}
                  checked={(value || []).includes(option.value)}
                  onChange={() => handleMultiselectChange(option.value)}
                  className="form-field__checkbox"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );

      case 'file':
        return (
          <div className="form-field__file-upload">
            <input
              type="file"
              name={field.name}
              onChange={handleFileChange}
              accept={field.accept}
              required={field.required}
              className="form-field__file-input"
              id={`file-${field.name}`}
            />
            <label
              htmlFor={`file-${field.name}`}
              className="form-field__file-label"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 8L12 3L7 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 3V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Выбрать файл</span>
            </label>
            <span className="form-field__file-name">
              {fileName || 'Файл не выбран'}
            </span>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={`form-field form-field--${field.type} ${error ? 'form-field--error' : ''}`}
    >
      <label className="form-field__label">
        {field.label}
        {field.required && <span className="form-field__required">*</span>}
      </label>
      {renderField()}
      {error && <span className="form-field__error-message">{error}</span>}
    </div>
  );
};

export default FormField;
