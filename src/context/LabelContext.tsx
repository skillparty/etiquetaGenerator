import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { SHAPE_LAYOUTS } from '../utils/layoutPresets';
import type { LabelData, LabelContextType } from '../types';

const STORAGE_KEY = 'etiquetaGeneratorData';

const defaultData: LabelData = {
  productName: 'Producto Ejemplo',
  price: '9.99',
  weight: '250',
  unit: 'gr',
  logo: null,
  theme: 'modern',
  frame: 'standard',
  logoSize: 50,
  logoAlign: 'left',
  productNameSize: 100,
  productNameAlign: 'left',
  productNameX: 0,
  productNameY: 0,
  priceSize: 100,
  priceAlign: 'right',
  priceX: 0,
  priceY: 0,
  weightSize: 100,
  weightAlign: 'left',
  weightX: 0,
  weightY: 0,
  fontFamily: 'Inter',
  shape: 'rect',
  customShape: null,
  currency: '$',
  logoAsBackground: false,
  logoStyle: 'none',
};

const LabelContext = createContext<LabelContextType | null>(null);

interface LabelProviderProps {
  children: ReactNode;
}

export const LabelProvider: React.FC<LabelProviderProps> = ({ children }) => {
  const [data, setData] = useState<LabelData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<LabelData>;
        return { ...defaultData, ...parsed };
      }
    } catch (err) {
      console.warn('Error loading saved data:', err);
    }
    return defaultData;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('Error saving data:', err);
    }
  }, [data]);

  const updateField = useCallback(<K extends keyof LabelData>(field: K, value: LabelData[K]) => {
    setData((prev) => {
      let newData = { ...prev, [field]: value };

      if (field === 'shape' && typeof value === 'string' && SHAPE_LAYOUTS[value]) {
        const layout = SHAPE_LAYOUTS[value];
        newData = {
          ...newData,
          productNameX: layout.productName.x,
          productNameY: layout.productName.y,
          productNameAlign: layout.productName.align as LabelData['productNameAlign'],
          productNameSize: layout.productName.size,
          priceX: layout.price.x,
          priceY: layout.price.y,
          priceAlign: layout.price.align as LabelData['priceAlign'],
          priceSize: layout.price.size,
          weightX: layout.weight.x,
          weightY: layout.weight.y,
          weightAlign: layout.weight.align as LabelData['weightAlign'],
          weightSize: layout.weight.size,
          logoSize: layout.logo.size,
          logoAlign: layout.logo.align as LabelData['logoAlign'],
        };
      }

      return newData;
    });
  }, []);

  const resetData = useCallback(() => {
    setData(defaultData);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <LabelContext.Provider value={{ data, updateField, resetData }}>
      {children}
    </LabelContext.Provider>
  );
};

export const useLabelContext = (): LabelContextType => {
  const context = useContext(LabelContext);
  if (!context) {
    throw new Error('useLabelContext must be used within a LabelProvider');
  }
  return context;
};

export default LabelContext;
