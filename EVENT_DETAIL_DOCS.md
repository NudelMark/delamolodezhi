# Документация: Страница детального просмотра мероприятия

## 📋 Обзор

Реализована расширенная страница детального просмотра мероприятия с следующими компонентами:

### ✅ Реализованные компоненты

1. **EventOrganizers** - Секция организаторов
2. **EventTimeline** - Временная шкала этапов
3. **EventDocuments** - Документы для скачивания
4. **ApplicationForm** - Форма подачи заявки
5. **FormField** - Универсальное поле формы

---

## 🎨 Компоненты

### 1. EventOrganizers

**Расположение:** `src/components/EventOrganizers.jsx`

**Функционал:**
- Отображение организаторов в виде карточек с аватарами
- Адаптивная сетка (4 колонки → 2 → 1)
- Анимация появления при скролле
- Hover-эффекты на аватарах

**Пример данных:**
```javascript
organizers: [
  {
    id: 1,
    name: "Анна Смирнова",
    role: "Директор медиацентра",
    avatar: "/assets/organizer1.jpg"
  }
]
```

---

### 2. EventTimeline

**Расположение:** `src/components/EventTimeline.jsx`

**Функционал:**
- Вертикальная временная шкала
- Три статуса: completed, active, upcoming
- Цветовая индикация статусов
- Анимация пульсации для активного этапа
- Адаптивный дизайн

**Пример данных:**
```javascript
timeline: [
  {
    id: 1,
    stage: "Прием заявок",
    dateStart: "1 мая",
    dateEnd: "21 мая",
    description: "Заполнение анкеты",
    status: "active" // completed, active, upcoming
  }
]
```

**Цвета статусов:**
- `completed` - зеленый (#52c67e)
- `active` - оранжевый (#ff9667) с пульсацией
- `upcoming` - серый

---

### 3. EventDocuments

**Расположение:** `src/components/EventDocuments.jsx`

**Функционал:**
- Карточки документов с иконками
- Поддержка типов: PDF, DOC, XLSX
- Кнопка скачивания
- Отображение размера файла
- Hover-эффекты

**Пример данных:**
```javascript
documents: [
  {
    id: 1,
    title: "Положение о конкурсе",
    fileType: "pdf",
    fileSize: "2.3 MB",
    downloadUrl: "/docs/regulations.pdf"
  }
]
```

---

### 4. ApplicationForm

**Расположение:** `src/components/ApplicationForm.jsx`

**Функционал:**
- Поддержка 9 типов полей
- Валидация в реальном времени
- Автосохранение в localStorage
- Toast-уведомления
- Состояния: заполнение, отправка, успех, ошибка
- Кнопка очистки формы

**Типы полей:**
1. `text` - Текстовое поле
2. `email` - Email с валидацией
3. `tel` - Телефон с валидацией
4. `date` - Одна дата
5. `dateRange` - Диапазон дат
6. `textarea` - Многострочный текст
7. `select` - Выпадающий список
8. `radio` - Одиночный выбор
9. `multiselect` - Множественный выбор (чекбоксы)
10. `file` - Загрузка файла

**Пример конфигурации:**
```javascript
applicationForm: {
  enabled: true,
  submitUrl: '/api/applications',
  fields: [
    {
      type: 'text',
      name: 'fullName',
      label: 'ФИО',
      placeholder: 'Иванов Иван Иванович',
      required: true
    },
    {
      type: 'email',
      name: 'email',
      label: 'Email',
      required: true
    },
    {
      type: 'multiselect',
      name: 'skills',
      label: 'Навыки',
      options: [
        { value: 'photo', label: 'Фотография' },
        { value: 'video', label: 'Видеосъемка' }
      ]
    },
    {
      type: 'textarea',
      name: 'motivation',
      label: 'Мотивационное письмо',
      required: true,
      minLength: 100,
      rows: 6
    },
    {
      type: 'file',
      name: 'portfolio',
      label: 'Портфолио (PDF)',
      accept: '.pdf',
      required: true
    }
  ]
}
```

---

### 5. FormField

**Расположение:** `src/components/FormField.jsx`

**Функционал:**
- Универсальный рендеринг всех типов полей
- Встроенная валидация
- Отображение ошибок
- Единый стиль для всех полей

---

## 🎯 Валидация

### Правила валидации:

1. **Обязательные поля** - проверка на пустоту
2. **Email** - формат `example@mail.com`
3. **Телефон** - минимум 10 цифр
4. **Textarea** - минимальная длина (если указана)
5. **File** - проверка загрузки файла

### Сообщения об ошибках:
- "Это поле обязательно для заполнения"
- "Введите корректный email"
- "Введите корректный номер телефона"
- "Минимум X символов"
- "Загрузите файл"

---

## 💾 Автосохранение

Форма автоматически сохраняет данные в `localStorage` при каждом изменении поля.

**Ключ:** `form_${eventSlug}`

**Очистка:**
- При успешной отправке
- При нажатии кнопки "Очистить форму"

---

## 🎨 Анимации

### Intersection Observer

Все компоненты используют Intersection Observer для анимации появления:

```javascript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    },
    { threshold: 0.1 }
  )
  // ...
}, [])
```

### CSS анимации:

1. **Fade-in + Slide-up** - для карточек
2. **Stagger animation** - задержка для каждого элемента
3. **Pulse** - для активного этапа в Timeline
4. **Hover effects** - для интерактивных элементов

---

## 📱 Адаптивность

### Breakpoints:

- **Desktop:** > 768px
- **Tablet:** 576px - 768px
- **Mobile:** < 576px

### Адаптивные изменения:

**EventOrganizers:**
- Desktop: 4 колонки
- Tablet: 2 колонки
- Mobile: 2 колонки (меньше размер)

**EventTimeline:**
- Desktop: полная версия
- Mobile: компактная версия с меньшими отступами

**EventDocuments:**
- Desktop: 2-3 колонки
- Mobile: 1 колонка, кнопка на всю ширину

**ApplicationForm:**
- Desktop: 2 колонки для некоторых полей
- Mobile: 1 колонка для всех полей

---

## 🚀 Использование

### В EventDetailPage.jsx:

```jsx
import EventOrganizers from '../components/EventOrganizers'
import EventTimeline from '../components/EventTimeline'
import EventDocuments from '../components/EventDocuments'
import ApplicationForm from '../components/ApplicationForm'

// В компоненте:
<section className="event-section">
  <div className="inner">
    <h2 className="event-section__title">Организаторы</h2>
    <EventOrganizers organizers={event.organizers} />
  </div>
</section>

<section className="event-section">
  <div className="inner">
    <h2 className="event-section__title">Этапы проведения</h2>
    <EventTimeline timeline={event.timeline} />
  </div>
</section>

<section className="event-section">
  <div className="inner">
    <h2 className="event-section__title">Документы</h2>
    <EventDocuments documents={event.documents} />
  </div>
</section>

<section className="event-section event-section--form">
  <div className="inner">
    <h2 className="event-section__title">Подать заявку</h2>
    <ApplicationForm
      eventSlug={event.slug}
      fields={event.applicationForm.fields}
      submitUrl={event.applicationForm.submitUrl}
    />
  </div>
</section>
```

---

## 🎨 Кастомизация стилей

### CSS переменные:

```css
:root {
  --text: #222;
  --muted: #595959;
  --line: #b7b7b7;
  --bg: #e9e9e9;
  --card-bg: #f5f5f5;
  --dark: #212326;
  --dark-2: #3d3f43;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}
```

### Основные классы:

- `.event-section` - секция мероприятия
- `.event-section__title` - заголовок секции
- `.organizer-card` - карточка организатора
- `.timeline-item` - элемент временной шкалы
- `.document-card` - карточка документа
- `.form-field` - поле формы

---

## 🧪 Тестирование

### Доступные мероприятия для тестирования:

1. `/events/stazhirovka-v-mediacentre` - Стажировка
2. `/events/olimpiada-proektnyh-komand` - Олимпиада
3. `/events/stipendiya-issledovateley` - Стипендия
4. `/events/hakaton-gorodskih-servisov` - Хакатон
5. `/events/forum-liderov-media` - Форум
6. `/events/konkurs-socialnyh-iniciativ` - Конкурс
7. `/events/vstrecha-s-nastavnikami-it` - Встреча
8. `/events/dobrovolcheskiy-korpus-sobytiy` - Волонтерство

### Что проверить:

✅ Отображение всех секций
✅ Анимации при скролле
✅ Hover-эффекты
✅ Валидация формы
✅ Автосохранение в localStorage
✅ Toast-уведомления
✅ Адаптивность на разных экранах
✅ Загрузка файлов
✅ Множественный выбор
✅ Очистка формы

---

## 📝 Примечания

### Mock-функции:

1. **Скачивание документов** - сейчас только console.log
2. **Отправка формы** - имитация с setTimeout (2 секунды)

### Для production:

Замените mock-функции на реальные API-вызовы:

```javascript
// В EventDocuments.jsx
const handleDownload = (doc) => {
  window.open(doc.downloadUrl, '_blank')
}

// В ApplicationForm.jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  
  const formDataToSend = new FormData()
  Object.keys(formData).forEach(key => {
    formDataToSend.append(key, formData[key])
  })
  
  const response = await fetch(submitUrl, {
    method: 'POST',
    body: formDataToSend
  })
  
  // Обработка ответа...
}
```

---

## 🎉 Готово!

Все компоненты реализованы и готовы к использованию. Откройте браузер по адресу:

**http://localhost:5080/events/forum-liderov-media**

Чтобы увидеть полную страницу с:
- ✅ Организаторами
- ✅ Временной шкалой
- ✅ Документами
- ✅ Формой заявки

---

## 🐛 Troubleshooting

**Проблема:** Анимации не работают
**Решение:** Проверьте, что CSS файл подключен и стили загружены

**Проблема:** Форма не сохраняется
**Решение:** Проверьте localStorage в DevTools (Application → Local Storage)

**Проблема:** Файлы не загружаются
**Решение:** Проверьте атрибут `accept` в конфигурации поля

---

**Автор:** OpenCode AI Assistant
**Дата:** 2026-04-30
**Версия:** 1.0.0
