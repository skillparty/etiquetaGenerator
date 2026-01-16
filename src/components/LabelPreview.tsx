import React, { useRef, useState, CSSProperties } from 'react';
import html2canvas from 'html2canvas';
import { Download, Loader2, AlertCircle, X, FileText } from 'lucide-react';
import { useLabelContext } from '../context/LabelContext';
import { jsPDF } from 'jspdf';
import { applyShapeMask, SVG_PATHS, ShapeType } from '../utils/shapesPaths';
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

    const handleDownloadPDF = async (): Promise<void> => {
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
            element.style.clipPath = 'none';
            elementStyle.webkitClipPath = 'none';
            element.style.maskImage = 'none';
            elementStyle.webkitMaskImage = 'none';

            const rawCanvas = await html2canvas(element, {
                scale: 3,
                backgroundColor: data.shape === 'rect' ? '#ffffff' : null,
                useCORS: true,
                logging: false,
            });

            const maskedCanvas = await applyShapeMask(
                rawCanvas,
                data.shape,
                data.customShape
            );

            const imgData = maskedCanvas.toDataURL('image/png');

            // Generate PDF exactly matching dimension of image (px)
            const pdfWidth = maskedCanvas.width;
            const pdfHeight = maskedCanvas.height;

            const pdf = new jsPDF({
                orientation: pdfWidth > pdfHeight ? 'landscape' : 'portrait',
                unit: 'px',
                format: [pdfWidth, pdfHeight]
            });

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

            const fileName = data.productName
                ? `${data.productName.replace(/\s+/g, '-').toLowerCase()}-label.pdf`
                : 'etiqueta.pdf';

            pdf.save(fileName);

        } catch (err) {
            console.error('PDF Download failed', err);
            setError('Error al generar el PDF. Por favor, intenta de nuevo.');
        } finally {
            element.style.clipPath = originalClipPath;
            elementStyle.webkitClipPath = originalWebkitClipPath;
            element.style.maskImage = originalMaskImage;
            elementStyle.webkitMaskImage = originalWebkitMaskImage;
            setDownloading(false);
        }
    };

    const dismissError = () => setError(null);

    // Frame Config Logic
    const getFrameStyles = () => {
        const color = 'var(--card-text)'; // Default to text color for frame
        const secondary = 'var(--accent-text)'; // Secondary color

        switch (data.frame) {
            case 'bold':
                return { stroke: color, strokeWidth: '0.04', strokeDasharray: 'none' };
            case 'coupon':
                return { stroke: secondary, strokeWidth: '0.015', strokeDasharray: '0.03, 0.02', strokeLinecap: 'round' };
            case 'classic':
                // Double strokes require multiple paths, handling simplified here as single thick
                // Better: we can render two paths if needed. For now sticking to one sophisticated style.
                return { stroke: color, strokeWidth: '0.01', strokeDasharray: 'none' }; // Simple classic thin
            case 'standard':
            default:
                return { stroke: 'transparent', strokeWidth: '0', strokeDasharray: 'none' };
        }
    };

    const frameStyle = getFrameStyles();
    const isSvgShape = data.shape !== 'rect' && data.shape !== 'custom' && SVG_PATHS[data.shape as keyof typeof SVG_PATHS];
    const svgPath = isSvgShape ? SVG_PATHS[data.shape as keyof typeof SVG_PATHS] : '';

    return (
        <div className="preview-panel">
            <div className="preview-header">
                <h2><span className="step-number">2</span> Vista Previa</h2>
                <div className="action-buttons" style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                        className="action-btn"
                        onClick={handleDownload}
                        disabled={downloading}
                        title="Descargar Imagen Transparente"
                    >
                        {downloading ? <Loader2 className="spin" size={18} /> : <Download size={18} />}
                        <span>PNG</span>
                    </button>
                    <button
                        className="action-btn secondary"
                        onClick={handleDownloadPDF}
                        disabled={downloading}
                        title="Descargar Documento para Imprimir"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
                    >
                        {downloading ? <Loader2 className="spin" size={18} /> : <FileText size={18} />}
                        <span>PDF</span>
                    </button>
                </div>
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
                    {/* Define ClipPaths from Constants */}
                    {Object.entries(SVG_PATHS).map(([key, d]) => (
                        <clipPath key={key} id={`shape-${key}`} clipPathUnits="objectBoundingBox">
                            <path d={d} />
                        </clipPath>
                    ))}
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
                    {/* SVG Frame Overlay - Only for preset shapes */}
                    {isSvgShape && data.frame !== 'standard' && (
                        <svg
                            className="shape-frame-overlay"
                            viewBox="0 0 1 1"
                            preserveAspectRatio="none"
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                pointerEvents: 'none',
                                zIndex: 0
                            }}
                        >
                            <path
                                d={svgPath}
                                fill="none"
                                vectorEffect="non-scaling-stroke"
                                stroke={frameStyle.stroke}
                                strokeWidth={frameStyle.strokeWidth}
                                strokeDasharray={frameStyle.strokeDasharray}
                                strokeLinecap="round" // Fix type if needed, but it's a string here
                            />
                        </svg>
                    )}

                    {/* Background Texture Layer */}
                    {data.logo && data.logoAsBackground && (
                        <div
                            className="background-texture"
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundImage: `url(${data.logo})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                opacity: 0.15,
                                pointerEvents: 'none',
                                zIndex: 0
                            }}
                        />
                    )}

                    <div
                        className="label-header"
                        style={{
                            justifyContent: data.logoAlign === 'center' ? 'center' : data.logoAlign === 'right' ? 'flex-end' : 'flex-start',
                            position: 'relative', // Ensure header stays above background
                            zIndex: 1
                        }}
                    >
                        {data.logo && !data.logoAsBackground ? (
                            <img
                                src={data.logo}
                                alt="Brand"
                                className={`brand-logo style-${data.logoStyle || 'none'}`}
                                style={{ height: `${data.logoSize}px` }}
                            />
                        ) : (
                            !data.logoAsBackground && <div className="logo-placeholder">LOGO</div>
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
