import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Leaf, Menu } from 'lucide-react';

const Header = ({ activeTab, setActiveTab }) => {
  const { isConnected } = useAccount();

  return (
    <header className="bg-white/90 backdrop-blur-sm sticky top-0 z-50 border-b border-green-100">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setActiveTab('home')}
          >
            <div className="p-2 bg-green-600 rounded-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">EcoMint</h1>
              <p className="text-xs text-gray-600">Recycle. Earn. Repeat.</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {[
              { key: 'home', label: 'Home' },
              { key: 'scan', label: 'Scan & Earn' },
              { key: 'balance', label: 'My Tokens' },
              { key: 'marketplace', label: 'Marketplace' },
              { key: 'impact', label: 'Impact' },
              { key: 'partner', label: 'Partners' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === key
                    ? 'bg-green-600 text-white'
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;