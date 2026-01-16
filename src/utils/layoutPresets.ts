import type { ShapeLayouts } from '../types';

export const SHAPE_LAYOUTS: ShapeLayouts = {
  rect: {
    productName: { x: 0, y: 0, align: 'left', size: 100 },
    price: { x: 0, y: 0, align: 'right', size: 100 },
    weight: { x: 0, y: 0, align: 'left', size: 100 },
    logo: { size: 100, align: 'left' },
  },
  'pig-body': {
    // Moved everything UP significantly. reduced width exposure.
    productName: { x: 0, y: -25, align: 'center', size: 85 }, // Was -10
    price: { x: 0, y: 5, align: 'center', size: 100 }, // Was 15. Smaller size.
    weight: { x: 0, y: 25, align: 'center', size: 85 }, // Was 35
    logo: { size: 65, align: 'center' },
  },
  'cow-body': {
    // Cow is boxy but needs to avoid legs at bottom.
    productName: { x: 0, y: -20, align: 'center', size: 85 }, // Was -5
    price: { x: 0, y: 10, align: 'center', size: 105 }, // Was 20
    weight: { x: 0, y: 30, align: 'center', size: 85 }, // Was 40
    logo: { size: 70, align: 'center' },
  },
  'lamb-body': {
    // Lamb is round, center is safe. moved up.
    productName: { x: 0, y: -20, align: 'center', size: 80 }, // Was -5. Smaller font.
    price: { x: 0, y: 5, align: 'center', size: 100 }, // Was 18
    weight: { x: 0, y: 25, align: 'center', size: 80 }, // Was 35
    logo: { size: 65, align: 'center' },
  },
};
