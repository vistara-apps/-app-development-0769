import React, { useState } from 'react';
import { Coins, Gift, Award, Star, ShoppingCart, ExternalLink } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState('rewards');
  const [userBalance] = useState(127.50);
  const { createSession } = usePaymentContext();

  const rewards = [
    {
      id: 1,
      name: 'Coffee Shop Discount',
      description: '20% off your next purchase',
      cost: 25,
      type: 'discount',
      partner: 'GreenBean Cafe',
      image: '☕',
      available: true
    },
    {
      id: 2,
      name: 'Grocery Store Voucher',
      description: '$10 off grocery shopping',
      cost: 50,
      type: 'voucher',
      partner: 'EcoMart',
      image: '🛒',
      available: true
    },
    {
      id: 3,
      name: 'Carbon Offset Credits',
      description: 'Offset 1 ton of CO₂',
      cost: 75,
      type: 'offset',
      partner: 'CarbonZero',
      image: '🌍',
      available: true
    },
    {
      id: 4,
      name: 'Eco-Friendly Products',
      description: '15% off sustainable products',
      cost: 30,
      type: 'discount',
      partner: 'SustainableShop',
      image: '♻️',
      available: true
    }
  ];

  const nfts = [
    {
      id: 1,
      name: 'Eco Warrior Badge',
      description: 'Recycled 100+ items',
      cost: 100,
      rarity: 'Common',
      image: '🛡️',
      owned: false
    },
    {
      id: 2,
      name: 'Carbon Champion',
      description: 'Saved 50kg CO₂',
      cost: 150,
      rarity: 'Rare',
      image: '🏆',
      owned: true
    },
    {
      id: 3,
      name: 'Green Guardian',
      description: 'Maintained 30-day streak',
      cost: 200,
      rarity: 'Epic',
      image: '🌟',
      owned: false
    },
    {
      id: 4,
      name: 'Planet Protector',
      description: 'Top 10% in leaderboard',
      cost: 300,
      rarity: 'Legendary',
      image: '🌎',
      owned: false
    }
  ];

  const transactions = [
    {
      id: 1,
      type: 'redeem',
      item: 'Coffee Shop Discount',
      cost: 25,
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: 2,
      type: 'nft',
      item: 'Carbon Champion NFT',
      cost: 150,
      date: '2024-01-12',
      status: 'completed'
    },
    {
      id: 3,
      type: 'fiat',
      item: 'Fiat Withdrawal',
      cost: 100,
      date: '2024-01-10',
      status: 'pending'
    }
  ];

  const handleRedeem = async (item) => {
    if (userBalance < item.cost) {
      alert('Insufficient ECO tokens!');
      return;
    }

    try {
      await createSession();
      alert(`Successfully redeemed ${item.name}!`);
    } catch (error) {
      console.error('Redemption failed:', error);
      alert('Redemption failed. Please try again.');
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Common': return 'text-gray-600 bg-gray-100';
      case 'Rare': return 'text-blue-600 bg-blue-100';
      case 'Epic': return 'text-purple-600 bg-purple-100';
      case 'Legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Marketplace</h1>
        <p className="text-gray-600">Redeem your ECO tokens for rewards, NFTs, and more</p>
      </div>

      {/* Balance Display */}
      <div className="card mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <Coins className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text">Your Balance</h2>
              <p className="text-gray-600">Available to spend</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary">{userBalance}</div>
            <div className="text-sm text-gray-600">ECO Tokens</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('rewards')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'rewards'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Partner Rewards
        </button>
        <button
          onClick={() => setActiveTab('nfts')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'nfts'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          NFT Collection
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 font-medium transition-colors duration-200 border-b-2 ${
            activeTab === 'history'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Transaction History
        </button>
      </div>

      {/* Partner Rewards */}
      {activeTab === 'rewards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <div key={reward.id} className="card hover:shadow-lg transition-shadow duration-300">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{reward.image}</div>
                <h3 className="text-lg font-bold text-text mb-1">{reward.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                <p className="text-xs text-gray-500">Partner: {reward.partner}</p>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <Coins className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">{reward.cost}</span>
                  <span className="text-gray-600 text-sm">ECO</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  reward.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {reward.available ? 'Available' : 'Out of Stock'}
                </span>
              </div>
              
              <button
                onClick={() => handleRedeem(reward)}
                disabled={!reward.available || userBalance < reward.cost}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  reward.available && userBalance >= reward.cost
                    ? 'bg-primary text-white hover:bg-green-600'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {userBalance < reward.cost ? 'Insufficient Balance' : 'Redeem Now'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* NFT Collection */}
      {activeTab === 'nfts' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nfts.map((nft) => (
            <div key={nft.id} className={`card hover:shadow-lg transition-shadow duration-300 ${
              nft.owned ? 'ring-2 ring-primary' : ''
            }`}>
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{nft.image}</div>
                <h3 className="text-lg font-bold text-text mb-1">{nft.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{nft.description}</p>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRarityColor(nft.rarity)}`}>
                  {nft.rarity}
                </span>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  <Coins className="w-4 h-4 text-primary" />
                  <span className="font-bold text-primary">{nft.cost}</span>
                  <span className="text-gray-600 text-sm">ECO</span>
                </div>
                {nft.owned && (
                  <div className="flex items-center gap-1 text-primary">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-medium">Owned</span>
                  </div>
                )}
              </div>
              
              <button
                onClick={() => handleRedeem(nft)}
                disabled={nft.owned || userBalance < nft.cost}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                  nft.owned
                    ? 'bg-green-100 text-green-700'
                    : userBalance >= nft.cost
                    ? 'bg-primary text-white hover:bg-green-600'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {nft.owned ? 'Already Owned' : userBalance < nft.cost ? 'Insufficient Balance' : 'Mint NFT'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Transaction History */}
      {activeTab === 'history' && (
        <div className="card">
          <h2 className="text-xl font-bold text-text mb-6">Recent Transactions</h2>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    {transaction.type === 'redeem' && <Gift className="w-5 h-5 text-primary" />}
                    {transaction.type === 'nft' && <Award className="w-5 h-5 text-accent" />}
                    {transaction.type === 'fiat' && <ExternalLink className="w-5 h-5 text-blue-500" />}
                  </div>
                  <div>
                    <div className="font-medium text-text">{transaction.item}</div>
                    <div className="text-sm text-gray-600">{transaction.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-red-500">-{transaction.cost} ECO</div>
                  <div className={`text-sm ${
                    transaction.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {transaction.status === 'completed' ? 'Completed' : 'Pending'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;