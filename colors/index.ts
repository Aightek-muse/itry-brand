// iTRY Brand Colors - TypeScript Definitions

export interface ColorToken {
  readonly value: string;
  readonly type: 'color';
  readonly description?: string;
}

// Primary Colors
export const GREEN: '#A5E99B' = '#A5E99B';
export const DARK_GREEN: '#223D24' = '#223D24';
export const PURPLE: '#C9B1FF' = '#C9B1FF';
export const NIGHTY: '#0B0B0B' = '#0B0B0B';
export const DEEP_BG: '#080C04' = '#080C04';
export const WHITE: '#FFFFFF' = '#FFFFFF';

// Color palette object
export const colors = {
  GREEN: '#A5E99B',
  DARK_GREEN: '#223D24',
  PURPLE: '#C9B1FF',
  NIGHTY: '#0B0B0B',
  DEEP_BG: '#080C04',
  WHITE: '#FFFFFF',
} as const;

export type ColorName = keyof typeof colors;

export default colors;
