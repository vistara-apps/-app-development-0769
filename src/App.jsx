import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Hero from './components/Hero';
import ScanInterface from './components/ScanInterface';
import TokenBalance from './components/TokenBalance';
import Marketplace from './components/Marketplace';
import ImpactDashboard from './components/ImpactDashboard';
import PartnerDashboard from './components/PartnerDashboard';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [userTokens, setUserTokens] = useState(1250);
  const [userNFTs, setUserNFTs] = useState([
    { id: 1, name: 'Bottle Recycler', image: '🍶', rarity: 'common' },
    { id: 2, name: 'Paper Champion', image: '📄', rarity: 'rare' },
  ]);
  const [recyclingHistory, setRecyclingHistory] = useState([
    { id: 1, item: 'Plastic Bottle', weight: 0.5, tokens: 25, date: '2024-01-15' },
    { id: 2, item: 'Aluminum Can', weight: 0.3, tokens: 30, date: '2024-01-14' },
    { id: 3, item: 'Glass Bottle', weight: 0.8, tokens: 40, date: '2024-01-13' },
  ]);

  const { isConnected } = useAccount();

  const handleScanComplete = (item, weight, tokensEarned) => {
    setUserTokens(prev => prev + tokensEarned);
    setRecyclingHistory(prev => [
      {
        id: Date.now(),
        item,
        weight,
        tokens: tokensEarned,
        date: new Date().toISOString().split('T')[0]
      },
      ...prev
    ]);
  };

  const handleRedemption = (cost) => {
    setUserTokens(prev => prev - cost);
  };

  const renderContent = () => {
    if (!isConnected && activeTab !== 'home') {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center p-8">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Wallet Connection Required</h3>
            <p className="text-gray-500">Please connect your wallet to access this feature</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'scan':
        return <ScanInterface onScanComplete={handleScanComplete} />;
      case 'balance':
        return <TokenBalance tokens={userTokens} nfts={userNFTs} history={recyclingHistory} />;
      case 'marketplace':
        return <Marketplace userTokens={userTokens} onRedemption={handleRedemption} />;
      case 'impact':
        return <ImpactDashboard history={recyclingHistory} />;
      case 'partner':
        return <PartnerDashboard />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {renderContent()}
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 lg:hidden">
        <div className="flex justify-around py-2">
          {[
            { key: 'home', icon: '🏠', label: 'Home' },
            { key: 'scan', icon: '📷', label: 'Scan' },
            { key: 'balance', icon: '💰', label: 'Balance' },
            { key: 'marketplace', icon: '🛒', label: 'Shop' },
            { key: 'impact', icon: '🌱', label: 'Impact' },
          ].map(({ key, icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                activeTab === key ? 'text-green-600 bg-green-50' : 'text-gray-500'
              }`}
            >
              <span className="text-xl mb-1">{icon}</span>
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;