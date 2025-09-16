import React, { useState } from 'react';
import { Users, CheckCircle, Clock, TrendingUp, DollarSign, Eye, Settings } from 'lucide-react';

const PartnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [validationCode, setValidationCode] = useState('');

  // Mock partner data
  const partnerData = {
    name: 'GreenBean Cafe',
    totalValidations: 1247,
    pendingValidations: 23,
    monthlyRewards: 3420,
    activePromotions: 2
  };

  const pendingValidations = [
    {
      id: 'VAL001',
      userId: 'user_456',
      userWallet: '0x742d...a9f2',
      item: 'Plastic Bottle',
      weight: 0.5,
      timestamp: '2024-01-15 14:30',
      reward: 2.5
    },
    {
      id: 'VAL002',
      userId: 'user_789',
      userWallet: '0x891c...b8e1',
      item: 'Aluminum Can',
      weight: 0.2,
      timestamp: '2024-01-15 13:45',
      reward: 1.6
    },
    {
      id: 'VAL003',
      userId: 'user_123',
      userWallet: '0x234f...c7d9',
      item: 'Glass Bottle',
      weight: 0.8,
      timestamp: '2024-01-15 12:15',
      reward: 2.4
    }
  ];

  const recentValidations = [
    {
      id: 'VAL004',
      userId: 'user_555',
      item: 'Plastic Bottle',
      weight: 0.3,
      reward: 1.5,
      timestamp: '2024-01-15 10:20',
      status: 'approved'
    },
    {
      id: 'VAL005',
      userId: 'user_666',
      item: 'Paper Cup',
      weight: 0.1,
      reward: 0.5,
      timestamp: '2024-01-15 09:45',
      status: 'approved'
    }
  ];

  const promotions = [
    {
      id: 1,
      name: '20% Coffee Discount',
      description: 'Get 20% off your next coffee purchase',
      cost: 25,
      redemptions: 45,
      isActive: true
    },
    {
      id: 2,
      name: 'Free Pastry',
      description: 'Free pastry with any coffee purchase',
      cost: 30,
      redemptions: 23,
      isActive: true
    }
  ];

  const handleValidateRecycling = (validation) => {
    // Simulate validation process
    alert(`Validated recycling for ${validation.userWallet}. ${validation.reward} ECO tokens will be transferred.`);
  };

  const handleQuickValidation = () => {
    if (!validationCode.trim()) return;
    
    // Simulate quick validation
    alert(`Validation code ${validationCode} processed successfully!`);
    setValidationCode('');
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Partner Dashboard</h1>
        <p className="text-gray-600">Welcome back, {partnerData.name}</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <CheckCircle className="w-8 h-8 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{partnerData.totalValidations}</div>
          <div className="text-sm text-gray-600">Total Validations</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Clock className="w-8 h-8 text-accent" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{partnerData.pendingValidations}</div>
          <div className="text-sm text-gray-600">Pending Validations</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{partnerData.monthlyRewards}</div>
          <div className="text-sm text-gray-600">Monthly Rewards Issued</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{partnerData.activePromotions}</div>
          <div className="text-sm text-gray-600">Active Promotions</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'overview'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('validations')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'validations'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Validations
        </button>
        <button
          onClick={() => setActiveTab('promotions')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'promotions'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Promotions
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Validation */}
          <div className="card">
            <h2 className="text-xl font-bold text-text mb-4">Quick Validation</h2>
            <p className="text-gray-600 mb-4">Enter a user's validation code to quickly approve their recycling</p>
            
            <div className="flex gap-3">
              <input
                type="text"
                value={validationCode}
                onChange={(e) => setValidationCode(e.target.value)}
                placeholder="Enter validation code (e.g., VAL001)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
              />
              <button
                onClick={handleQuickValidation}
                disabled={!validationCode.trim()}
                className="btn-primary"
              >
                Validate
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-bold text-text mb-4">Recent Validations</h2>
            <div className="space-y-3">
              {recentValidations.map((validation) => (
                <div key={validation.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <div className="font-medium text-text">{validation.item}</div>
                    <div className="text-sm text-gray-600">{validation.timestamp}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-primary">+{validation.reward} ECO</div>
                    <div className="text-sm text-green-600">Approved</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Validations Tab */}
      {activeTab === 'validations' && (
        <div className="card">
          <h2 className="text-xl font-bold text-text mb-6">Pending Validations</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Validation ID</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">User Wallet</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Item</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Weight</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Reward</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Timestamp</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingValidations.map((validation) => (
                  <tr key={validation.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-text">{validation.id}</td>
                    <td className="py-3 px-4 text-gray-600 font-mono text-sm">{validation.userWallet}</td>
                    <td className="py-3 px-4 text-gray-600">{validation.item}</td>
                    <td className="py-3 px-4 text-gray-600">{validation.weight}kg</td>
                    <td className="py-3 px-4 text-primary font-medium">{validation.reward} ECO</td>
                    <td className="py-3 px-4 text-gray-600 text-sm">{validation.timestamp}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleValidateRecycling(validation)}
                        className="bg-primary text-white px-3 py-1 rounded-md text-sm hover:bg-green-600 transition-colors duration-200"
                      >
                        Approve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Promotions Tab */}
      {activeTab === 'promotions' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-xl font-bold text-text mb-6">Active Promotions</h2>
            <div className="space-y-4">
              {promotions.map((promotion) => (
                <div key={promotion.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-text">{promotion.name}</h3>
                      <p className="text-sm text-gray-600">{promotion.description}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      promotion.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {promotion.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Cost: {promotion.cost} ECO tokens
                    </div>
                    <div className="text-sm text-gray-600">
                      {promotion.redemptions} redemptions
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn-primary w-full mt-4">
              Create New Promotion
            </button>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-text mb-6">Analytics</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">This Month's Validations</span>
                <span className="font-bold text-text">342</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Average Processing Time</span>
                <span className="font-bold text-text">4.2 minutes</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">User Satisfaction</span>
                <span className="font-bold text-text">4.8/5.0</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-600">Total Rewards Issued</span>
                <span className="font-bold text-text">8,420 ECO</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PartnerDashboard;