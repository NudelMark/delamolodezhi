import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const PageTransition = ({ children }) => {
  const [displayLocation, setDisplayLocation] = useState(useLocation());
  const [transitionStage, setTransitionStage] = useState('fadeIn');
  const location = useLocation();

  useEffect(() => {
    if (location !== displayLocation) {
      // start fadeOut — keep animation very short for snappy feel
      setTransitionStage('fadeOut');
    }
  }, [location, displayLocation]);

  useEffect(() => {
    // We rely on the CSS animationend to swap content. This avoids JS timers
    // which can cause jank — animationend handler below will set displayLocation
    // when fadeOut finishes.
  }, [transitionStage, location]);

  return (
    <div
      className={`page-transition ${transitionStage}`}
      onAnimationEnd={(e) => {
        // only handle the element's own animation end
        if (e.target !== e.currentTarget) return;
        if (transitionStage === 'fadeOut') {
          setDisplayLocation(location);
          // immediately switch to fadeIn; keep animation very short in CSS
          setTransitionStage('fadeIn');
        }
      }}
    >
      {children}
    </div>
  );
};

export default PageTransition;
