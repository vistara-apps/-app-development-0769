import React, { useState } from 'react';
import { ShoppingCart, Gift, Coins, Star } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Marketplace = ({ userTokens, onRedemption }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const { createSession } = usePaymentContext();

  const rewards = [
    {
      id: 1,
      name: '10% Off Starbucks',
      description: 'Discount on any beverage',
      cost: 500,
      type: 'discount',
      image: '☕',
      partner: 'Starbucks'
    },
    {
      id: 2,
      name: 'Rare Earth NFT',
      description: 'Limited edition environmental NFT',
      cost: 1000,
      type: 'nft',
      image: '🌍',
      rarity: 'Epic'
    },
    {
      id: 3,
      name: 'Carbon Offset Credits',
      description: '1 ton CO2 offset certificate',
      cost: 750,
      type: 'environmental',
      image: '🌱',
      impact: '1 ton CO2'
    },
    {
      id: 4,
      name: '15% Off Whole Foods',
      description: 'Organic produce discount',
      cost: 600,
      type: 'discount',
      image: '🥬',
      partner: 'Whole Foods'
    },
    {
      id: 5,
      name: 'Tree Planting Certificate',
      description: 'Plant 5 trees in your name',
      cost: 800,
      type: 'environmental',
      image: '🌳',
      impact: '5 trees'
    },
    {
      id: 6,
      name: 'Premium Eco Badge',
      description: 'Exclusive recycling champion NFT',
      cost: 1500,
      type: 'nft',
      image: '🏆',
      rarity: 'Legendary'
    }
  ];

  const categories = [
    { key: 'all', label: 'All Rewards', icon: '🎁' },
    { key: 'discount', label: 'Discounts', icon: '💰' },
    { key: 'nft', label: 'NFTs', icon: '🎨' },
    { key: 'environmental', label: 'Environment', icon: '🌍' },
  ];

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards.filter(reward => reward.type === selectedCategory);

  const handlePurchase = async (reward) => {
    if (reward.cost > userTokens) {
      alert('Insufficient ECO tokens!');
      return;
    }

    setSelectedReward(reward);
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    try {
      await createSession();
      onRedemption(selectedReward.cost);
      setShowPaymentModal(false);
      alert(`Successfully redeemed ${selectedReward.name}!`);
    } catch (error) {
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Marketplace</h2>
        <p className="text-gray-600">Redeem your ECO tokens for amazing rewards</p>
      </div>

      {/* User Balance */}
      <div className="card bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-blue-100">Available Balance</h3>
            <div className="flex items-center mt-2">
              <Coins className="w-6 h-6 mr-2" />
              <span className="text-2xl font-bold">{userTokens.toLocaleString()} ECO</span>
            </div>
          </div>
          <div className="text-blue-100">
            <ShoppingCart className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedCategory(category.key)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category.key
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 border border-gray-300 hover:bg-green-50'
            }`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRewards.map((reward) => (
          <div key={reward.id} className="card hover:shadow-lg transition-shadow">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">{reward.image}</div>
              <h3 className="font-semibold text-lg">{reward.name}</h3>
              {reward.partner && (
                <p className="text-sm text-gray-500">by {reward.partner}</p>
              )}
              {reward.rarity && (
                <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                  reward.rarity === 'Legendary' ? 'bg-yellow-100 text-yellow-800' :
                  reward.rarity === 'Epic' ? 'bg-purple-100 text-purple-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  <Star className="w-3 h-3 inline mr-1" />
                  {reward.rarity}
                </div>
              )}
              {reward.impact && (
                <div className="inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 bg-green-100 text-green-800">
                  🌱 {reward.impact}
                </div>
              )}
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{reward.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Coins className="w-4 h-4 text-green-600 mr-1" />
                <span className="font-semibold text-green-600">{reward.cost} ECO</span>
              </div>
              <button
                onClick={() => handlePurchase(reward)}
                disabled={reward.cost > userTokens}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  reward.cost > userTokens
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {reward.cost > userTokens ? 'Insufficient' : 'Redeem'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedReward && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Confirm Purchase</h3>
            
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">{selectedReward.image}</div>
              <h4 className="font-medium">{selectedReward.name}</h4>
              <p className="text-sm text-gray-600">{selectedReward.description}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <div className="flex justify-between items-center">
                <span>Cost:</span>
                <span className="font-semibold text-green-600">
                  {selectedReward.cost} ECO
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span>Remaining Balance:</span>
                <span className="font-semibold">
                  {userTokens - selectedReward.cost} ECO
                </span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 btn-primary"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Partner CTA */}
      <div className="card bg-gradient-to-r from-green-600 to-green-700 text-white text-center">
        <Gift className="w-12 h-12 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Become a Partner</h3>
        <p className="text-green-100 mb-4">
          Offer rewards to eco-conscious users and grow your sustainable customer base
        </p>
        <button className="bg-white text-green-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Marketplace;