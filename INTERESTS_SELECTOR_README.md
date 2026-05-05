# Компонент выбора интересов (InterestsSelector)

## Описание
Компонент для выбора интересов пользователя с красивым визуальным интерфейсом, вдохновленным дизайном Afisha.ru.

## Использование

### Базовое использование
```jsx
import InterestsSelector from './components/InterestsSelector';

function MyComponent() {
  const handleComplete = (selectedInterests) => {
    console.log('Выбранные интересы:', selectedInterests);
    // Обработка выбранных интересов
  };

  return (
    <InterestsSelector 
      onComplete={handleComplete}
      minSelection={3}
    />
  );
}
```

### Props
- `onComplete` (function, required) - Callback-функция, вызываемая при нажатии кнопки "Продолжить"
- `minSelection` (number, optional, default: 3) - Минимальное количество интересов для выбора

### Интеграция в форму регистрации
Компонент уже интегрирован в `AuthPage.jsx` на шаге выбора интересов (REGISTER_STEPS.INTERESTS).

### Тестовая страница
Доступна по адресу `/interests` для тестирования компонента отдельно.

## Особенности
- Адаптивный дизайн (4 колонки на десктопе, 2 на мобильных)
- Анимация при выборе интересов
- Круглые и прямоугольные карточки
- Минимальное количество выборов перед активацией кнопки
- Плавные переходы и hover-эффекты

## Структура данных
Каждый интерес содержит:
- `id` - уникальный идентификатор
- `name` - название интереса
- `image` - URL изображения
- `type` - тип карточки ('circle' или 'rectangle')
- `meta` (optional) - дополнительная информация

## Стили
Стили находятся в `InterestsSelector.css` и полностью изолированы от остальных компонентов.
