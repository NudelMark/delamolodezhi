import { useState } from 'react';

const ProfilePage = ({ activeTab, setActiveTab }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    username: 'ilez-aziz',
    displayName: 'Ду Хайхан',
    url: 'https://alibaba.com',
    userType: 'freelance',
    country: 'ru',
    bio: 'Руководитель отдела креативных технологий и дизайна в Alibaba Cloud. Мультидисциплинарный дизайнер/разработчик.',
    avatar: 'https://assets.awwwards.com/awards/avatar/5423/548f2d040742e.jpeg',
    location: 'Шанхай, Китай',
    twitter: '',
    facebook: '',
    linkedin: '',
    instagram: '',
    tiktok: '',
  });

  const [applications] = useState([
    {
      id: 1,
      eventName: 'Хакатон "Цифровой прорыв 2026"',
      status: 'pending',
      date: '2026-04-15',
      category: 'Хакатоны',
    },
    {
      id: 2,
      eventName: 'Стажировка в Яндекс',
      status: 'approved',
      date: '2026-03-20',
      category: 'Стажировки',
    },
    {
      id: 3,
      eventName: 'Олимпиада "Я - профессионал"',
      status: 'rejected',
      date: '2026-02-10',
      category: 'Олимпиады',
    },
  ]);

  const [achievements] = useState([
    {
      id: 1,
      title: 'Победитель хакатона',
      description: 'Первое место в номинации "Лучший проект"',
      date: '2025-11-20',
      icon: '🏆',
    },
    {
      id: 2,
      title: 'Сертификат участника',
      description: 'Форум "Территория смыслов"',
      date: '2025-08-15',
      icon: '📜',
    },
    {
      id: 3,
      title: 'Стипендиат',
      description: 'Стипендия Президента РФ',
      date: '2025-09-01',
      icon: '⭐',
    },
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Saving profile data:', userData);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'На рассмотрении';
      case 'approved':
        return 'Одобрено';
      case 'rejected':
        return 'Отклонено';
      default:
        return status;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      default:
        return '';
    }
  };

  return (
    <div className="profile-page">
      <div className="inner">
        {/* Profile Header Section */}
        <div className="profile-header-section">
          <div className="profile-header-content">
            <figure className="profile-header-avatar-wrapper">
              <img 
                className="profile-header-avatar" 
                src={userData.avatar} 
                width="120" 
                height="120" 
                alt={userData.displayName} 
              />
            </figure>
            <div className="profile-header-info">
              <h1 className="profile-header-name">{userData.displayName}</h1>
              <div className="profile-header-meta">
                <span className="profile-header-location">{userData.location}</span>
                {userData.url && (
                  <>
                    <span className="profile-header-separator">•</span>
                    <a href={userData.url} target="_blank" rel="noopener noreferrer" className="profile-header-url">
                      {userData.url.replace(/^https?:\/\//, '')}
                    </a>
                  </>
                )}
              </div>
              <p className="profile-header-bio">{userData.bio}</p>
            </div>
          </div>
          {activeTab === 'info' && !isEditing && (
            <button onClick={handleEdit} className="profile-edit-button">
              Редактировать профиль
            </button>
          )}
        </div>

        {/* Main Content */}
        {activeTab === 'info' && (
          <div className="profile-info-section">
            <div className="profile-info-header">
              <div>
                <h2 className="profile-info-title">Информация профиля</h2>
                <p className="profile-info-subtitle">Основные данные вашего аккаунта</p>
              </div>
              {!isEditing ? (
                <button onClick={handleEdit} className="profile-edit-btn">
                  Редактировать
                </button>
              ) : (
                <div className="profile-edit-actions">
                  <button onClick={handleSave} className="profile-save-btn">
                    Сохранить
                  </button>
                  <button onClick={handleCancel} className="profile-cancel-btn">
                    Отмена
                  </button>
                </div>
              )}
            </div>

            {!isEditing ? (
              <div className="profile-view-mode">
                <div className="profile-info-grid">
                  <div className="profile-info-item">
                    <label className="profile-info-label">Имя пользователя</label>
                    <p className="profile-info-value">{userData.username}</p>
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Отображаемое имя</label>
                    <p className="profile-info-value">{userData.displayName}</p>
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">URL-адрес</label>
                    <p className="profile-info-value">{userData.url || '—'}</p>
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Тип</label>
                    <p className="profile-info-value">
                      {userData.userType === 'freelance' ? 'Частное лицо / Фрилансер' : userData.userType}
                    </p>
                  </div>

                  <div className="profile-info-item profile-info-item--full">
                    <label className="profile-info-label">Описание</label>
                    <p className="profile-info-value">{userData.bio}</p>
                  </div>

                  <div className="profile-info-item profile-info-item--full">
                    <label className="profile-info-label">Социальные сети</label>
                    <div className="profile-social-links">
                      {userData.twitter && <a href={`https://twitter.com/${userData.twitter}`} target="_blank" rel="noopener noreferrer">Twitter</a>}
                      {userData.facebook && <a href={`https://facebook.com/${userData.facebook}`} target="_blank" rel="noopener noreferrer">Facebook</a>}
                      {userData.linkedin && <a href={`https://linkedin.com/${userData.linkedin}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
                      {userData.instagram && <a href={`https://instagram.com/${userData.instagram}`} target="_blank" rel="noopener noreferrer">Instagram</a>}
                      {userData.tiktok && <a href={`https://tiktok.com/@${userData.tiktok}`} target="_blank" rel="noopener noreferrer">TikTok</a>}
                      {!userData.twitter && !userData.facebook && !userData.linkedin && !userData.instagram && !userData.tiktok && (
                        <span className="profile-info-empty">Не указаны</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="profile-edit-mode">
                <div className="profile-info-grid">
                  <div className="profile-info-item">
                    <label className="profile-info-label">Имя пользователя</label>
                    <input
                      type="text"
                      name="username"
                      value={editedData.username}
                      onChange={handleInputChange}
                      className="profile-info-input"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Отображаемое имя</label>
                    <input
                      type="text"
                      name="displayName"
                      value={editedData.displayName}
                      onChange={handleInputChange}
                      className="profile-info-input"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">URL-адрес</label>
                    <input
                      type="text"
                      name="url"
                      value={editedData.url}
                      onChange={handleInputChange}
                      className="profile-info-input"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Тип</label>
                    <select
                      name="userType"
                      value={editedData.userType}
                      onChange={handleInputChange}
                      className="profile-info-input"
                    >
                      <option value="collective">Агентство</option>
                      <option value="studio">Студия</option>
                      <option value="freelance">Частное лицо / Фрилансер</option>
                    </select>
                  </div>

                  <div className="profile-info-item profile-info-item--full">
                    <label className="profile-info-label">Описание</label>
                    <textarea
                      name="bio"
                      value={editedData.bio}
                      onChange={handleInputChange}
                      className="profile-info-textarea"
                      rows={4}
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Twitter</label>
                    <input
                      type="text"
                      name="twitter"
                      value={editedData.twitter}
                      onChange={handleInputChange}
                      className="profile-info-input"
                      placeholder="username"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">LinkedIn</label>
                    <input
                      type="text"
                      name="linkedin"
                      value={editedData.linkedin}
                      onChange={handleInputChange}
                      className="profile-info-input"
                      placeholder="username"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">Instagram</label>
                    <input
                      type="text"
                      name="instagram"
                      value={editedData.instagram}
                      onChange={handleInputChange}
                      className="profile-info-input"
                      placeholder="username"
                    />
                  </div>

                  <div className="profile-info-item">
                    <label className="profile-info-label">TikTok</label>
                    <input
                      type="text"
                      name="tiktok"
                      value={editedData.tiktok}
                      onChange={handleInputChange}
                      className="profile-info-input"
                      placeholder="username"
                    />
                  </div>
                </div>
              </form>
            )}
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="profile-content">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Мои заявки</h2>
              <p className="profile-section-subtitle">
                Всего заявок: {applications.length}
              </p>
            </div>

            <div className="profile-applications">
              {applications.map((app) => (
                <ApplicationCard key={app.id} application={app} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="profile-content">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Достижения</h2>
              <p className="profile-section-subtitle">
                Всего достижений: {achievements.length}
              </p>
            </div>

            <div className="profile-achievements">
              {achievements.map((achievement) => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div className="profile-content">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Достижения</h2>
            </div>

            <div className="profile-cards-grid">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="achievement-card">
                  <div className="achievement-card-icon">{achievement.icon}</div>
                  <div className="achievement-card-content">
                    <h3 className="achievement-card-title">{achievement.title}</h3>
                    <p className="achievement-card-description">{achievement.description}</p>
                    <span className="achievement-card-date">
                      {new Date(achievement.date).toLocaleDateString('ru-RU', { 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="profile-content">
            <div className="profile-section-header">
              <h2 className="profile-section-title">Настройки</h2>
            </div>

            <div className="profile-settings">
              <div className="profile-settings-group">
                <h3 className="profile-settings-title">Уведомления</h3>
                <label className="profile-settings-item">
                  <input type="checkbox" defaultChecked />
                  <span>Email уведомления о новых возможностях</span>
                </label>
                <label className="profile-settings-item">
                  <input type="checkbox" defaultChecked />
                  <span>Уведомления о статусе заявок</span>
                </label>
                <label className="profile-settings-item">
                  <input type="checkbox" />
                  <span>Рассылка новостей и обновлений</span>
                </label>
              </div>

              <div className="profile-settings-group">
                <h3 className="profile-settings-title">Безопасность</h3>
                <button className="profile-settings-button">
                  Изменить пароль
                </button>
              </div>

              <div className="profile-settings-group">
                <h3 className="profile-settings-title">Приватность</h3>
                <label className="profile-settings-item">
                  <input type="checkbox" defaultChecked />
                  <span>Показывать мой профиль в поиске</span>
                </label>
                <label className="profile-settings-item">
                  <input type="checkbox" defaultChecked />
                  <span>Разрешить организациям связываться со мной</span>
                </label>
              </div>

              <div className="profile-settings-group profile-settings-danger">
                <h3 className="profile-settings-title">Опасная зона</h3>
                <button className="profile-settings-button profile-settings-button--danger">
                  Удалить аккаунт
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
