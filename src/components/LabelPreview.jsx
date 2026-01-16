import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { Download, Loader2 } from 'lucide-react';

const LabelPreview = ({ data }) => {
    const labelRef = useRef(null);
    const [downloading, setDownloading] = useState(false);

    const handleDownload = async () => {
        if (!labelRef.current) return;
        setDownloading(true);

        try {
            const canvas = await html2canvas(labelRef.current, {
                scale: 2, // Higher resolution
                backgroundColor: '#ffffff', // Ensure white background for print
            });

            const link = document.createElement('a');
            link.download = `${data.productName.replace(/\s+/g, '-').toLowerCase()}-label.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            console.error('Download failed', err);
        } finally {
            setDownloading(false);
        }
    };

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

            <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                    {/* PIG - Classic butcher profile */}
                    <clipPath id="shape-pig-body" clipPathUnits="objectBoundingBox">
                        <path d="M0.1,0.25 C0.05,0.25 0.05,0.15 0.15,0.12 L0.85,0.1 C0.95,0.12 0.98,0.2 0.95,0.3 L0.95,0.7 C0.95,0.85 0.85,0.92 0.8,0.9 L0.8,0.95 L0.7,0.95 L0.7,0.9 L0.25,0.9 L0.25,0.95 L0.15,0.95 L0.15,0.9 C0.05,0.9 0.02,0.8 0.05,0.7 L0.05,0.4 C0.02,0.3 0.05,0.25 0.1,0.25 Z" />
                    </clipPath>

                    {/* COW - Boxy butcher profile */}
                    <clipPath id="shape-cow-body" clipPathUnits="objectBoundingBox">
                        <path d="M0.1,0.25 L0.15,0.1 L0.85,0.1 L0.9,0.25 L0.9,0.75 L0.85,0.9 L0.85,0.95 L0.75,0.95 L0.75,0.9 L0.2,0.9 L0.2,0.95 L0.1,0.95 L0.1,0.9 C0.05,0.8 0.05,0.6 0.05,0.4 C0.05,0.3 0.08,0.25 0.1,0.25 Z" />
                    </clipPath>

                    {/* LAMB - Wooly profile */}
                    <clipPath id="shape-lamb-body" clipPathUnits="objectBoundingBox">
                        <path d="M0.12,0.3 Q0.15,0.12 0.3,0.15 Q0.4,0.1 0.5,0.15 Q0.6,0.1 0.7,0.15 Q0.85,0.12 0.88,0.3 Q0.95,0.5 0.9,0.7 Q0.85,0.9 0.75,0.88 Q0.6,0.92 0.4,0.88 Q0.25,0.9 0.15,0.8 Q0.05,0.6 0.12,0.3 Z" />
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
                        '--mask-url': data.shape === 'custom' && data.customShape ? `url(${data.customShape})` : 'none'
                    }}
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

            <style>{`
         .preview-panel {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
         }

         .preview-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
         }

         h2 {
            font-size: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
         }

         .step-number {
            background: var(--accent);
            color: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.9rem;
            font-weight: bold;
         }

         .action-btn {
            background: var(--primary);
            color: white;
            border: none;
            padding: 0.75rem 1.25rem;
            border-radius: 8px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            transition: all 0.2s;
         }

         .action-btn:hover {
            background: #2563eb;
            transform: translateY(-1px);
         }

         .action-btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
         }

         .spin {
            animation: spin 1s linear infinite;
         }

         @keyframes spin {
             from { transform: rotate(0deg); }
             to { transform: rotate(360deg); }
         }

         .canvas-container {
            background: var(--bg-panel); /* Dark background for contrast */
            border-radius: 16px;
            padding: 3rem;
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid var(--border-color);
            position: relative;
            overflow: hidden;
         }
         
         /* Mesh gradient background for appeal */
         .canvas-container::before {
             content: '';
             position: absolute;
             top: -50%;
             left: -50%;
             width: 200%;
             height: 200%;
             background: radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 50%);
             z-index: 0;
             pointer-events: none;
         }

         /* THE ACTUAL LABEL (Printable Area) */
         .label-card {
             position: relative;
             z-index: 10;
             width: 400px;
             height: 250px;
             padding: 1.5rem;
             display: flex;
             flex-direction: column;
             overflow: hidden;
             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
             /* Default variables for Modern Dark */
             --card-bg: white;
             --card-text: #1a1a1a;
             --accent-color: #f1f5f9;
             --accent-text: #64748b;
             --border-color: transparent;
             --border-width: 0px;
             
             background: var(--card-bg);
             color: var(--card-text);
             border: var(--border-width) solid var(--border-color);
         }

         .label-content {
             height: 100%;
             display: flex;
             flex-direction: column;
             justify-content: space-between;
         }

         /* --- THEMES --- */
         .theme-modern {
             --card-bg: #1e293b;
             --card-text: white;
             --accent-color: #334155;
             --accent-text: #94a3b8;
         }

         .theme-white {
             --card-bg: #ffffff;
             --card-text: #000000;
             --accent-color: #f1f5f9;
             --accent-text: #64748b;
             border: 1px solid #e2e8f0;
         }

         .theme-eco {
             --card-bg: #ecfdf5; /* Green 50 */
             --card-text: #064e3b; /* Green 900 */
             --accent-color: #d1fae5; /* Green 100 */
             --accent-text: #059669; /* Green 600 */
         }

         .theme-saver {
             --card-bg: #fffbeb; /* Amber 50 */
             --card-text: #78350f; /* Amber 900 */
             --accent-color: #fef3c7; /* Amber 100 */
             --accent-text: #d97706; /* Amber 600 */
         }

         /* --- FRAMES --- */
         .frame-standard {
            border-radius: 12px;
         }

         .frame-bold {
            border: 4px solid var(--card-text) !important;
            border-radius: 0;
         }

         .frame-coupon {
            border: 3px dashed var(--accent-text) !important;
            border-radius: 12px;
         }

         .frame-classic {
            border: 6px double var(--card-text) !important;
            border-radius: 4px;
         }


         .label-header {
             height: 50px;
             display: flex;
             align-items: center;
         }

         /* SHAPES */
          .shape-pig-body {
              border-radius: 0;
              clip-path: url(#shape-pig-body);
              background-color: var(--card-bg);
              padding: 2.5rem 3rem 1.5rem 2rem;
          }

          .shape-cow-body {
              border-radius: 0;
              clip-path: url(#shape-cow-body);
              background-color: var(--card-bg);
              padding: 2.5rem 3rem 1.5rem 3rem;
          }

          .shape-lamb-body {
             border-radius: 0;
             clip-path: url(#shape-lamb-body);
             background-color: var(--card-bg);
             padding: 2.5rem 3rem 1.5rem 3rem;
          }

         .shape-custom {
            border-radius: 0;
            -webkit-mask-image: var(--mask-url);
            mask-image: var(--mask-url);
            -webkit-mask-size: contain;
            mask-size: contain;
            -webkit-mask-repeat: no-repeat;
            mask-repeat: no-repeat;
            -webkit-mask-position: center;
            mask-position: center;
            background-color: var(--card-bg);
            /* Reset border for masks as they handle the shape */
            border: none;
            padding: 3rem; /* Generic safe zone */
         }

         .logo-placeholder {
             font-weight: bold;
             color: var(--accent-text); /* Theme aware */
             font-size: 1.5rem;
             letter-spacing: 2px;
         }

         .product-name {
             color: var(--card-text); /* Theme aware */
             font-size: 1.75rem;
             line-height: 1.2;
             font-weight: 800;
             margin: 0;
             display: -webkit-box;
             -webkit-line-clamp: 2;
             -webkit-box-orient: vertical;
             overflow: hidden;
         }

         .weight-badge {
             display: inline-block;
             background: var(--accent-color); /* Theme aware */
             color: var(--accent-text); /* Theme aware */
             padding: 0.25rem 0.75rem;
             border-radius: 99px;
             font-weight: 600;
             font-size: 0.9rem;
         }

         .label-footer {
             display: flex;
             justify-content: flex-end;
             align-items: flex-end;
             border-top: 2px solid var(--accent-color); /* Theme aware */
             padding-top: 0.75rem;
         }

         .price-tag {
             text-align: right;
             color: var(--card-text); /* Theme aware */
             line-height: 1;
         }

         .instructions {
             text-align: center;
             color: var(--text-muted);
             font-size: 0.9rem;
         }
       `}</style>
        </div>
    );
};

export default LabelPreview;
