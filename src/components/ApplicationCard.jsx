const ApplicationCard = ({ application }) => {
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
    <div className="application-card">
      <div className="application-card__header">
        <h3 className="application-card__title">{application.eventName}</h3>
        <span className={`application-card__status ${getStatusClass(application.status)}`}>
          {getStatusLabel(application.status)}
        </span>
      </div>
      <div className="application-card__meta">
        <span className="application-card__category">{application.category}</span>
        <time className="application-card__date">
          {new Date(application.date).toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </time>
      </div>
    </div>
  );
};

export default ApplicationCard;
