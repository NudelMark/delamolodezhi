# Blog Post Quick Reference Guide

## How to Use the Rich Blog Post Layout

### Quick Start

1. Navigate to any blog post: `/news/[slug]`
2. The page will automatically display with rich content structure
3. All styling is applied automatically via CSS classes

### Content Structure Template

```jsx
<div className="post__entry">
  {/* Introduction */}
  <h2>Section Title</h2>
  <p>Paragraph text...</p>

  {/* Quote */}
  <blockquote className="post__quote">
    "Your quote text here"
  </blockquote>

  {/* Subsection */}
  <h3>Subsection Title</h3>
  <p>More content...</p>

  {/* Bullet List */}
  <ul className="post__list">
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
  </ul>

  {/* Numbered List */}
  <ol className="post__list">
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
  </ol>

  {/* Event Highlight Box */}
  <div className="post__highlight">
    <h4>Featured Events</h4>
    <div className="post__events-list">
      {events.map((event) => (
        <div className="post__event-item">
          <div className="post__event-date">
            <strong>{event.date}</strong>
          </div>
          <div className="post__event-info">
            <h5>{event.title}</h5>
            <p>{event.location}</p>
            <AppLink to={event.url}>Подробнее →</AppLink>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Call-to-Action */}
  <div className="post__cta">
    <h4>CTA Title</h4>
    <p>Description text...</p>
    <div className="post__cta-buttons">
      <AppLink to="/path" className="button button--dark">
        Primary Action
      </AppLink>
      <AppLink to="/path" className="button button--outline">
        Secondary Action
      </AppLink>
    </div>
  </div>
</div>
```

## CSS Classes Reference

### Main Container
- `.post__entry` - Main content wrapper

### Typography
- `.post__entry h2` - Major section heading
- `.post__entry h3` - Subsection heading
- `.post__entry h4` - Minor section heading
- `.post__entry h5` - Small heading
- `.post__entry p` - Paragraph text

### Special Elements
- `.post__quote` - Blockquote with left border
- `.post__list` - Styled list (ul or ol)
- `.post__highlight` - White card for featured content
- `.post__cta` - Dark call-to-action section
- `.post__footer` - Bottom section with border

### Event Components
- `.post__events-list` - Container for event cards
- `.post__event-item` - Individual event card
- `.post__event-date` - Date badge (dark square)
- `.post__event-info` - Event details container
- `.post__event-link` - Event link with arrow

### CTA Components
- `.post__cta-buttons` - Button container
- Use with `.button` classes for styling

### Author Section
- `.detail-hero__author` - Author container
- `.detail-hero__author-avatar` - Avatar image
- `.detail-hero__author-name` - Author name

## Common Patterns

### Pattern 1: Introduction Section
```jsx
<h2>Введение</h2>
<p>Opening paragraph that introduces the topic...</p>
<p>Additional context and background information...</p>
```

### Pattern 2: Section with Quote
```jsx
<h2>Main Topic</h2>
<p>Paragraph introducing the topic...</p>

<blockquote className="post__quote">
  "Impactful quote that emphasizes the main point."
</blockquote>

<p>Paragraph continuing the discussion...</p>
```

### Pattern 3: Section with List
```jsx
<h3>Key Points</h3>
<p>Introduction to the list...</p>

<ul className="post__list">
  <li>First important point</li>
  <li>Second important point</li>
  <li>Third important point</li>
  <li>Fourth important point</li>
</ul>
```

### Pattern 4: Event Showcase
```jsx
<div className="post__highlight">
  <h4>Предстоящие мероприятия</h4>
  <div className="post__events-list">
    {events.slice(0, 3).map((event) => (
      <div key={event.title} className="post__event-item">
        <div className="post__event-date">
          <strong>{event.date}</strong>
        </div>
        <div className="post__event-info">
          <h5>{event.title}</h5>
          <p>{event.location}</p>
          <AppLink to={event.url} className="post__event-link">
            Подробнее →
          </AppLink>
        </div>
      </div>
    ))}
  </div>
</div>
```

### Pattern 5: Call-to-Action
```jsx
<div className="post__cta">
  <h4>Начните свой путь сегодня</h4>
  <p>
    Motivational text encouraging users to take action
    and participate in available programs.
  </p>
  <div className="post__cta-buttons">
    <AppLink to="/events" className="button button--dark">
      Все мероприятия
    </AppLink>
    <AppLink to="/organizations" className="button button--outline">
      Организации
    </AppLink>
  </div>
</div>
```

## Styling Tips

### 1. Heading Hierarchy
Always use proper heading order:
- H1: Page title (one per page)
- H2: Major sections
- H3: Subsections
- H4: Minor sections
- H5: Small headings

### 2. Spacing
The CSS handles spacing automatically:
- H2 gets large top margin (60-100px)
- H3 gets medium top margin (40-60px)
- Quotes get generous margins (40-80px)
- Paragraphs have 1.5em bottom margin

### 3. Responsive Design
All elements are responsive:
- Font sizes scale with viewport
- Event cards stack on mobile
- Buttons go full-width on mobile
- Spacing reduces on smaller screens

### 4. Colors
Use the existing color scheme:
- Text: `var(--text)` (#222)
- Muted: `var(--muted)` (#595959)
- Background: `var(--bg)` (#f8f8f8)
- Dark sections: #222 with white text

## Data Requirements

### Author Object
```javascript
{
  name: "Author Name",
  avatar: "/path/to/avatar.jpg",
  url: "/author-profile" // optional
}
```

### Event Object
```javascript
{
  title: "Event Title",
  date: "May 15, 2026",
  location: "City, Venue",
  url: "/events/event-slug"
}
```

## Customization Examples

### Custom Quote Style
```jsx
<blockquote className="post__quote" style={{ color: '#502bd8' }}>
  "Quote with custom color"
</blockquote>
```

### Custom Highlight Background
```jsx
<div className="post__highlight" style={{ background: '#e0f4d9' }}>
  <h4>Special Announcement</h4>
  <p>Content with custom background...</p>
</div>
```

### Custom CTA Colors
```jsx
<div className="post__cta" style={{ background: '#502bd8' }}>
  <h4>Special Offer</h4>
  <p>Limited time opportunity...</p>
</div>
```

## Accessibility Checklist

✓ Use semantic HTML (h1-h5, article, section)
✓ Provide alt text for all images
✓ Ensure proper heading hierarchy
✓ Use descriptive link text
✓ Maintain sufficient color contrast
✓ Make interactive elements keyboard accessible
✓ Use ARIA labels where needed

## Performance Checklist

✓ Lazy load images below the fold
✓ Use optimized image formats (WebP)
✓ Minimize CSS specificity
✓ Avoid inline styles when possible
✓ Use CSS transforms for animations
✓ Limit number of event cards (3-5)

## Testing Checklist

### Desktop (> 768px)
- [ ] All headings display correctly
- [ ] Quotes have left border
- [ ] Lists are properly indented
- [ ] Event cards are horizontal
- [ ] CTA buttons are side-by-side
- [ ] Hover effects work
- [ ] Spacing looks balanced

### Mobile (≤ 768px)
- [ ] Font sizes are readable
- [ ] Event cards stack vertically
- [ ] Buttons are full-width
- [ ] No horizontal scroll
- [ ] Touch targets are 44px+
- [ ] Images scale properly

### All Devices
- [ ] Links are clickable
- [ ] Images load properly
- [ ] No layout shifts
- [ ] Smooth scrolling
- [ ] Fast page load

## Common Issues & Solutions

### Issue: Headings too close together
**Solution:** Check heading hierarchy. H2 should have more space than H3.

### Issue: Event cards not stacking on mobile
**Solution:** Verify media query at 768px is working.

### Issue: Quote border not showing
**Solution:** Ensure `.post__quote` class is applied to `<blockquote>`.

### Issue: CTA buttons not centered
**Solution:** Check `.post__cta-buttons` has `justify-content: center`.

### Issue: Lists not styled
**Solution:** Use `.post__list` class on `<ul>` or `<ol>`.

## Example Full Blog Post

```jsx
<div className="post__entry">
  <h2>Введение</h2>
  <p>Opening paragraph introducing the topic...</p>

  <h2>Основные направления</h2>
  <p>Main content paragraph...</p>

  <blockquote className="post__quote">
    "Important quote emphasizing key message."
  </blockquote>

  <h3>Волонтерские программы</h3>
  <p>Introduction to volunteer programs...</p>

  <ul className="post__list">
    <li>Social projects</li>
    <li>Environmental initiatives</li>
    <li>Educational programs</li>
    <li>Cultural events</li>
  </ul>

  <h3>Хакатоны</h3>
  <p>Information about hackathons...</p>

  <div className="post__highlight">
    <h4>Предстоящие мероприятия</h4>
    <div className="post__events-list">
      {events.slice(0, 3).map((event) => (
        <div key={event.title} className="post__event-item">
          <div className="post__event-date">
            <strong>{event.date}</strong>
          </div>
          <div className="post__event-info">
            <h5>{event.title}</h5>
            <p>{event.location}</p>
            <AppLink to={event.url}>Подробнее →</AppLink>
          </div>
        </div>
      ))}
    </div>
  </div>

  <h2>Стипендии и гранты</h2>
  <p>Information about scholarships...</p>

  <blockquote className="post__quote">
    "Quote about education and opportunities."
  </blockquote>

  <h3>Типы стипендий</h3>
  <ol className="post__list">
    <li>Academic scholarships</li>
    <li>Research grants</li>
    <li>Social scholarships</li>
    <li>International programs</li>
  </ol>

  <h2>Как принять участие</h2>
  <p>Instructions for participation...</p>

  <div className="post__cta">
    <h4>Начните свой путь сегодня</h4>
    <p>Motivational text encouraging action...</p>
    <div className="post__cta-buttons">
      <AppLink to="/events" className="button button--dark">
        Все мероприятия
      </AppLink>
      <AppLink to="/organizations" className="button button--outline">
        Организации
      </AppLink>
    </div>
  </div>

  <h2>Заключение</h2>
  <p>Closing paragraph summarizing the content...</p>
</div>
```

## Resources

- Main component: `src/pages/NewsDetailPage.jsx`
- Styles: `src/index.css` (search for "Blog Post Content Styles")
- Visual guide: `BLOG_POST_VISUAL_GUIDE.md`
- Full documentation: `BLOG_POST_UPDATE.md`

## Support

For questions or issues:
1. Check the visual guide for layout examples
2. Review the CSS classes in `index.css`
3. Test on multiple devices and browsers
4. Verify data structure matches requirements

## Version

- Created: May 1, 2026
- Last Updated: May 1, 2026
- Version: 1.0.0
