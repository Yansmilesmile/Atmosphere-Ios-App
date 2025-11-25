import { ColorPreset, LightMode } from './types';

export const PRESETS: ColorPreset[] = [
  { id: 'neon-pink', name: 'Hot Pink', hex: '#FF0099', gradient: 'linear-gradient(135deg, #FF0099, #4900FF)' },
  { id: 'cyber-blue', name: 'Cyber Blue', hex: '#00F0FF', gradient: 'linear-gradient(135deg, #00F0FF, #001EFF)' },
  { id: 'acid-green', name: 'Acid', hex: '#CCFF00', gradient: 'linear-gradient(135deg, #CCFF00, #00FF66)' },
  { id: 'sunset', name: 'Sunset', hex: '#FF4D00', gradient: 'linear-gradient(135deg, #FF4D00, #FF0055)' },
  { id: 'uv-violet', name: 'Ultra Violet', hex: '#7000FF', gradient: 'linear-gradient(135deg, #7000FF, #FF00CC)' },
  { id: 'white', name: 'Studio', hex: '#FFFFFF', gradient: 'linear-gradient(135deg, #FFFFFF, #E0E0E0)' },
];

export const ANIMATION_CONFIG = {
  bouncy: {
    type: "spring",
    stiffness: 600,
    damping: 30,
    mass: 1.2
  },
  modal: {
    initial: { opacity: 0, scale: 0.9, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: 20 },
    transition: { type: "spring", stiffness: 400, damping: 30 }
  }
};