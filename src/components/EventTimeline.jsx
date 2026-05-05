import { useEffect, useRef } from 'react';

const EventTimeline = ({ timeline }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll('.timeline-item');
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  if (!timeline || timeline.length === 0) return null;

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'timeline-item--completed';
      case 'active':
        return 'timeline-item--active';
      case 'upcoming':
        return 'timeline-item--upcoming';
      default:
        return '';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Завершено';
      case 'active':
        return 'Идет сейчас';
      case 'upcoming':
        return 'Скоро';
      default:
        return '';
    }
  };

  return (
    <div className="event-timeline" ref={sectionRef}>
      <div className="timeline-line"></div>
      <div className="timeline-items">
        {timeline.map((item, index) => (
          <div
            key={item.id}
            className={`timeline-item ${getStatusClass(item.status)}`}
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="timeline-item__marker">
              <div className="timeline-item__dot"></div>
            </div>
            <div className="timeline-item__content">
              <div className="timeline-item__header">
                <h3 className="timeline-item__stage">{item.stage}</h3>
                {item.status && (
                  <span
                    className={`timeline-item__status timeline-item__status--${item.status}`}
                  >
                    {getStatusLabel(item.status)}
                  </span>
                )}
              </div>
              <div className="timeline-item__dates">
                {item.dateStart === item.dateEnd ? (
                  <span>{item.dateStart}</span>
                ) : (
                  <span>
                    {item.dateStart} — {item.dateEnd}
                  </span>
                )}
              </div>
              {item.description && (
                <p className="timeline-item__description">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventTimeline;
