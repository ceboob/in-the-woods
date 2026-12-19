import { useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const PageLoader = () => {
  const { pathname } = useLocation();

  if (pathname !== '/') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-forest border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="home-loading" role="status" aria-label="Ładowanie strony głównej">
      <BrandLogo className="home-loading__logo" />
      <div className="home-loading__track" role="progressbar" aria-label="Ładowanie strony">
        <div className="home-loading__bar" />
      </div>
      <span className="home-loading__label">Ładowanie strony</span>
    </div>
  );
};

export default PageLoader;
