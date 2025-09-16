import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle, Coins, Award } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Scanner = () => {
  const [step, setStep] = useState('scan'); // 'scan', 'identify', 'confirm', 'success'
  const [selectedFile, setSelectedFile] = useState(null);
  const [identifiedItem, setIdentifiedItem] = useState(null);
  const [weight, setWeight] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);
  const { createSession } = usePaymentContext();

  const recyclableItems = [
    { id: 'plastic-bottle', name: 'Plastic Bottle', category: 'Plastic', rewardPerKg: 5, image: '🍶' },
    { id: 'aluminum-can', name: 'Aluminum Can', category: 'Metal', rewardPerKg: 8, image: '🥤' },
    { id: 'glass-bottle', name: 'Glass Bottle', category: 'Glass', rewardPerKg: 3, image: '🍾' },
    { id: 'paper', name: 'Paper/Cardboard', category: 'Paper', rewardPerKg: 2, image: '📄' },
    { id: 'electronic', name: 'Electronic Device', category: 'E-waste', rewardPerKg: 15, image: '📱' },
  ];

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      simulateImageRecognition(file);
    }
  };

  const simulateImageRecognition = async (file) => {
    setIsProcessing(true);
    setStep('identify');
    
    // Simulate ML processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate random item identification
    const randomItem = recyclableItems[Math.floor(Math.random() * recyclableItems.length)];
    setIdentifiedItem(randomItem);
    setIsProcessing(false);
    setStep('confirm');
  };

  const handleConfirmRecycle = async () => {
    if (!identifiedItem || !weight) return;
    
    setIsProcessing(true);
    
    try {
      // Simulate blockchain transaction
      await createSession();
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStep('success');
    } catch (error) {
      console.error('Error processing recycling:', error);
      alert('Error processing recycling. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetScanner = () => {
    setStep('scan');
    setSelectedFile(null);
    setIdentifiedItem(null);
    setWeight('');
    setIsProcessing(false);
  };

  const calculateReward = () => {
    if (!identifiedItem || !weight) return 0;
    return (parseFloat(weight) * identifiedItem.rewardPerKg).toFixed(2);
  };

  return (
    <div className="py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Scan & Earn</h1>
          <p className="text-gray-600">Upload an image of your recyclable item to start earning ECO tokens</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center ${step !== 'scan' ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step !== 'scan' ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                {step !== 'scan' ? <CheckCircle className="w-5 h-5" /> : '1'}
              </div>
              <span className="ml-2 text-sm font-medium">Scan</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className={`flex items-center ${step === 'confirm' || step === 'success' ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'confirm' || step === 'success' ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                {step === 'success' ? <CheckCircle className="w-5 h-5" /> : '2'}
              </div>
              <span className="ml-2 text-sm font-medium">Confirm</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className={`flex items-center ${step === 'success' ? 'text-primary' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'success' ? 'bg-primary text-white' : 'bg-gray-200'}`}>
                {step === 'success' ? <CheckCircle className="w-5 h-5" /> : '3'}
              </div>
              <span className="ml-2 text-sm font-medium">Earn</span>
            </div>
          </div>
        </div>

        <div className="card">
          {step === 'scan' && (
            <div className="text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Camera className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-text mb-4">Upload Recyclable Item</h2>
              <p className="text-gray-600 mb-6">Take a photo or upload an image of your recyclable item</p>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                className="hidden"
              />
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary flex items-center gap-2 mx-auto"
              >
                <Upload className="w-5 h-5" />
                Choose Image
              </button>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-4">Supported items:</p>
                <div className="flex flex-wrap justify-center gap-4">
                  {recyclableItems.map((item) => (
                    <div key={item.id} className="flex flex-col items-center">
                      <div className="text-2xl mb-1">{item.image}</div>
                      <div className="text-xs text-gray-600">{item.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 'identify' && (
            <div className="text-center">
              <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full"></div>
              </div>
              <h2 className="text-xl font-bold text-text mb-4">Identifying Item...</h2>
              <p className="text-gray-600">Our AI is analyzing your image to identify the recyclable item</p>
            </div>
          )}

          {step === 'confirm' && identifiedItem && (
            <div>
              <div className="text-center mb-6">
                <div className="text-4xl mb-2">{identifiedItem.image}</div>
                <h2 className="text-xl font-bold text-text mb-2">Item Identified!</h2>
                <p className="text-gray-600">{identifiedItem.name} - {identifiedItem.category}</p>
              </div>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="Enter weight in kg"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-medium text-text mb-2">Reward Calculation</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Rate: {identifiedItem.rewardPerKg} ECO/kg</span>
                    <span className="text-primary font-bold">
                      {calculateReward()} ECO tokens
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={resetScanner}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRecycle}
                  disabled={!weight || isProcessing}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
                  ) : (
                    <>
                      <Coins className="w-5 h-5" />
                      Confirm & Earn
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-text mb-4">Recycling Recorded!</h2>
              <p className="text-gray-600 mb-6">Your recycling action has been verified and recorded on the blockchain</p>
              
              <div className="bg-green-50 p-6 rounded-lg mb-6">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Coins className="w-6 h-6 text-primary" />
                    <span className="text-2xl font-bold text-primary">+{calculateReward()}</span>
                    <span className="text-gray-600">ECO</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-6 h-6 text-accent" />
                    <span className="text-accent font-medium">+1 NFT Eligible</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Environmental Impact: ~{(parseFloat(weight) * 2.1).toFixed(2)} kg CO₂ saved
                </p>
              </div>
              
              <button
                onClick={resetScanner}
                className="btn-primary w-full"
              >
                Scan Another Item
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Scanner;