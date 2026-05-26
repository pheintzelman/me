import { useEffect, useState } from 'react'
import PortfolioHub from './components/PortfolioHub'
import UnderConstruction from './components/UnderConstruction'

function App() {
  const [isSecretRoute, setIsSecretRoute] = useState(false);

  useEffect(() => {
    const handleRoute = () => {
      // Check for /heffalump in the path or hash
      const path = window.location.pathname;
      const hash = window.location.hash;
      const isSecret = path.includes('heffalump') || hash.includes('heffalump');
      setIsSecretRoute(isSecret);
    };

    // Initial check
    handleRoute();

    // Listen for back/forward navigation
    window.addEventListener('popstate', handleRoute);
    return () => window.removeEventListener('popstate', handleRoute);
  }, []);

  return isSecretRoute ? <PortfolioHub /> : <UnderConstruction />;
}

export default App
