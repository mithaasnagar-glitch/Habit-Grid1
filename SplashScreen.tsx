import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="splash-logo">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="5" y="5" width="12" height="12" rx="2" fill="currentColor" opacity="0.3" />
            <rect x="22" y="5" width="12" height="12" rx="2" fill="currentColor" opacity="0.5" />
            <rect x="39" y="5" width="12" height="12" rx="2" fill="currentColor" opacity="0.7" />
            <rect x="56" y="5" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="5" y="22" width="12" height="12" rx="2" fill="currentColor" opacity="0.5" />
            <rect x="22" y="22" width="12" height="12" rx="2" fill="currentColor" opacity="0.7" />
            <rect x="39" y="22" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="56" y="22" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="5" y="39" width="12" height="12" rx="2" fill="currentColor" opacity="0.7" />
            <rect x="22" y="39" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="39" y="39" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="56" y="39" width="12" height="12" rx="2" fill="currentColor" opacity="0.3" />
            <rect x="5" y="56" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="22" y="56" width="12" height="12" rx="2" fill="currentColor" />
            <rect x="39" y="56" width="12" height="12" rx="2" fill="currentColor" opacity="0.5" />
            <rect x="56" y="56" width="12" height="12" rx="2" fill="currentColor" opacity="0.3" />
          </svg>
        </div>
        <h1 className="splash-title">Habit Grid</h1>
        <p className="splash-tagline">Build consistency, one box at a time</p>
      </div>
    </div>
  );
};
