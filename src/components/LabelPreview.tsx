import React, { useRef, useState, CSSProperties } from 'react';
import html2canvas from 'html2canvas';
import { Download, Loader2, AlertCircle, X } from 'lucide-react';
import { useLabelContext } from '../context/LabelContext';
import { applyShapeMask } from '../utils/shapesPaths';
import './LabelPreview.css';

interface CustomCSSProperties extends CSSProperties {
  '--mask-url'?: string;
}

const LabelPreview: React.FC = () => {
    const { data } = useLabelContext();
    const labelRef = useRef<HTMLDivElement>(null);
    const [downloading, setDownloading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleDownload = async (): Promise<void> => {
        if (!labelRef.current) return;
        setDownloading(true);
        setError(null);

        const element = labelRef.current;
        const elementStyle = element.style as CSSStyleDeclaration & { webkitClipPath?: string; webkitMaskImage?: string };
        const originalClipPath = element.style.clipPath;
        const originalWebkitClipPath = elementStyle.webkitClipPath || '';
        const originalMaskImage = element.style.maskImage;
        const originalWebkitMaskImage = elementStyle.webkitMaskImage || '';

        try {
            // Temporalmente quitar clip-path y mask para html2canvas
            element.style.clipPath = 'none';
            elementStyle.webkitClipPath = 'none';
            element.style.maskImage = 'none';
            elementStyle.webkitMaskImage = 'none';

            // Capturar con html2canvas (sin la forma)
            const rawCanvas = await html2canvas(element, {
                scale: 2,
                backgroundColor: data.shape === 'rect' ? '#ffffff' : null,
                useCORS: true,
                logging: false,
            });

            // Aplicar la forma como máscara
            const maskedCanvas = await applyShapeMask(
                rawCanvas,
                data.shape,
                data.customShape
            );

            const link = document.createElement('a');
            const fileName = data.productName
                ? `${data.productName.replace(/\s+/g, '-').toLowerCase()}-label.png`
                : 'etiqueta.png';
            link.download = fileName;
            link.href = maskedCanvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error('Download failed', err);
            setError('Error al generar la imagen. Por favor, intenta de nuevo.');
        } finally {
            // Restaurar estilos originales
            element.style.clipPath = originalClipPath;
            elementStyle.webkitClipPath = originalWebkitClipPath;
            element.style.maskImage = originalMaskImage;
            elementStyle.webkitMaskImage = originalWebkitMaskImage;
            setDownloading(false);
        }
    };

    const dismissError = () => setError(null);

    return (
        <div className="preview-panel">
            <div className="preview-header">
                <h2><span className="step-number">2</span> Vista Previa</h2>
                <button
                    className="action-btn"
                    onClick={handleDownload}
                    disabled={downloading}
                >
                    {downloading ? <Loader2 className="spin" size={18} /> : <Download size={18} />}
                    <span>Descargar Etiqueta</span>
                </button>
            </div>

            {error && (
                <div className="error-banner">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                    <button className="dismiss-btn" onClick={dismissError}>
                        <X size={16} />
                    </button>
                </div>
            )}

            <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                    {/* PIG - Realistic pig silhouette facing right */}
                    <clipPath id="shape-pig-body" clipPathUnits="objectBoundingBox">
                        <path d="
                            M0.02,0.35
                            Q0.01,0.28 0.05,0.25
                            L0.08,0.22
                            Q0.06,0.15 0.04,0.12
                            L0.03,0.08
                            Q0.04,0.05 0.08,0.08
                            L0.12,0.15
                            Q0.15,0.12 0.2,0.15
                            Q0.22,0.08 0.2,0.04
                            Q0.22,0.01 0.26,0.05
                            L0.28,0.12
                            Q0.32,0.1 0.4,0.1
                            L0.85,0.1
                            Q0.92,0.1 0.95,0.18
                            L0.98,0.28
                            Q0.99,0.32 0.98,0.38
                            L0.95,0.42
                            Q0.96,0.5 0.95,0.6
                            L0.95,0.72
                            Q0.94,0.78 0.9,0.78
                            L0.88,0.78
                            L0.88,0.92
                            Q0.88,0.98 0.82,0.98
                            L0.78,0.98
                            Q0.74,0.98 0.74,0.92
                            L0.74,0.8
                            L0.35,0.8
                            L0.35,0.92
                            Q0.35,0.98 0.29,0.98
                            L0.25,0.98
                            Q0.21,0.98 0.21,0.92
                            L0.21,0.78
                            L0.15,0.78
                            Q0.08,0.78 0.06,0.7
                            L0.05,0.55
                            Q0.03,0.45 0.02,0.35
                            Z
                        " />
                    </clipPath>

                    {/* COW - Realistic cow silhouette facing right */}
                    <clipPath id="shape-cow-body" clipPathUnits="objectBoundingBox">
                        <path d="
                            M0.02,0.4
                            Q0.01,0.35 0.03,0.3
                            L0.06,0.25
                            Q0.04,0.18 0.02,0.12
                            L0.01,0.06
                            Q0.02,0.02 0.06,0.05
                            L0.1,0.15
                            L0.15,0.2
                            Q0.12,0.12 0.14,0.06
                            Q0.16,0.02 0.2,0.06
                            L0.22,0.15
                            Q0.28,0.1 0.4,0.1
                            L0.75,0.1
                            Q0.82,0.1 0.88,0.06
                            Q0.92,0.02 0.96,0.08
                            L0.94,0.15
                            Q0.98,0.2 0.98,0.3
                            L0.97,0.45
                            Q0.98,0.55 0.96,0.65
                            L0.95,0.72
                            L0.92,0.72
                            L0.92,0.92
                            Q0.92,0.98 0.86,0.98
                            L0.82,0.98
                            Q0.78,0.98 0.78,0.92
                            L0.78,0.75
                            L0.32,0.75
                            L0.32,0.92
                            Q0.32,0.98 0.26,0.98
                            L0.22,0.98
                            Q0.18,0.98 0.18,0.92
                            L0.18,0.72
                            L0.1,0.72
                            Q0.05,0.7 0.04,0.6
                            L0.03,0.5
                            Q0.02,0.45 0.02,0.4
                            Z
                        " />
                    </clipPath>

                    {/* LAMB - Fluffy lamb silhouette with wool texture */}
                    <clipPath id="shape-lamb-body" clipPathUnits="objectBoundingBox">
                        <path d="
                            M0.08,0.4
                            Q0.05,0.35 0.06,0.28
                            Q0.04,0.22 0.06,0.18
                            Q0.08,0.12 0.14,0.15
                            Q0.12,0.08 0.15,0.05
                            Q0.2,0.02 0.24,0.08
                            Q0.28,0.04 0.35,0.06
                            Q0.42,0.02 0.5,0.06
                            Q0.58,0.02 0.65,0.06
                            Q0.72,0.04 0.78,0.08
                            Q0.85,0.05 0.9,0.12
                            Q0.95,0.18 0.94,0.28
                            Q0.98,0.35 0.96,0.45
                            Q0.98,0.55 0.95,0.65
                            Q0.92,0.72 0.88,0.72
                            L0.88,0.92
                            Q0.88,0.98 0.82,0.98
                            L0.78,0.98
                            Q0.74,0.98 0.74,0.92
                            L0.74,0.75
                            Q0.6,0.78 0.5,0.78
                            Q0.4,0.78 0.3,0.75
                            L0.3,0.92
                            Q0.3,0.98 0.24,0.98
                            L0.2,0.98
                            Q0.16,0.98 0.16,0.92
                            L0.16,0.72
                            Q0.1,0.7 0.08,0.6
                            Q0.05,0.5 0.08,0.4
                            Z
                        " />
                    </clipPath>
                </defs>
            </svg>

            <div className="canvas-container">
                <div
                    id="label-canvas"
                    ref={labelRef}
                    className={`label-card theme-${data.theme || 'modern'} frame-${data.frame} shape-${data.shape || 'rect'}`}
                    style={{
                        fontFamily: data.fontFamily,
                        '--mask-url': data.shape === 'custom' && data.customShape ? `url(${data.customShape})` : 'none',
                    } as CustomCSSProperties}
                >
                    <div
                        className="label-header"
                        style={{ justifyContent: data.logoAlign === 'center' ? 'center' : data.logoAlign === 'right' ? 'flex-end' : 'flex-start' }}
                    >
                        {data.logo ? (
                            <img
                                src={data.logo}
                                alt="Brand"
                                className="brand-logo"
                                style={{ height: `${data.logoSize}%` }}
                            />
                        ) : (
                            <div className="logo-placeholder">LOGO</div>
                        )}
                    </div>

                    <div className="label-body">
                        <h1
                            className="product-name"
                            style={{
                                fontSize: `${(data.productNameSize || 100) / 100 * 1.75}rem`,
                                textAlign: data.productNameAlign || 'left',
                                transform: `translate(${data.productNameX}px, ${data.productNameY}px)`
                            }}
                        >
                            {data.productName || 'Nombre del Producto'}
                        </h1>
                        <div
                            className="product-meta"
                            style={{
                                textAlign: data.weightAlign || 'left',
                                transform: `translate(${data.weightX}px, ${data.weightY}px)`
                            }}
                        >
                            <span
                                className="weight-badge"
                                style={{
                                    fontSize: `${(data.weightSize || 100) / 100 * 0.9}rem`,
                                }}
                            >
                                {data.weight || '0'} {data.unit}
                            </span>
                        </div>
                    </div>

                    <div className="label-footer">
                        <div
                            className="price-tag"
                            style={{
                                textAlign: data.priceAlign || 'right',
                                transform: `translate(${data.priceX}px, ${data.priceY}px)`
                            }}
                        >
                            <div
                                style={{
                                    fontSize: `${(data.priceSize || 100) / 100 * 1}em`,
                                    display: 'inline-block'
                                }}
                            >
                                <span className="currency">{data.currency || '$'}</span>
                                <span className="amount">{data.price || '0.00'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="instructions">
                <p>Esta es una vista previa de alta resolución lista para imprimir.</p>
            </div>
        </div>
    );
};

export default LabelPreview;
