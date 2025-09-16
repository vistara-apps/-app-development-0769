import React from 'react';
import { Recycle, Coins, Award, Leaf, ArrowRight, Smartphone } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';

const Hero = () => {
  const { isConnected } = useAccount();

  const features = [
    {
      icon: Smartphone,
      title: 'Scan & Verify',
      description: 'Use your camera to scan recyclable items and generate verifiable proof-of-recycle'
    },
    {
      icon: Coins,
      title: 'Earn ECO Tokens',
      description: 'Get rewarded with crypto tokens for every verified recycling action'
    },
    {
      icon: Award,
      title: 'Collect NFTs',
      description: 'Unlock unique collectible NFT badges for recycling milestones'
    },
    {
      icon: Leaf,
      title: 'Track Impact',
      description: 'See your environmental impact and compete on community leaderboards'
    }
  ];

  return (
    <div className="py-12 lg:py-20">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-6xl font-extrabold text-text mb-6">
          Turn Your <span className="text-primary">Recycling</span> Into<br />
          <span className="text-accent">Crypto Rewards</span>
        </h1>
        <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Join the circular economy revolution. Scan recyclable items, earn ECO tokens, 
          collect NFT badges, and make a real environmental impact.
        </p>
        
        {!isConnected ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ConnectButton />
            <p className="text-sm text-gray-500">Connect your wallet to get started</p>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-green-100 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-medium">Wallet Connected</span>
            </div>
            <p className="text-sm text-gray-500">Start scanning items to earn rewards!</p>
          </div>
        )}
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => (
          <div key={index} className="card text-center hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <feature.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-text mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="card mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text mb-2">Global Impact</h2>
          <p className="text-gray-600">See what our community has achieved together</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-primary mb-2">1,234,567</div>
            <div className="text-sm text-gray-600">Items Recycled</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-accent mb-2">567.8</div>
            <div className="text-sm text-gray-600">Tons CO₂ Saved</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-primary mb-2">89,234</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="card">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text mb-2">How It Works</h2>
          <p className="text-gray-600">Start earning rewards in three simple steps</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-white">1</span>
            </div>
            <h3 className="text-lg font-bold text-text mb-2">Scan Items</h3>
            <p className="text-gray-600 text-sm">Use your camera to scan recyclable items and verify their type</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-white">2</span>
            </div>
            <h3 className="text-lg font-bold text-text mb-2">Earn Tokens</h3>
            <p className="text-gray-600 text-sm">Receive ECO tokens and NFT badges for verified recycling actions</p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-white">3</span>
            </div>
            <h3 className="text-lg font-bold text-text mb-2">Redeem Rewards</h3>
            <p className="text-gray-600 text-sm">Use tokens for discounts, exclusive NFTs, or convert to fiat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;