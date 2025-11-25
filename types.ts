export enum LightMode {
  SOLID = 'SOLID',
  BREATHE = 'BREATHE',
  STROBE = 'STROBE',
  SPECTRUM = 'SPECTRUM' // RGB Cycle
}

export interface ColorPreset {
  id: string;
  name: string;
  hex: string;
  gradient?: string; // CSS gradient string for the button preview
}

export interface AppState {
  isOn: boolean;
  color: string;
  brightness: number; // 0.0 to 1.0
  mode: LightMode;
  speed: number; // For animations
  showControls: boolean;
}

// Gemini API Response Schema
export interface MagicMoodResponse {
  hex: string;
  mode: string; // "SOLID" | "BREATHE" | "STROBE"
  reasoning: string;
}
