
export enum HatColor {
  BLUE = 'blue',
  WHITE = 'white',
  GREEN = 'green',
  YELLOW = 'yellow',
  BLACK = 'black',
  RED = 'red',
}

export interface Hat {
  id: HatColor;
  color: string;
  textColor: string;
}

export interface SessionHat extends Hat {
  time: number; // in seconds
}

export interface Note {
  round: number;
  hatColor: HatColor;
  content: string;
}

export type Language = 'en' | 'ru';
