import AppLink from './AppLink';

const footerColumns = [
  ['Стажировки', 'Олимпиады', 'Стипендии'],
  ['Хакатоны', 'Форумы', 'Конкурсы'],
  ['Встречи', 'Организации', 'Волонтерство'],
  ['База знаний', 'Блог', 'Контакты'],
];

const legalLinks = [
  'Политика cookies',
  'Правила платформы',
  'Персональные данные',
];
const socialLinks = ['VK', 'Telegram', 'YouTube', 'Rutube', 'Дзен'];

function Footer() {
  return (
    <footer className="main-footer">
      <div className="inner">
        <div className="main-footer__top">
          <AppLink
            to="/"
            className="logo logo--footer"
            aria-label="Дела молодежи"
          >
            Дела молодежи
          </AppLink>
          <div className="main-footer__grid">
            {footerColumns.map((column) => (
              <ul key={column[0]}>
                {column.map((label) => (
                  <li key={label}>
                    <AppLink href="#" aria-label={label}>
                      {label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <div className="main-footer__bottom">
          <ul className="inline-links">
            {legalLinks.map((link) => (
              <li key={link}>
                <AppLink href="#">{link}</AppLink>
              </li>
            ))}
          </ul>
          <ul className="inline-links">
            <li className="inline-links__label">Связь:</li>
            {socialLinks.map((link) => (
              <li key={link}>
                <AppLink href="#">{link}</AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
