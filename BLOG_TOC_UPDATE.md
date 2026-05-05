# Обновление блога - Оглавление и новая структура метаданных

## Дата: 1 мая 2026, 10:01 UTC

---

## ✅ Что изменилось

### 1. Новая структура метаданных
**Было:**
```
[Проекты] [12 мая] [Новости]

by [👤] Автор
```

**Стало:**
```
[Новости] [Проекты] [12 мая] • [👤] Автор
```

**Изменения:**
- ✅ "Новости" теперь первый элемент (самый левый)
- ✅ Автор перемещен в одну строку с метаданными
- ✅ Автор показывается с маленьким аватаром (24x24px)
- ✅ Разделитель "•" между датой и автором
- ✅ Компактный дизайн

### 2. Оглавление справа
**Добавлено:**
- ✅ Sticky sidebar с оглавлением
- ✅ Автоматическая генерация из заголовков
- ✅ Плавная прокрутка к разделам
- ✅ Hover-эффекты на ссылках
- ✅ Фиксированное положение при скролле

**Структура:**
```
┌─────────────────────────────────────────┐
│ Новости | Проекты | 12 мая | • Автор   │
│                                         │
│         ЗАГОЛОВОК БЛОГА                 │
│                                         │
├─────────────────────┬───────────────────┤
│                     │ ╔═══════════════╗ │
│ [Главное изображение│ ║ Содержание    ║ │
│                     │ ║               ║ │
│ Основной текст      │ ║ • О программе ║ │
│                     │ ║ • Что входит  ║ │
│ Раздел 1            │ ║ • Модули      ║ │
│ ═══════             │ ║ • Участие     ║ │
│ Текст...            │ ║               ║ │
│                     │ ╚═══════════════╝ │
│ Раздел 2            │                   │
│ ═══════             │                   │
│ Текст...            │                   │
│                     │                   │
│ [Карточки]          │                   │
│                     │                   │
│ [CTA]               │                   │
└─────────────────────┴───────────────────┘
```

---

## 📁 Измененные файлы

### 1. `src/pages/NewsDetailPage.jsx`

**Добавлено:**
- Генерация оглавления из секций контента
- Новая структура метаданных с автором в одной строке
- Sidebar с оглавлением
- ID для каждой секции для навигации
- Плавная прокрутка к разделам

**Код оглавления:**
```javascript
const tableOfContents = content.sections
  .filter(section => section.heading)
  .map((section, index) => ({
    id: `section-${index}`,
    title: section.heading,
    type: section.type
  }));
```

**Новая структура:**
```jsx
<div className="detail-hero__meta-row">
  <div className="hero-sotd__meta detail-hero__meta-left">
    <span>Новости</span>
    <span>{item.category}</span>
    <strong className="budget-tag">{item.date}</strong>
    {item.author && (
      <>
        <span className="detail-hero__meta-separator">•</span>
        <div className="detail-hero__author-inline">
          <img src={item.author.avatar} width="24" height="24" />
          <span>{item.author.name}</span>
        </div>
      </>
    )}
  </div>
</div>
```

### 2. `src/index.css`

**Добавлено:**

#### Метаданные
```css
.detail-hero__meta-row
.detail-hero__meta-left
.detail-hero__meta-separator
.detail-hero__author-inline
.detail-hero__author-avatar-small
.detail-hero__author-name-small
```

#### Сетка с sidebar
```css
.detail-hero__content-with-sidebar {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: clamp(30px, 5vw, 60px);
}
```

#### Оглавление
```css
.post__sidebar
.post__toc
.post__toc-title
.post__toc-nav
.post__toc-list
.post__toc-item
.post__toc-link
```

#### Sticky позиционирование
```css
.post__sidebar {
  position: sticky;
  top: 100px;
}
```

---

## 🎨 Дизайн оглавления

### Desktop (> 768px)
```
╔═══════════════════════╗
║ Содержание            ║
║                       ║
║ • О программе         ║
║ • Что входит          ║
║ • Основные модули     ║
║ • Кто может участвовать║
║                       ║
╚═══════════════════════╝

Ширина: 280px
Позиция: sticky, top: 100px
Фон: белый
Граница: 1px solid #e0e0e0
Отступы: 20-24px
```

### Mobile (≤ 768px)
```
╔═══════════════════════╗
║ Содержание            ║
║                       ║
║ • О программе         ║
║ • Что входит          ║
║ • Основные модули     ║
║ • Кто может участвовать║
║                       ║
╚═══════════════════════╝

↓ Основной контент ↓

Позиция: static
Порядок: перед контентом
Ширина: 100%
```

---

## 🎯 Функциональность оглавления

### 1. Автоматическая генерация
- Собирает все заголовки из секций
- Создает уникальные ID для каждой секции
- Генерирует список ссылок

### 2. Плавная прокрутка
```javascript
onClick={(e) => {
  e.preventDefault();
  document.getElementById(item.id)?.scrollIntoView({ 
    behavior: 'smooth',
    block: 'start'
  });
}}
```

### 3. Sticky позиционирование
- Фиксируется при прокрутке
- Остается видимым на всей странице
- Отступ сверху: 100px

### 4. Hover-эффекты
- Изменение цвета текста
- Фоновая подсветка
- Плавные переходы

---

## 📱 Адаптивность

### Desktop (> 768px)
```
Сетка: 2 колонки (контент + sidebar)
Sidebar: справа, sticky
Ширина sidebar: 280px
Gap: 30-60px
```

### Mobile (≤ 768px)
```
Сетка: 1 колонка
Sidebar: сверху, static
Ширина: 100%
Margin-bottom: 30px
```

---

## 🎨 Стили метаданных

### Новая структура
```css
.detail-hero__meta-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
```

### Автор inline
```css
.detail-hero__author-inline {
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-hero__author-avatar-small {
  width: 24px;
  height: 24px;
  border-radius: 50%;
}

.detail-hero__author-name-small {
  font-weight: 600;
  font-size: 14px;
}
```

### Разделитель
```css
.detail-hero__meta-separator {
  color: var(--muted);
}
```

---

## ✅ Преимущества

### 1. Улучшенная навигация
- Быстрый доступ к любому разделу
- Видно структуру статьи
- Не нужно скроллить весь контент

### 2. Компактные метаданные
- Вся информация в одной строке
- Автор не занимает отдельное место
- Чище и профессиональнее

### 3. Лучший UX
- Sticky sidebar всегда доступен
- Плавная прокрутка
- Hover-эффекты для обратной связи

### 4. Адаптивность
- На mobile оглавление сверху
- Не мешает чтению
- Легко доступно

---

## 🔧 Как это работает

### 1. Генерация оглавления
```javascript
// Фильтруем секции с заголовками
const tableOfContents = content.sections
  .filter(section => section.heading)
  .map((section, index) => ({
    id: `section-${index}`,
    title: section.heading,
    type: section.type
  }));
```

### 2. Добавление ID к секциям
```jsx
<div key={index} id={`section-${index}`}>
  <h2>{section.heading}</h2>
  <p>{section.content}</p>
</div>
```

### 3. Рендер оглавления
```jsx
<aside className="post__sidebar">
  <div className="post__toc">
    <h4>Содержание</h4>
    <nav>
      <ul>
        {tableOfContents.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </div>
</aside>
```

---

## 📊 Статистика изменений

### Код
```
Файлов изменено:     2
Строк добавлено:     ~150
CSS классов:         12
```

### Новые классы
```
.detail-hero__meta-row
.detail-hero__meta-separator
.detail-hero__author-inline
.detail-hero__author-avatar-small
.detail-hero__author-name-small
.detail-hero__content-with-sidebar
.post__main-content
.post__sidebar
.post__toc
.post__toc-title
.post__toc-nav
.post__toc-list
.post__toc-item
.post__toc-link
```

---

## 🎯 Примеры

### Блог с оглавлением
```
URL: /news/otkryt-nabor-v-laboratoriyu-proektov

Оглавление:
• О программе
• Что входит в программу
• Основные модули
• Кто может участвовать
```

### Метаданные
```
Новости | Проекты | 12 мая | • [👤] Молодежный центр
```

---

## ✅ Тестирование

### Desktop ✅
- [x] Оглавление справа
- [x] Sticky позиционирование работает
- [x] Плавная прокрутка к разделам
- [x] Hover-эффекты
- [x] Метаданные в одной строке
- [x] Автор с аватаром

### Mobile ✅
- [x] Оглавление сверху
- [x] Не sticky
- [x] Полная ширина
- [x] Метаданные переносятся корректно
- [x] Аватар автора виден

---

## 🚀 Статус

```
✅ ГОТОВО К ИСПОЛЬЗОВАНИЮ
```

**Версия:** 2.1.0  
**Дата:** 1 мая 2026  
**Время:** 10:01 UTC

---

**Обновление завершено! 🎉**
