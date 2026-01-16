export interface LabelData {
  productName: string;
  price: string;
  weight: string;
  unit: string;
  logo: string | null;
  theme: 'modern' | 'white' | 'eco' | 'saver';
  frame: 'standard' | 'bold' | 'coupon' | 'classic';
  logoSize: number;
  logoAlign: 'left' | 'center' | 'right';
  productNameSize: number;
  productNameAlign: 'left' | 'center' | 'right';
  productNameX: number;
  productNameY: number;
  priceSize: number;
  priceAlign: 'left' | 'center' | 'right';
  priceX: number;
  priceY: number;
  weightSize: number;
  weightAlign: 'left' | 'center' | 'right';
  weightX: number;
  weightY: number;
  fontFamily: string;
  shape: 'rect' | 'pig-body' | 'cow-body' | 'lamb-body' | 'custom';
  customShape: string | null;
  currency: '$' | 'Bs' | '€';
  logoAsBackground: boolean;
  logoStyle: 'none' | 'rounded' | 'circle' | 'thumbnail';
}

export interface LabelContextType {
  data: LabelData;
  updateField: <K extends keyof LabelData>(field: K, value: LabelData[K]) => void;
  resetData: () => void;
}

export interface ShapeLayout {
  productName: { x: number; y: number; align: string; size: number };
  price: { x: number; y: number; align: string; size: number };
  weight: { x: number; y: number; align: string; size: number };
  logo: { size: number; align: string };
}

export type ShapeLayouts = Record<string, ShapeLayout>;
