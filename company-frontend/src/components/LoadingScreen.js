import React from 'react';
import Lottie from 'react-lottie';
import animationData from './Loading.json'; // Replace with your Lottie file

const LoadingScreen = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true, 
    animationData: animationData, 
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50 backdrop-blur-md">
      <div className="flex flex-col items-center justify-center">
        {/* Lottie Animation */}
        <Lottie options={defaultOptions} height={200} width={200} />
        
        {/* Enhanced Breathing Text */}
        <div className="mt-6 animate-breathing">
          <div className="text-6xl font-extrabold tracking-wide text-center">
            <span className="text-blue-500">Bedoui</span>
            <span className="text-green-400">Elec</span>
          </div>
   
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
