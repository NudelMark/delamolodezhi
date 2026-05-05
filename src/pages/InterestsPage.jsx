import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InterestsSelector from '../components/InterestsSelector';

function InterestsPage() {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState([]);

  const handleComplete = (interests) => {
    setSelectedInterests(interests);
    console.log('Selected interests:', interests);
    // Можно перенаправить на другую страницу
    // navigate('/profile');
    alert(`Вы выбрали ${interests.length} интересов!`);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <InterestsSelector onComplete={handleComplete} minSelection={3} />
    </div>
  );
}

export default InterestsPage;
