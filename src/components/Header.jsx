import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AnimatedTabs } from './AnimatedTabs';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('work');

  // Map routes to tab IDs
  const routeToTab = {
    '/': 'work',
    '/about': 'about',
    '/contact': 'contact'
  };

  const tabToRoute = {
    'work': '/',
    'about': '/about',
    'contact': '/contact'
  };

  // Update active tab based on current route
  useEffect(() => {
    const currentTab = routeToTab[location.pathname] || 'work';
    setActiveTab(currentTab);
  }, [location.pathname]);

  const handleTabChange = (tabId) => {
    const route = tabToRoute[tabId];
    if (route) {
      navigate(route);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4">
      <div className="max-w-4xl mx-auto flex justify-center">
        <AnimatedTabs 
          onTabChange={handleTabChange}
          activeTab={activeTab}
        />
      </div>
    </header>
  )
}

export default Header