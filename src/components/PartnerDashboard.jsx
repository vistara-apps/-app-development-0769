import React, { useState } from 'react';
import { Building2, CheckCircle, TrendingUp, Settings, Users, DollarSign } from 'lucide-react';

const PartnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [validations, setValidations] = useState([
    { id: 1, userId: 'user123', item: 'Plastic Bottle', weight: 0.5, status: 'pending', timestamp: '2024-01-15 14:30' },
    { id: 2, userId: 'user456', item: 'Aluminum Can', weight: 0.3, status: 'approved', timestamp: '2024-01-15 14:25' },
    { id: 3, userId: 'user789', item: 'Glass Bottle', weight: 0.8, status: 'pending', timestamp: '2024-01-15 14:20' },
  ]);

  const handleValidation = (validationId, action) => {
    setValidations(prev => 
      prev.map(v => 
        v.id === validationId 
          ? { ...v, status: action === 'approve' ? 'approved' : 'rejected' }
          : v
      )
    );
  };

  const stats = {
    totalValidations: 1248,
    pendingValidations: validations.filter(v => v.status === 'pending').length,
    tokensDistributed: 45250,
    activeUsers: 324,
    revenue: 1580
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="card text-center">
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{stats.totalValidations}</div>
          <div className="text-sm text-gray-600">Total Validations</div>
        </div>
        
        <div className="card text-center">
          <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{stats.activeUsers}</div>
          <div className="text-sm text-gray-600">Active Users</div>
        </div>
        
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{stats.tokensDistributed.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Tokens Distributed</div>
        </div>
        
        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">${stats.revenue}</div>
          <div className="text-sm text-gray-600">Monthly Revenue</div>
        </div>
        
        <div className="card text-center">
          <Building2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{stats.pendingValidations}</div>
          <div className="text-sm text-gray-600">Pending Reviews</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'Validation approved', user: 'user123', time: '5 min ago', amount: '+25 ECO' },
            { action: 'New user signup', user: 'user999', time: '12 min ago', amount: null },
            { action: 'Validation approved', user: 'user456', time: '18 min ago', amount: '+30 ECO' },
            { action: 'Reward redemption', user: 'user789', time: '25 min ago', amount: '-500 ECO' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-sm">{activity.action}</div>
                <div className="text-xs text-gray-500">User: {activity.user} • {activity.time}</div>
              </div>
              {activity.amount && (
                <div className={`font-semibold ${activity.amount.includes('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {activity.amount}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <button 
          onClick={() => setActiveTab('validations')}
          className="card hover:shadow-lg transition-shadow text-center"
        >
          <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <h4 className="font-semibold">Review Validations</h4>
          <p className="text-sm text-gray-600">{stats.pendingValidations} pending</p>
        </button>
        
        <button 
          onClick={() => setActiveTab('rewards')}
          className="card hover:shadow-lg transition-shadow text-center"
        >
          <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h4 className="font-semibold">Manage Rewards</h4>
          <p className="text-sm text-gray-600">Add new offers</p>
        </button>
        
        <button 
          onClick={() => setActiveTab('settings')}
          className="card hover:shadow-lg transition-shadow text-center"
        >
          <Settings className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <h4 className="font-semibold">Settings</h4>
          <p className="text-sm text-gray-600">Configure partner options</p>
        </button>
      </div>
    </div>
  );

  const renderValidations = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Validation Queue</h3>
        <div className="text-sm text-gray-600">
          {validations.filter(v => v.status === 'pending').length} pending validations
        </div>
      </div>

      <div className="space-y-3">
        {validations.map((validation) => (
          <div key={validation.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium">{validation.userId.slice(-3)}</span>
                </div>
                <div>
                  <div className="font-medium">{validation.item}</div>
                  <div className="text-sm text-gray-600">
                    Weight: {validation.weight}kg • {validation.timestamp}
                  </div>
                  <div className="text-xs text-gray-500">User ID: {validation.userId}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  validation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  validation.status === 'approved' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {validation.status}
                </div>
                
                {validation.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleValidation(validation.id, 'approve')}
                      className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleValidation(validation.id, 'reject')}
                      className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRewards = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold">Reward Management</h3>
        <button className="btn-primary">Add New Reward</button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {[
          { name: '10% Store Discount', cost: 500, active: true, redeemed: 45 },
          { name: 'Free Coffee', cost: 300, active: true, redeemed: 128 },
          { name: '15% Product Discount', cost: 750, active: false, redeemed: 23 },
        ].map((reward, index) => (
          <div key={index} className="card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold">{reward.name}</h4>
                <p className="text-sm text-gray-600">{reward.cost} ECO tokens</p>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs ${
                reward.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
              }`}>
                {reward.active ? 'Active' : 'Inactive'}
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-3">
              Redeemed {reward.redeemed} times
            </div>
            <div className="flex space-x-2">
              <button className="btn-secondary text-sm py-1 px-3">Edit</button>
              <button className={`text-sm py-1 px-3 rounded-lg ${
                reward.active ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
              }`}>
                {reward.active ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Partner Settings</h3>
      
      <div className="card">
        <h4 className="font-semibold mb-4">Business Information</h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
            <input type="text" className="input-field" defaultValue="Green Market Co." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
            <input type="email" className="input-field" defaultValue="partner@greenmarket.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subscription Tier</label>
            <select className="input-field">
              <option>Basic - $50/month</option>
              <option>Pro - $150/month</option>
              <option>Enterprise - $500/month</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">API Key</label>
            <input type="text" className="input-field" defaultValue="pk_live_xxxxxxxxxxxx" readOnly />
          </div>
        </div>
      </div>

      <div className="card">
        <h4 className="font-semibold mb-4">Validation Settings</h4>
        <div className="space-y-4">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" defaultChecked />
            <span className="text-sm">Auto-approve validations under 1kg</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            <span className="text-sm">Require photo verification for all items</span>
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" defaultChecked />
            <span className="text-sm">Send email notifications for new validations</span>
          </label>
        </div>
      </div>

      <button className="btn-primary">Save Settings</button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Partner Dashboard</h2>
        <p className="text-gray-600">Manage your recycling validation and reward programs</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {[
            { key: 'overview', label: 'Overview', icon: TrendingUp },
            { key: 'validations', label: 'Validations', icon: CheckCircle },
            { key: 'rewards', label: 'Rewards', icon: Users },
            { key: 'settings', label: 'Settings', icon: Settings },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === key
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'validations' && renderValidations()}
      {activeTab === 'rewards' && renderRewards()}
      {activeTab === 'settings' && renderSettings()}
    </div>
  );
};

export default PartnerDashboard;