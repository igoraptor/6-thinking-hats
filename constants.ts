
import { Hat, HatColor } from './types';

export const ALL_HATS: Hat[] = [
  { id: HatColor.BLUE, color: '#3B82F6', textColor: 'text-white' },
  { id: HatColor.WHITE, color: '#F1F5F9', textColor: 'text-black' },
  { id: HatColor.GREEN, color: '#10B981', textColor: 'text-white' },
  { id: HatColor.YELLOW, color: '#FBBF24', textColor: 'text-black' },
  { id: HatColor.BLACK, color: '#1F2937', textColor: 'text-white' },
  { id: HatColor.RED, color: '#EF4444', textColor: 'text-white' },
];

export const PEEKING_RULES: Record<HatColor, HatColor[] | 'all'> = {
    [HatColor.BLUE]: 'all',
    [HatColor.WHITE]: [HatColor.BLUE],
    [HatColor.GREEN]: [HatColor.WHITE, HatColor.RED],
    [HatColor.YELLOW]: [HatColor.GREEN, HatColor.WHITE],
    [HatColor.BLACK]: [HatColor.GREEN, HatColor.WHITE, HatColor.YELLOW],
    [HatColor.RED]: 'all',
};

export const DEFAULT_HAT_TIME = 300; // 5 minutes
