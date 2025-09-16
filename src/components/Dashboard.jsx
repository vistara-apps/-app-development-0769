import React, { useState } from 'react';
import { Coins, Award, TrendingUp, Trophy, Leaf, Users, Calendar, Target } from 'lucide-react';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('month');
  
  // Mock user data
  const userData = {
    ecoBalance: 127.50,
    nftCount: 8,
    totalRecycled: 24.8,
    co2Saved: 52.08,
    rank: 47,
    streak: 12
  };

  const recentActivities = [
    { id: 1, type: 'recycle', item: 'Plastic Bottle', weight: 0.5, reward: 2.5, date: '2024-01-15', time: '14:30' },
    { id: 2, type: 'nft', item: 'Eco Warrior Badge', description: 'Recycled 50 items', date: '2024-01-14', time: '16:45' },
    { id: 3, type: 'recycle', item: 'Aluminum Can', weight: 0.2, reward: 1.6, date: '2024-01-14', time: '12:15' },
    { id: 4, type: 'recycle', item: 'Glass Bottle', weight: 0.8, reward: 2.4, date: '2024-01-13', time: '18:20' },
  ];

  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first recycling', earned: true, icon: '🌱' },
    { id: 2, name: 'Bottle Master', description: 'Recycle 25 plastic bottles', earned: true, icon: '🍶' },
    { id: 3, name: 'Metal Collector', description: 'Recycle 15 aluminum cans', earned: true, icon: '🥤' },
    { id: 4, name: 'Glass Guardian', description: 'Recycle 20 glass items', earned: false, icon: '🍾', progress: 12 },
    { id: 5, name: 'Eco Champion', description: 'Save 100kg CO₂', earned: false, icon: '🏆', progress: 52 },
    { id: 6, name: 'Streak Master', description: 'Maintain 30-day streak', earned: false, icon: '🔥', progress: 12 },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alice Green', points: 2450, avatar: '👩' },
    { rank: 2, name: 'Bob Eco', points: 2380, avatar: '👨' },
    { rank: 3, name: 'Carol Nature', points: 2156, avatar: '👩‍🦳' },
    { rank: 46, name: 'Dave Recycle', points: 145, avatar: '👨‍🦱' },
    { rank: 47, name: 'You', points: 128, avatar: '🙋‍♂️', isUser: true },
    { rank: 48, name: 'Eve Clean', points: 120, avatar: '👩‍🦰' },
  ];

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Your Dashboard</h1>
        <p className="text-gray-600">Track your recycling progress and environmental impact</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Coins className="w-8 h-8 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{userData.ecoBalance}</div>
          <div className="text-sm text-gray-600">ECO Tokens</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Award className="w-8 h-8 text-accent" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{userData.nftCount}</div>
          <div className="text-sm text-gray-600">NFT Badges</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <Leaf className="w-8 h-8 text-primary" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{userData.totalRecycled} kg</div>
          <div className="text-sm text-gray-600">Total Recycled</div>
        </div>
        
        <div className="card text-center">
          <div className="flex items-center justify-center mb-3">
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
          <div className="text-2xl font-bold text-text mb-1">{userData.co2Saved} kg</div>
          <div className="text-sm text-gray-600">CO₂ Saved</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text">Recent Activity</h2>
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'recycle' ? 'bg-primary/10' : 'bg-accent/10'
                    }`}>
                      {activity.type === 'recycle' ? (
                        <Coins className={`w-5 h-5 ${activity.type === 'recycle' ? 'text-primary' : 'text-accent'}`} />
                      ) : (
                        <Award className="w-5 h-5 text-accent" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-text">{activity.item}</div>
                      <div className="text-sm text-gray-600">
                        {activity.type === 'recycle' 
                          ? `${activity.weight}kg recycled`
                          : activity.description
                        }
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    {activity.type === 'recycle' && (
                      <div className="font-medium text-primary">+{activity.reward} ECO</div>
                    )}
                    <div className="text-sm text-gray-500">{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Streak & Rank */}
          <div className="card">
            <h3 className="text-lg font-bold text-text mb-4">Your Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-accent" />
                  <span className="text-gray-600">Current Streak</span>
                </div>
                <span className="font-bold text-text">{userData.streak} days</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  <span className="text-gray-600">Global Rank</span>
                </div>
                <span className="font-bold text-text">#{userData.rank}</span>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="card">
            <h3 className="text-lg font-bold text-text mb-4">Leaderboard</h3>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank} 
                  className={`flex items-center justify-between py-2 px-3 rounded-lg ${
                    user.isUser ? 'bg-primary/10 border border-primary/20' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{user.avatar}</span>
                    <div>
                      <div className={`font-medium ${user.isUser ? 'text-primary' : 'text-text'}`}>
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-600">#{user.rank}</div>
                    </div>
                  </div>
                  <div className="font-bold text-text">{user.points}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-8">
        <div className="card">
          <h2 className="text-xl font-bold text-text mb-6">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`p-4 rounded-lg border ${
                  achievement.earned 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h3 className={`font-medium mb-1 ${
                      achievement.earned ? 'text-green-700' : 'text-gray-700'
                    }`}>
                      {achievement.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                    
                    {!achievement.earned && achievement.progress && (
                      <div>
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{achievement.progress}/{achievement.name.includes('100kg') ? 100 : achievement.name.includes('30-day') ? 30 : 20}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ 
                              width: `${(achievement.progress / (achievement.name.includes('100kg') ? 100 : achievement.name.includes('30-day') ? 30 : 20)) * 100}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {achievement.earned && (
                      <div className="flex items-center gap-1 text-green-600">
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">Completed</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;