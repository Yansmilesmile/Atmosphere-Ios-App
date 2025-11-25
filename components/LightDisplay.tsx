import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppState, LightMode } from '../types';

interface LightDisplayProps {
  state: AppState;
}

export const LightDisplay: React.FC<LightDisplayProps> = ({ state }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Derived styles based on brightness
  const brightnessFilter = `brightness(${state.isOn ? state.brightness * 100 : 0}%)`;

  const renderEffect = () => {
    if (!state.isOn) return null;

    switch (state.mode) {
      case LightMode.BREATHE:
        return (
          <motion.div
            className="absolute inset-0 bg-white mix-blend-overlay"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{
              duration: 4 / state.speed,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      case LightMode.STROBE:
        return (
          <motion.div
            className="absolute inset-0 bg-black"
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.2 / state.speed,
              repeat: Infinity,
              times: [0, 0.5, 1],
              ease: "linear"
            }}
          />
        );
      case LightMode.SPECTRUM:
        return (
          <motion.div
             className="absolute inset-0"
             style={{
               background: `linear-gradient(45deg, ${state.color}, #f0f, #0ff, ${state.color})`,
               backgroundSize: '400% 400%',
             }}
             animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
             transition={{ duration: 10 / state.speed, repeat: Infinity, ease: 'linear' }}
          />
        )
      case LightMode.SOLID:
      default:
        return null;
    }
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none transition-colors duration-700 ease-in-out"
      style={{
        backgroundColor: state.isOn ? state.color : '#000000',
        filter: brightnessFilter,
      }}
    >
      {/* Enhanced Background Ambience for Glassmorphism Context */}
      {state.isOn && (
        <div className="absolute inset-0 opacity-80 blur-[80px] sm:blur-[120px]">
           <motion.div 
            className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] rounded-full opacity-60 mix-blend-screen"
            style={{ backgroundColor: state.color, filter: 'hue-rotate(20deg)' }} 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
           />
           <motion.div 
            className="absolute bottom-[-10%] right-[-10%] w-[90%] h-[90%] rounded-full opacity-50 mix-blend-screen"
            style={{ backgroundColor: state.color, filter: 'hue-rotate(-20deg)' }} 
            animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
           />
        </div>
      )}

      {renderEffect()}
    </div>
  );
};