import React, { useState } from 'react';
import { Welcome } from './components/Welcome';
import Navigation from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Chat } from './components/Chat';
import { AIChatBot } from './components/AIChatBot';
import { Documents } from './components/Documents';
import { Profile } from './components/Profile';
import { Screen, UserRole } from './types';
import { storage } from './services/storage';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.WELCOME);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.GUEST);

  const handleLogout = () => {
    storage.logout();
    setUserRole(UserRole.GUEST);
    setCurrentScreen(Screen.WELCOME);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.WELCOME:
        return <Welcome onNavigate={setCurrentScreen} onSetRole={setUserRole} />;
      case Screen.DASHBOARD:
        return <Dashboard role={userRole} onNavigate={setCurrentScreen} />;
      case Screen.CHAT:
        return <Chat />;
      case Screen.AI_ASSISTANT:
        return <AIChatBot />;
      case Screen.DOCUMENTS:
        return <Documents />;
      case Screen.PROFILE:
        return <Profile onLogout={handleLogout} />;
      default:
        return <Dashboard role={userRole} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="relative h-screen w-full max-w-md mx-auto overflow-hidden bg-[#F2F2F7] font-sans shadow-2xl sm:rounded-[3rem] sm:my-8 sm:h-[calc(100vh-64px)] sm:border-[8px] border-white">
      
      {/* Liquid Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content Area */}
      <main className="h-full w-full relative z-10">
        {renderScreen()}
      </main>

      {/* Bottom Navigation - Only show if not on Welcome/Login screens */}
      {currentScreen !== Screen.WELCOME && (
        <Navigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
    </div>
  );
};

export default App;
