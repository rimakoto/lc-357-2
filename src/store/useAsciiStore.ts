import { create } from 'zustand';
import { AsciiResult } from '@/utils/asciiUtils';

type ColorMode = 'none' | 'original' | 'gradient';

interface AsciiState {
  image: HTMLImageElement | null;
  imageUrl: string | null;
  asciiResult: AsciiResult;
  density: number;
  charSetKey: string;
  invert: boolean;
  fontSize: number;
  colorMode: ColorMode;
  gradientPreset: string;
  customGradientStart: string;
  customGradientEnd: string;

  setImage: (image: HTMLImageElement | null, imageUrl: string | null) => void;
  setAsciiResult: (result: AsciiResult) => void;
  setDensity: (density: number) => void;
  setCharSetKey: (key: string) => void;
  setInvert: (invert: boolean) => void;
  setFontSize: (size: number) => void;
  setColorMode: (mode: ColorMode) => void;
  setGradientPreset: (preset: string) => void;
  setCustomGradientStart: (color: string) => void;
  setCustomGradientEnd: (color: string) => void;
}

const emptyResult: AsciiResult = { rows: [], text: '' };

export const useAsciiStore = create<AsciiState>((set) => ({
  image: null,
  imageUrl: null,
  asciiResult: emptyResult,
  density: 50,
  charSetKey: 'standard',
  invert: false,
  fontSize: 12,
  colorMode: 'none',
  gradientPreset: 'oceanCoral',
  customGradientStart: '#0a2463',
  customGradientEnd: '#ff6b35',

  setImage: (image, imageUrl) => set({ image, imageUrl }),
  setAsciiResult: (asciiResult) => set({ asciiResult }),
  setDensity: (density) => set({ density }),
  setCharSetKey: (key) => set({ charSetKey: key }),
  setInvert: (invert) => set({ invert }),
  setFontSize: (fontSize) => set({ fontSize }),
  setColorMode: (colorMode) => set({ colorMode }),
  setGradientPreset: (gradientPreset) => set({ gradientPreset }),
  setCustomGradientStart: (customGradientStart) => set({ customGradientStart }),
  setCustomGradientEnd: (customGradientEnd) => set({ customGradientEnd }),
}));
