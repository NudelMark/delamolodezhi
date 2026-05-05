import { useEffect, useRef } from 'react';

const EventOrganizers = ({ organizers }) => {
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

    const cards = sectionRef.current?.querySelectorAll('.organizer-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  if (!organizers || organizers.length === 0) return null;

  return (
    <div className="event-organizers" ref={sectionRef}>
      <div className="event-organizers__grid">
        {organizers.map((organizer, index) => (
          <div
            key={organizer.id}
            className="organizer-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="organizer-card__avatar">
              <img src={organizer.avatar} alt={organizer.name} loading="lazy" />
            </div>
            <div className="organizer-card__info">
              <h3 className="organizer-card__name">{organizer.name}</h3>
              {organizer.role && (
                <p className="organizer-card__role">{organizer.role}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventOrganizers;
