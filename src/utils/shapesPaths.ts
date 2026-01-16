// Paths de formas normalizados (0-1) para usar con Canvas API
// Estos paths corresponden a los clipPath SVG del componente

export type ShapeType = 'rect' | 'pig-body' | 'cow-body' | 'lamb-body' | 'custom';

interface ShapePath {
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
}

// SVG Path definitions for reuse in LabelPreview (ClipPath & Frame)
export const SVG_PATHS: Record<Exclude<ShapeType, 'rect' | 'custom'>, string> = {
  'pig-body': `
    M0.02,0.35 Q0.01,0.28 0.05,0.25 L0.08,0.22 Q0.06,0.15 0.04,0.12 L0.03,0.08 Q0.04,0.05 0.08,0.08 L0.12,0.15 Q0.15,0.12 0.2,0.15 Q0.22,0.08 0.2,0.04 Q0.22,0.01 0.26,0.05 L0.28,0.12 Q0.32,0.1 0.4,0.1 L0.85,0.1 Q0.92,0.1 0.95,0.18 L0.98,0.28 Q0.99,0.32 0.98,0.38 L0.95,0.42 Q0.96,0.5 0.95,0.6 L0.95,0.72 Q0.94,0.78 0.9,0.78 L0.88,0.78 L0.88,0.92 Q0.88,0.98 0.82,0.98 L0.78,0.98 Q0.74,0.98 0.74,0.92 L0.74,0.8 L0.35,0.8 L0.35,0.92 Q0.35,0.98 0.29,0.98 L0.25,0.98 Q0.21,0.98 0.21,0.92 L0.21,0.78 L0.15,0.78 Q0.08,0.78 0.06,0.7 L0.05,0.55 Q0.03,0.45 0.02,0.35 Z
  `,
  'cow-body': `
    M0.02,0.4 Q0.01,0.35 0.03,0.3 L0.06,0.25 Q0.04,0.18 0.02,0.12 L0.01,0.06 Q0.02,0.02 0.06,0.05 L0.1,0.15 L0.15,0.2 Q0.12,0.12 0.14,0.06 Q0.16,0.02 0.2,0.06 L0.22,0.15 Q0.28,0.1 0.4,0.1 L0.75,0.1 Q0.82,0.1 0.88,0.06 Q0.92,0.02 0.96,0.08 L0.94,0.15 Q0.98,0.2 0.98,0.3 L0.97,0.45 Q0.98,0.55 0.96,0.65 L0.95,0.72 L0.92,0.72 L0.92,0.92 Q0.92,0.98 0.86,0.98 L0.82,0.98 Q0.78,0.98 0.78,0.92 L0.78,0.75 L0.32,0.75 L0.32,0.92 Q0.32,0.98 0.26,0.98 L0.22,0.98 Q0.18,0.98 0.18,0.92 L0.18,0.72 L0.1,0.72 Q0.05,0.7 0.04,0.6 L0.03,0.5 Q0.02,0.45 0.02,0.4 Z
  `,
  'lamb-body': `
    M0.08,0.4 Q0.05,0.35 0.06,0.28 Q0.04,0.22 0.06,0.18 Q0.08,0.12 0.14,0.15 Q0.12,0.08 0.15,0.05 Q0.2,0.02 0.24,0.08 Q0.28,0.04 0.35,0.06 Q0.42,0.02 0.5,0.06 Q0.58,0.02 0.65,0.06 Q0.72,0.04 0.78,0.08 Q0.85,0.05 0.9,0.12 Q0.95,0.18 0.94,0.28 Q0.98,0.35 0.96,0.45 Q0.98,0.55 0.95,0.65 Q0.92,0.72 0.88,0.72 L0.88,0.92 Q0.88,0.98 0.82,0.98 L0.78,0.98 Q0.74,0.98 0.74,0.92 L0.74,0.75 Q0.6,0.78 0.5,0.78 Q0.4,0.78 0.3,0.75 L0.3,0.92 Q0.3,0.98 0.24,0.98 L0.2,0.98 Q0.16,0.98 0.16,0.92 L0.16,0.72 Q0.1,0.7 0.08,0.6 Q0.05,0.5 0.08,0.4 Z
  `
};

// Función helper para escalar coordenadas normalizadas
const scale = (val: number, size: number) => val * size;

export const SHAPE_PATHS: Record<Exclude<ShapeType, 'custom'>, ShapePath> = {
  rect: {
    draw: (ctx, width, height) => {
      const radius = 12;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(width - radius, 0);
      ctx.quadraticCurveTo(width, 0, width, radius);
      ctx.lineTo(width, height - radius);
      ctx.quadraticCurveTo(width, height, width - radius, height);
      ctx.lineTo(radius, height);
      ctx.quadraticCurveTo(0, height, 0, height - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
    },
  },

  'pig-body': {
    draw: (ctx, width, height) => {
      ctx.beginPath();
      // Realistic pig silhouette facing right
      ctx.moveTo(scale(0.02, width), scale(0.35, height));
      ctx.quadraticCurveTo(scale(0.01, width), scale(0.28, height), scale(0.05, width), scale(0.25, height));
      ctx.lineTo(scale(0.08, width), scale(0.22, height));
      // Left ear
      ctx.quadraticCurveTo(scale(0.06, width), scale(0.15, height), scale(0.04, width), scale(0.12, height));
      ctx.lineTo(scale(0.03, width), scale(0.08, height));
      ctx.quadraticCurveTo(scale(0.04, width), scale(0.05, height), scale(0.08, width), scale(0.08, height));
      ctx.lineTo(scale(0.12, width), scale(0.15, height));
      ctx.quadraticCurveTo(scale(0.15, width), scale(0.12, height), scale(0.2, width), scale(0.15, height));
      // Right ear
      ctx.quadraticCurveTo(scale(0.22, width), scale(0.08, height), scale(0.2, width), scale(0.04, height));
      ctx.quadraticCurveTo(scale(0.22, width), scale(0.01, height), scale(0.26, width), scale(0.05, height));
      ctx.lineTo(scale(0.28, width), scale(0.12, height));
      ctx.quadraticCurveTo(scale(0.32, width), scale(0.1, height), scale(0.4, width), scale(0.1, height));
      // Back
      ctx.lineTo(scale(0.85, width), scale(0.1, height));
      // Rear/tail area
      ctx.quadraticCurveTo(scale(0.92, width), scale(0.1, height), scale(0.95, width), scale(0.18, height));
      ctx.lineTo(scale(0.98, width), scale(0.28, height));
      ctx.quadraticCurveTo(scale(0.99, width), scale(0.32, height), scale(0.98, width), scale(0.38, height));
      ctx.lineTo(scale(0.95, width), scale(0.42, height));
      ctx.quadraticCurveTo(scale(0.96, width), scale(0.5, height), scale(0.95, width), scale(0.6, height));
      ctx.lineTo(scale(0.95, width), scale(0.72, height));
      ctx.quadraticCurveTo(scale(0.94, width), scale(0.78, height), scale(0.9, width), scale(0.78, height));
      ctx.lineTo(scale(0.88, width), scale(0.78, height));
      // Right leg
      ctx.lineTo(scale(0.88, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.88, width), scale(0.98, height), scale(0.82, width), scale(0.98, height));
      ctx.lineTo(scale(0.78, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.74, width), scale(0.98, height), scale(0.74, width), scale(0.92, height));
      ctx.lineTo(scale(0.74, width), scale(0.8, height));
      // Belly
      ctx.lineTo(scale(0.35, width), scale(0.8, height));
      // Left leg
      ctx.lineTo(scale(0.35, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.35, width), scale(0.98, height), scale(0.29, width), scale(0.98, height));
      ctx.lineTo(scale(0.25, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.21, width), scale(0.98, height), scale(0.21, width), scale(0.92, height));
      ctx.lineTo(scale(0.21, width), scale(0.78, height));
      ctx.lineTo(scale(0.15, width), scale(0.78, height));
      ctx.quadraticCurveTo(scale(0.08, width), scale(0.78, height), scale(0.06, width), scale(0.7, height));
      ctx.lineTo(scale(0.05, width), scale(0.55, height));
      ctx.quadraticCurveTo(scale(0.03, width), scale(0.45, height), scale(0.02, width), scale(0.35, height));
      ctx.closePath();
    },
  },

  'cow-body': {
    draw: (ctx, width, height) => {
      ctx.beginPath();
      // Realistic cow silhouette facing right with horns
      ctx.moveTo(scale(0.02, width), scale(0.4, height));
      ctx.quadraticCurveTo(scale(0.01, width), scale(0.35, height), scale(0.03, width), scale(0.3, height));
      ctx.lineTo(scale(0.06, width), scale(0.25, height));
      // Left horn
      ctx.quadraticCurveTo(scale(0.04, width), scale(0.18, height), scale(0.02, width), scale(0.12, height));
      ctx.lineTo(scale(0.01, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.02, width), scale(0.02, height), scale(0.06, width), scale(0.05, height));
      ctx.lineTo(scale(0.1, width), scale(0.15, height));
      ctx.lineTo(scale(0.15, width), scale(0.2, height));
      // Right horn
      ctx.quadraticCurveTo(scale(0.12, width), scale(0.12, height), scale(0.14, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.16, width), scale(0.02, height), scale(0.2, width), scale(0.06, height));
      ctx.lineTo(scale(0.22, width), scale(0.15, height));
      ctx.quadraticCurveTo(scale(0.28, width), scale(0.1, height), scale(0.4, width), scale(0.1, height));
      // Back
      ctx.lineTo(scale(0.75, width), scale(0.1, height));
      // Tail area
      ctx.quadraticCurveTo(scale(0.82, width), scale(0.1, height), scale(0.88, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.92, width), scale(0.02, height), scale(0.96, width), scale(0.08, height));
      ctx.lineTo(scale(0.94, width), scale(0.15, height));
      ctx.quadraticCurveTo(scale(0.98, width), scale(0.2, height), scale(0.98, width), scale(0.3, height));
      ctx.lineTo(scale(0.97, width), scale(0.45, height));
      ctx.quadraticCurveTo(scale(0.98, width), scale(0.55, height), scale(0.96, width), scale(0.65, height));
      ctx.lineTo(scale(0.95, width), scale(0.72, height));
      ctx.lineTo(scale(0.92, width), scale(0.72, height));
      // Right leg
      ctx.lineTo(scale(0.92, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.92, width), scale(0.98, height), scale(0.86, width), scale(0.98, height));
      ctx.lineTo(scale(0.82, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.78, width), scale(0.98, height), scale(0.78, width), scale(0.92, height));
      ctx.lineTo(scale(0.78, width), scale(0.75, height));
      // Belly
      ctx.lineTo(scale(0.32, width), scale(0.75, height));
      // Left leg
      ctx.lineTo(scale(0.32, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.32, width), scale(0.98, height), scale(0.26, width), scale(0.98, height));
      ctx.lineTo(scale(0.22, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.18, width), scale(0.98, height), scale(0.18, width), scale(0.92, height));
      ctx.lineTo(scale(0.18, width), scale(0.72, height));
      ctx.lineTo(scale(0.1, width), scale(0.72, height));
      ctx.quadraticCurveTo(scale(0.05, width), scale(0.7, height), scale(0.04, width), scale(0.6, height));
      ctx.lineTo(scale(0.03, width), scale(0.5, height));
      ctx.quadraticCurveTo(scale(0.02, width), scale(0.45, height), scale(0.02, width), scale(0.4, height));
      ctx.closePath();
    },
  },

  'lamb-body': {
    draw: (ctx, width, height) => {
      ctx.beginPath();
      // Fluffy lamb silhouette with wool texture
      ctx.moveTo(scale(0.08, width), scale(0.4, height));
      ctx.quadraticCurveTo(scale(0.05, width), scale(0.35, height), scale(0.06, width), scale(0.28, height));
      ctx.quadraticCurveTo(scale(0.04, width), scale(0.22, height), scale(0.06, width), scale(0.18, height));
      ctx.quadraticCurveTo(scale(0.08, width), scale(0.12, height), scale(0.14, width), scale(0.15, height));
      // Fluffy top - wave pattern for wool
      ctx.quadraticCurveTo(scale(0.12, width), scale(0.08, height), scale(0.15, width), scale(0.05, height));
      ctx.quadraticCurveTo(scale(0.2, width), scale(0.02, height), scale(0.24, width), scale(0.08, height));
      ctx.quadraticCurveTo(scale(0.28, width), scale(0.04, height), scale(0.35, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.42, width), scale(0.02, height), scale(0.5, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.58, width), scale(0.02, height), scale(0.65, width), scale(0.06, height));
      ctx.quadraticCurveTo(scale(0.72, width), scale(0.04, height), scale(0.78, width), scale(0.08, height));
      ctx.quadraticCurveTo(scale(0.85, width), scale(0.05, height), scale(0.9, width), scale(0.12, height));
      // Right side fluffy
      ctx.quadraticCurveTo(scale(0.95, width), scale(0.18, height), scale(0.94, width), scale(0.28, height));
      ctx.quadraticCurveTo(scale(0.98, width), scale(0.35, height), scale(0.96, width), scale(0.45, height));
      ctx.quadraticCurveTo(scale(0.98, width), scale(0.55, height), scale(0.95, width), scale(0.65, height));
      ctx.quadraticCurveTo(scale(0.92, width), scale(0.72, height), scale(0.88, width), scale(0.72, height));
      // Right leg
      ctx.lineTo(scale(0.88, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.88, width), scale(0.98, height), scale(0.82, width), scale(0.98, height));
      ctx.lineTo(scale(0.78, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.74, width), scale(0.98, height), scale(0.74, width), scale(0.92, height));
      ctx.lineTo(scale(0.74, width), scale(0.75, height));
      // Belly curve
      ctx.quadraticCurveTo(scale(0.6, width), scale(0.78, height), scale(0.5, width), scale(0.78, height));
      ctx.quadraticCurveTo(scale(0.4, width), scale(0.78, height), scale(0.3, width), scale(0.75, height));
      // Left leg
      ctx.lineTo(scale(0.3, width), scale(0.92, height));
      ctx.quadraticCurveTo(scale(0.3, width), scale(0.98, height), scale(0.24, width), scale(0.98, height));
      ctx.lineTo(scale(0.2, width), scale(0.98, height));
      ctx.quadraticCurveTo(scale(0.16, width), scale(0.98, height), scale(0.16, width), scale(0.92, height));
      ctx.lineTo(scale(0.16, width), scale(0.72, height));
      // Back to start logic
      ctx.quadraticCurveTo(scale(0.1, width), scale(0.7, height), scale(0.08, width), scale(0.6, height));
      ctx.quadraticCurveTo(scale(0.05, width), scale(0.5, height), scale(0.08, width), scale(0.4, height));
      ctx.closePath();
    },
  },
};

/**
 * Aplica una forma como máscara a un canvas existente
 */
export const applyShapeMask = (
  sourceCanvas: HTMLCanvasElement,
  shape: ShapeType,
  customShapeUrl?: string | null
): Promise<HTMLCanvasElement> => {
  return new Promise((resolve, reject) => {
    const width = sourceCanvas.width;
    const height = sourceCanvas.height;

    // Crear canvas de salida
    const outputCanvas = document.createElement('canvas');
    outputCanvas.width = width;
    outputCanvas.height = height;
    const ctx = outputCanvas.getContext('2d');

    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    // Si es rect, simplemente copiar con bordes redondeados
    if (shape === 'rect') {
      SHAPE_PATHS.rect.draw(ctx, width, height);
      ctx.clip();
      ctx.drawImage(sourceCanvas, 0, 0);
      resolve(outputCanvas);
      return;
    }

    // Si es custom con URL de imagen
    if (shape === 'custom' && customShapeUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        // Crear canvas de máscara
        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = width;
        maskCanvas.height = height;
        const maskCtx = maskCanvas.getContext('2d');

        if (!maskCtx) {
          reject(new Error('Could not get mask canvas context'));
          return;
        }

        // Dibujar la imagen de máscara
        maskCtx.drawImage(img, 0, 0, width, height);

        // Obtener datos de la máscara
        const maskData = maskCtx.getImageData(0, 0, width, height);
        const sourceCtx = sourceCanvas.getContext('2d');

        if (!sourceCtx) {
          reject(new Error('Could not get source canvas context'));
          return;
        }

        const sourceData = sourceCtx.getImageData(0, 0, width, height);

        // Aplicar máscara basada en el canal alpha o luminosidad
        for (let i = 0; i < maskData.data.length; i += 4) {
          // Usar luminosidad de la máscara como alpha
          const luminosity = (maskData.data[i] + maskData.data[i + 1] + maskData.data[i + 2]) / 3;
          sourceData.data[i + 3] = Math.min(sourceData.data[i + 3], luminosity);
        }

        ctx.putImageData(sourceData, 0, 0);
        resolve(outputCanvas);
      };
      img.onerror = () => {
        // Si falla, devolver sin máscara
        ctx.drawImage(sourceCanvas, 0, 0);
        resolve(outputCanvas);
      };
      img.src = customShapeUrl;
      return;
    }

    // Para formas predefinidas (pig, cow, lamb)
    // NOTE: Casting shape to exclude 'custom' as we handled it above
    const safeShape = shape as Exclude<ShapeType, 'custom'>;
    if (shape !== 'custom' && SHAPE_PATHS[safeShape]) {
      SHAPE_PATHS[safeShape].draw(ctx, width, height);
      ctx.clip();
      ctx.drawImage(sourceCanvas, 0, 0);
      resolve(outputCanvas);
      return;
    }

    // Fallback: copiar sin máscara
    ctx.drawImage(sourceCanvas, 0, 0);
    resolve(outputCanvas);
  });
};
