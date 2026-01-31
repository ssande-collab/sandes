import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Premium } from './pages/Premium';
import { Profile } from './pages/Profile';
import { ListingDetail } from './pages/ListingDetail';

const AppContent: React.FC = () => {
  const { currentView } = useApp();

  let content;
  switch (currentView) {
    case 'LOGIN':
      return <Login />; // Login handles its own layout (full screen)
    case 'HOME':
      content = <Home />;
      break;
    case 'PREMIUM':
      content = <Premium />;
      break;
    case 'PROFILE':
      content = <Profile />;
      break;
    case 'LISTING_DETAIL':
      content = <ListingDetail />;
      break;
    default:
      content = <Home />;
  }

  return <Layout>{content}</Layout>;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;