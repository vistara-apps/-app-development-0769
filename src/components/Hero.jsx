import React from 'react';
import { Leaf, Coins, Award, Recycle } from 'lucide-react';

const Hero = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-green-600 rounded-full animate-pulse-eco">
              <Recycle className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
            Turn Your
            <span className="text-green-600 block">Recycling</span>
            Into Crypto Rewards
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Scan recyclable items, earn ECO tokens, collect unique NFTs, and make a real impact on the environment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Start Recycling 🌱
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: <Recycle className="w-8 h-8 text-green-600" />,
            title: 'Scan & Verify',
            description: 'Use your camera to scan recyclable items and create verifiable proof-of-recycle'
          },
          {
            icon: <Coins className="w-8 h-8 text-green-600" />,
            title: 'Earn ECO Tokens',
            description: 'Get rewarded with native ERC-20 tokens for every verified recycling action'
          },
          {
            icon: <Award className="w-8 h-8 text-green-600" />,
            title: 'Collect NFTs',
            description: 'Unlock unique collectible badges and achievements as you reach milestones'
          },
          {
            icon: <Leaf className="w-8 h-8 text-green-600" />,
            title: 'Track Impact',
            description: 'See your environmental impact with detailed analytics and leaderboards'
          }
        ].map((feature, index) => (
          <div key={index} className="card text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="card bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">50K+</div>
            <div className="text-green-100">Items Recycled</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">2.5M</div>
            <div className="text-green-100">ECO Tokens Earned</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">1,200</div>
            <div className="text-green-100">Active Users</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: '1',
              title: 'Scan Item',
              description: 'Use your camera to scan recyclable items or visit partner locations'
            },
            {
              step: '2',
              title: 'Earn Rewards',
              description: 'Receive ECO tokens and NFTs for verified recycling actions'
            },
            {
              step: '3',
              title: 'Redeem & Impact',
              description: 'Use tokens for discounts, carbon credits, or track your environmental impact'
            }
          ].map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              {index < 2 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-green-200 transform -translate-x-1/2"></div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;