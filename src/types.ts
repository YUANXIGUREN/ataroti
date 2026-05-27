export type CardOrientation = 'upright' | 'reversed';

export interface TarotCard {
  id: number;
  name: string;
  englishName: string;
  type: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  value: number;
  uprightKeywords: string[];
  reversedKeywords: string[];
  element: 'fire' | 'water' | 'air' | 'earth' | 'spirit';
  astrology: string; // Ruling planet or sign
  meaning: string;
}

export interface TarotDraw {
  id: string;
  timestamp: number;
  type: 'daily' | 'question';
  question?: string;
  spreadName?: string;
  cards: {
    card: TarotCard;
    orientation: CardOrientation;
    positionName?: string;
    positionMeaning?: string;
  }[];
  interpretation?: string;
}

export interface AstroDiceDraw {
  id: string;
  timestamp: number;
  question: string;
  planet: string; // e.g. "太阳", "月亮"
  sign: string;   // e.g. "白羊座", "金牛座"
  house: number;  // 1 to 12
  planetSymbol: string;
  signSymbol: string;
  interpretation?: string;
}

export interface AstroElement {
  name: string;
  symbol: string;
  meaning: string;
  description: string;
}
