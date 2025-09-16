import React, { useState } from 'react';
import { Camera, Upload, Check, Coins } from 'lucide-react';

const ScanInterface = ({ onScanComplete }) => {
  const [scanState, setScanState] = useState('idle'); // idle, scanning, identified, confirmed
  const [scannedItem, setScannedItem] = useState(null);
  const [weight, setWeight] = useState('');

  const recyclableItems = [
    { name: 'Plastic Bottle', tokensPerKg: 50, category: 'plastic' },
    { name: 'Aluminum Can', tokensPerKg: 100, category: 'aluminum' },
    { name: 'Glass Bottle', tokensPerKg: 50, category: 'glass' },
    { name: 'Paper/Cardboard', tokensPerKg: 30, category: 'paper' },
    { name: 'Steel Can', tokensPerKg: 80, category: 'steel' },
  ];

  const simulateScan = () => {
    setScanState('scanning');
    
    setTimeout(() => {
      const randomItem = recyclableItems[Math.floor(Math.random() * recyclableItems.length)];
      setScannedItem(randomItem);
      setScanState('identified');
    }, 2000);
  };

  const confirmRecycle = () => {
    if (!scannedItem || !weight) return;
    
    const tokensEarned = Math.round(parseFloat(weight) * scannedItem.tokensPerKg);
    onScanComplete(scannedItem.name, parseFloat(weight), tokensEarned);
    
    setScanState('confirmed');
    setTimeout(() => {
      setScanState('idle');
      setScannedItem(null);
      setWeight('');
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Scan & Earn</h2>
        <p className="text-gray-600">Scan recyclable items to earn ECO tokens</p>
      </div>

      {/* Scan Interface */}
      <div className="card">
        {scanState === 'idle' && (
          <div className="text-center py-12">
            <div className="w-32 h-32 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Camera className="w-16 h-16 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Ready to Scan</h3>
            <p className="text-gray-600 mb-6">Point your camera at a recyclable item</p>
            <div className="space-y-3">
              <button onClick={simulateScan} className="btn-primary w-full">
                <Camera className="w-5 h-5 mr-2" />
                Start Camera Scan
              </button>
              <button className="btn-secondary w-full">
                <Upload className="w-5 h-5 mr-2" />
                Upload Photo
              </button>
            </div>
          </div>
        )}

        {scanState === 'scanning' && (
          <div className="text-center py-12">
            <div className="w-32 h-32 mx-auto bg-green-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <Camera className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Scanning...</h3>
            <p className="text-gray-600">Analyzing your item</p>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        )}

        {scanState === 'identified' && scannedItem && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl">
                  {scannedItem.category === 'plastic' && '🍶'}
                  {scannedItem.category === 'aluminum' && '🥤'}
                  {scannedItem.category === 'glass' && '🍾'}
                  {scannedItem.category === 'paper' && '📄'}
                  {scannedItem.category === 'steel' && '🥫'}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-green-600">Item Identified!</h3>
              <p className="text-lg font-medium">{scannedItem.name}</p>
              <p className="text-sm text-gray-600">{scannedItem.tokensPerKg} ECO tokens per kg</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="10"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="input-field"
                placeholder="0.5"
              />
            </div>

            {weight && (
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Estimated Reward:</span>
                  <span className="text-lg font-bold text-green-600">
                    {Math.round(parseFloat(weight) * scannedItem.tokensPerKg)} ECO
                  </span>
                </div>
              </div>
            )}

            <button 
              onClick={confirmRecycle}
              disabled={!weight}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Recycle
            </button>
          </div>
        )}

        {scanState === 'confirmed' && (
          <div className="text-center py-12">
            <div className="w-32 h-32 mx-auto bg-green-600 rounded-full flex items-center justify-center mb-6">
              <Check className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-green-600 mb-2">Success!</h3>
            <p className="text-gray-600 mb-4">Your recycling has been verified</p>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center justify-center">
                <Coins className="w-5 h-5 text-green-600 mr-2" />
                <span className="font-semibold">Tokens earned and added to your wallet!</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Tips */}
      <div className="card bg-blue-50">
        <h4 className="font-semibold mb-3">💡 Scanning Tips</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• Ensure good lighting for better recognition</li>
          <li>• Clean items scan more accurately</li>
          <li>• Point camera directly at the item</li>
          <li>• Partner locations offer guaranteed verification</li>
        </ul>
      </div>

      {/* Recyclable Items */}
      <div className="card">
        <h4 className="font-semibold mb-4">Accepted Items</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {recyclableItems.map((item, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded-lg text-center">
              <div className="text-2xl mb-1">
                {item.category === 'plastic' && '🍶'}
                {item.category === 'aluminum' && '🥤'}
                {item.category === 'glass' && '🍾'}
                {item.category === 'paper' && '📄'}
                {item.category === 'steel' && '🥫'}
              </div>
              <div className="text-xs font-medium">{item.name}</div>
              <div className="text-xs text-green-600">{item.tokensPerKg}/kg</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScanInterface;