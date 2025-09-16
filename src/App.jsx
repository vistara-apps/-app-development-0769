import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Scanner from './components/Scanner';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import PartnerDashboard from './components/PartnerDashboard';
import { useAccount } from 'wagmi';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [userRole, setUserRole] = useState('user'); // 'user' or 'partner'
  const { isConnected } = useAccount();

  const renderContent = () => {
    if (!isConnected && activeTab !== 'home') {
      return <Hero />;
    }

    switch (activeTab) {
      case 'home':
        return <Hero />;
      case 'scan':
        return <Scanner />;
      case 'dashboard':
        return userRole === 'partner' ? <PartnerDashboard /> : <Dashboard />;
      case 'marketplace':
        return <Marketplace />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        userRole={userRole}
        setUserRole={setUserRole}
      />
      <main className="container max-w-6xl mx-auto px-6">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;