import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Recycle, Scan, BarChart3, Store, Settings } from 'lucide-react';
import { useAccount } from 'wagmi';

const Header = ({ activeTab, setActiveTab, userRole, setUserRole }) => {
  const { isConnected } = useAccount();

  const navItems = [
    { id: 'home', label: 'Home', icon: Recycle },
    { id: 'scan', label: 'Scan', icon: Scan, requiresConnection: true },
    { id: 'dashboard', label: userRole === 'partner' ? 'Partner Hub' : 'Dashboard', icon: BarChart3, requiresConnection: true },
    { id: 'marketplace', label: 'Marketplace', icon: Store, requiresConnection: true },
  ];

  return (
    <header className="bg-surface shadow-card sticky top-0 z-50">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Recycle className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-text">EcoMint</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(({ id, label, icon: Icon, requiresConnection }) => {
              if (requiresConnection && !isConnected) return null;
              
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                    activeTab === id
                      ? 'text-primary bg-green-50'
                      : 'text-text hover:text-primary hover:bg-green-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {isConnected && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUserRole(userRole === 'user' ? 'partner' : 'user')}
                  className="p-2 rounded-md hover:bg-green-50 transition-colors duration-200"
                  title={`Switch to ${userRole === 'user' ? 'Partner' : 'User'} mode`}
                >
                  <Settings className="w-4 h-4 text-text" />
                </button>
                <span className="text-sm text-gray-600 hidden sm:block">
                  {userRole === 'user' ? 'User' : 'Partner'} Mode
                </span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        {isConnected && (
          <div className="md:hidden border-t border-gray-200 py-2">
            <div className="flex justify-around">
              {navItems.map(({ id, label, icon: Icon, requiresConnection }) => {
                if (requiresConnection && !isConnected) return null;
                
                return (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`flex flex-col items-center gap-1 px-2 py-2 rounded-md transition-colors duration-200 ${
                      activeTab === id
                        ? 'text-primary'
                        : 'text-text hover:text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;