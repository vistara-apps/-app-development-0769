import React from 'react';
import { Coins, Award, TrendingUp, Calendar } from 'lucide-react';

const TokenBalance = ({ tokens, nfts, history }) => {
  const totalWeight = history.reduce((sum, event) => sum + event.weight, 0);
  const totalRecycled = history.length;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">My Wallet</h2>
        <p className="text-gray-600">Track your tokens, NFTs, and recycling progress</p>
      </div>

      {/* Token Balance Card */}
      <div className="card bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-green-100">ECO Token Balance</h3>
            <div className="flex items-center mt-2">
              <Coins className="w-8 h-8 mr-3" />
              <span className="text-4xl font-bold">{tokens.toLocaleString()}</span>
              <span className="ml-2 text-green-100">ECO</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-green-100 text-sm">≈ ${(tokens * 0.001).toFixed(2)} USD</div>
            <div className="text-green-100 text-sm">Rate: 1 ECO = $0.001</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{totalRecycled}</div>
          <div className="text-sm text-gray-600">Items Recycled</div>
        </div>
        <div className="card text-center">
          <Calendar className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{totalWeight.toFixed(1)}kg</div>
          <div className="text-sm text-gray-600">Total Weight</div>
        </div>
        <div className="card text-center">
          <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{nfts.length}</div>
          <div className="text-sm text-gray-600">NFTs Collected</div>
        </div>
      </div>

      {/* NFT Collection */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">My NFT Collection</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nfts.map((nft) => (
            <div key={nft.id} className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">{nft.image}</div>
              <div className="font-medium text-sm">{nft.name}</div>
              <div className={`text-xs px-2 py-1 rounded-full mt-2 ${
                nft.rarity === 'rare' ? 'bg-purple-100 text-purple-600' : 'bg-gray-200 text-gray-600'
              }`}>
                {nft.rarity}
              </div>
            </div>
          ))}
          
          {/* Empty slots */}
          {Array.from({ length: Math.max(0, 4 - nfts.length) }).map((_, index) => (
            <div key={`empty-${index}`} className="bg-gray-100 rounded-lg p-4 text-center border-2 border-dashed border-gray-300">
              <div className="text-4xl mb-2 opacity-30">🔒</div>
              <div className="text-xs text-gray-500">Locked</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {history.slice(0, 5).map((event) => (
            <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm">
                    {event.item.includes('Bottle') && '🍶'}
                    {event.item.includes('Can') && '🥤'}
                    {event.item.includes('Glass') && '🍾'}
                    {event.item.includes('Paper') && '📄'}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-sm">{event.item}</div>
                  <div className="text-xs text-gray-500">{event.weight}kg • {event.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-green-600">+{event.tokens} ECO</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <button className="btn-primary py-4">
          <TrendingUp className="w-5 h-5 mr-2" />
          View Full History
        </button>
        <button className="btn-secondary py-4">
          <Award className="w-5 h-5 mr-2" />
          Browse NFT Marketplace
        </button>
      </div>
    </div>
  );
};

export default TokenBalance;