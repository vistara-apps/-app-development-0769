import React from 'react';
import { TrendingUp, Award, Target, Users } from 'lucide-react';

const ImpactDashboard = ({ history }) => {
  // Calculate impact metrics
  const totalWeight = history.reduce((sum, event) => sum + event.weight, 0);
  const carbonSaved = totalWeight * 2.3; // Approximate CO2 savings per kg recycled
  const energySaved = totalWeight * 1.5; // Approximate kWh saved per kg recycled
  
  const monthlyData = [
    { month: 'Jan', weight: 2.3, tokens: 150 },
    { month: 'Feb', weight: 3.1, tokens: 200 },
    { month: 'Mar', weight: 1.8, tokens: 120 },
    { month: 'Apr', weight: 4.2, tokens: 280 },
    { month: 'May', weight: 3.8, tokens: 250 },
    { month: 'Jun', weight: 5.1, tokens: 350 },
  ];

  const leaderboard = [
    { rank: 1, name: 'EcoWarrior2024', weight: 45.2, tokens: 2890 },
    { rank: 2, name: 'GreenThumb', weight: 38.7, tokens: 2450 },
    { rank: 3, name: 'RecycleKing', weight: 32.1, tokens: 2100 },
    { rank: 4, name: 'You', weight: totalWeight, tokens: history.reduce((sum, e) => sum + e.tokens, 0) },
    { rank: 5, name: 'PlanetSaver', weight: 28.3, tokens: 1850 },
  ];

  const achievements = [
    { 
      id: 1, 
      name: 'First Recycle', 
      description: 'Complete your first recycling action',
      completed: history.length > 0,
      icon: '🌱'
    },
    {
      id: 2,
      name: 'Green Warrior',
      description: 'Recycle 10 items',
      completed: history.length >= 10,
      icon: '⚔️'
    },
    {
      id: 3,
      name: 'Carbon Crusher',
      description: 'Save 10kg of CO2',
      completed: carbonSaved >= 10,
      icon: '💨'
    },
    {
      id: 4,
      name: 'Consistency Champion',
      description: 'Recycle for 7 days straight',
      completed: false,
      icon: '🏆'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Impact Dashboard</h2>
        <p className="text-gray-600">Track your environmental impact and compete with others</p>
      </div>

      {/* Impact Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="card text-center bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="text-2xl mb-2">♻️</div>
          <div className="text-2xl font-bold">{totalWeight.toFixed(1)}kg</div>
          <div className="text-green-100 text-sm">Total Recycled</div>
        </div>
        
        <div className="card text-center bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="text-2xl mb-2">💨</div>
          <div className="text-2xl font-bold">{carbonSaved.toFixed(1)}kg</div>
          <div className="text-blue-100 text-sm">CO2 Prevented</div>
        </div>
        
        <div className="card text-center bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <div className="text-2xl mb-2">⚡</div>
          <div className="text-2xl font-bold">{energySaved.toFixed(1)}</div>
          <div className="text-yellow-100 text-sm">kWh Saved</div>
        </div>
        
        <div className="card text-center bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="text-2xl mb-2">🌍</div>
          <div className="text-2xl font-bold">{Math.floor(carbonSaved / 2.3)}</div>
          <div className="text-purple-100 text-sm">Trees Equivalent</div>
        </div>
      </div>

      {/* Monthly Progress Chart */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Monthly Progress</h3>
        <div className="space-y-3">
          {monthlyData.map((month, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="w-12 text-sm font-medium">{month.month}</div>
              <div className="flex-1 mx-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>{month.weight}kg</span>
                  <span>{month.tokens} ECO</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(month.weight / 6) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Achievements */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Achievements</h3>
          <div className="space-y-3">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id}
                className={`flex items-center p-3 rounded-lg border-2 ${
                  achievement.completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className={`text-2xl mr-3 ${achievement.completed ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <div className={`font-medium ${achievement.completed ? 'text-green-900' : 'text-gray-600'}`}>
                    {achievement.name}
                  </div>
                  <div className="text-sm text-gray-500">{achievement.description}</div>
                </div>
                {achievement.completed && (
                  <Award className="w-5 h-5 text-green-600" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Global Leaderboard</h3>
          <div className="space-y-2">
            {leaderboard.map((user) => (
              <div 
                key={user.rank}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  user.name === 'You' ? 'bg-green-50 border-2 border-green-200' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold text-sm ${
                    user.rank === 1 ? 'bg-yellow-500 text-white' :
                    user.rank === 2 ? 'bg-gray-400 text-white' :
                    user.rank === 3 ? 'bg-orange-500 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {user.rank}
                  </div>
                  <div>
                    <div className={`font-medium ${user.name === 'You' ? 'text-green-900' : ''}`}>
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-500">{user.weight}kg recycled</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">{user.tokens} ECO</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current Challenges */}
      <div className="card bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Weekly Challenge</h3>
            <p className="text-purple-100 mb-4">Recycle 5kg this week for bonus rewards!</p>
            <div className="flex items-center">
              <div className="w-32 bg-purple-800 rounded-full h-2 mr-3">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((totalWeight / 5) * 100, 100)}%` }}
                ></div>
              </div>
              <span className="text-sm">{totalWeight.toFixed(1)}/5kg</span>
            </div>
          </div>
          <Target className="w-12 h-12" />
        </div>
      </div>

      {/* Environmental Facts */}
      <div className="card bg-blue-50">
        <h3 className="text-xl font-semibold mb-4">💡 Environmental Impact</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium mb-2">Your Impact This Month:</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• Saved {carbonSaved.toFixed(1)}kg of CO2 emissions</li>
              <li>• Conserved {energySaved.toFixed(1)} kWh of energy</li>
              <li>• Prevented {(totalWeight * 0.8).toFixed(1)}kg of landfill waste</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Did You Know?</h4>
            <ul className="space-y-1 text-gray-600">
              <li>• 1 recycled aluminum can saves 95% energy vs. new</li>
              <li>• Recycling 1 ton of paper saves 17 trees</li>
              <li>• Glass can be recycled indefinitely</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;