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

            <div className="canvas-container">
                <div id="label-canvas" ref={labelRef} className="label-card">
                    <div className="label-header">
                        {data.logo ? (
                            <img src={data.logo} alt="Brand" className="brand-logo" />
                        ) : (
                            <div className="logo-placeholder">LOGO</div>
                        )}
                    </div>

                    <div className="label-body">
                        <h1 className="product-name">{data.productName || 'Nombre del Producto'}</h1>
                        <div className="product-meta">
                            <span className="weight-badge">{data.weight || '0'} {data.unit}</span>
                        </div>
                    </div>

                    <div className="label-footer">
                        <div className="price-tag">
                            <span className="currency">$</span>
                            <span className="amount">{data.price || '0.00'}</span>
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
             background: white;
             width: 400px;
             height: 250px;
             padding: 1.5rem;
             border-radius: 12px;
             box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
             display: flex;
             flex-direction: column;
             justify-content: space-between;
             color: #1a1a1a;
             overflow: hidden;
         }

         .label-header {
             height: 50px;
             display: flex;
             align-items: center;
         }

         .brand-logo {
             max-height: 100%;
             max-width: 150px;
             object-fit: contain;
         }

         .logo-placeholder {
             font-weight: bold;
             color: #ccc;
             font-size: 1.5rem;
             letter-spacing: 2px;
         }

         .label-body {
             flex: 1;
             display: flex;
             flex-direction: column;
             justify-content: center;
             gap: 0.5rem;
         }

         .product-name {
             font-size: 1.75rem;
             line-height: 1.2;
             font-weight: 800;
             margin: 0;
             color: #111;
             display: -webkit-box;
             -webkit-line-clamp: 2;
             -webkit-box-orient: vertical;
             overflow: hidden;
         }

         .weight-badge {
             display: inline-block;
             background: #f1f5f9;
             color: #64748b;
             padding: 0.25rem 0.75rem;
             border-radius: 99px;
             font-weight: 600;
             font-size: 0.9rem;
         }

         .label-footer {
             display: flex;
             justify-content: flex-end;
             align-items: flex-end;
             border-top: 2px solid #f1f5f9;
             padding-top: 0.75rem;
         }

         .price-tag {
             text-align: right;
             color: #000;
             line-height: 1;
         }

         .price-tag .currency {
             font-size: 1.5rem;
             font-weight: 600;
             vertical-align: top;
             margin-right: 2px;
         }

         .price-tag .amount {
             font-size: 3.5rem;
             font-weight: 900;
             letter-spacing: -2px;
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
