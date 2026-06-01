import React, { useState, useEffect } from 'react';
import { Sprout } from 'lucide-react';

export default function Loader({ message = "Analyzing image..." }) {
  const [currentText, setCurrentText] = useState(message);
  
  // Rotating botanical messages for premium user feedback
  const dynamicMessages = [
    "Loading TensorFlow Lite model...",
    "Decoding image bytes...",
    "Extracting leaf tissue pixels...",
    "Resizing image to 96x96 shape...",
    "Running neural network inference...",
    "Calculating diagnosis classification..."
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % dynamicMessages.length;
      setCurrentText(dynamicMessages[index]);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-12 text-center max-w-sm mx-auto bg-white">
      <div className="relative mb-6">
        
        {/* Outer pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-leaf/5 scale-125 animate-ping opacity-75"></div>
        
        {/* Spinning border ring */}
        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-leaf animate-spin"></div>
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center text-leaf">
          <Sprout className="h-6 w-6 animate-pulse-slow" />
        </div>
      </div>
      
      <h3 className="font-bold text-slate-800 text-base mb-2">
        Please Stand By
      </h3>
      
      <p className="text-sm text-slate-505 text-slate-500 font-mono tracking-wide h-6 animate-pulse">
        {currentText}
      </p>
    </div>
  );
}
