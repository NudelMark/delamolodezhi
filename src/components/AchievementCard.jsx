const AchievementCard = ({ achievement }) => {
  return (
    <div className="achievement-card">
      <div className="achievement-card__icon">{achievement.icon}</div>
      <div className="achievement-card__content">
        <h3 className="achievement-card__title">{achievement.title}</h3>
        <p className="achievement-card__description">{achievement.description}</p>
        <time className="achievement-card__date">
          {new Date(achievement.date).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </time>
      </div>
    </div>
  );
};

export default AchievementCard;
