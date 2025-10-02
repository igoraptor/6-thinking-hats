import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SessionProvider } from './contexts/SessionContext';
import { LanguageProvider } from './contexts/LanguageContext';
import SetupScreen from './screens/SetupScreen';
import SessionScreen from './screens/SessionScreen';
import SummaryScreen from './screens/SummaryScreen';
import Header from './components/Header';
import AboutScreen from './screens/AboutScreen';

const AppContent: React.FC = () => {
  const location = useLocation();
  const showHeader = location.pathname !== '/session';

  return (
    <div className="min-h-screen flex flex-col">
      {showHeader && <Header />}
      <main className={`flex-grow flex items-center justify-center ${showHeader ? 'p-4' : ''}`}>
        <Routes>
          <Route path="/" element={<SetupScreen />} />
          <Route path="/about" element={<AboutScreen />} />
          <Route path="/session" element={<SessionScreen />} />
          <Route path="/summary" element={<SummaryScreen />} />
        </Routes>
      </main>
    </div>
  );
};


const App: React.FC = () => {
  return (
    <LanguageProvider>
      <SessionProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </SessionProvider>
    </LanguageProvider>
  );
};

export default App;