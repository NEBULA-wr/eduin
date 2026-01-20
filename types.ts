
export interface Vector {
  id: string;
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: string;
  label: string;
}

export type SlideType = 'intro' | 'components' | 'equipollent' | 'parallel' | 'opposite' | 'conclusion';

export interface SlideData {
  id: SlideType;
  title: string;
  subtitle: string;
  description: string;
}
