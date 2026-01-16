import React, { useRef } from 'react';
import { Upload, Type, DollarSign, Scale } from 'lucide-react';

const LabelEditor = ({ data, onUpdate }) => {
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onUpdate('logo', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="editor-panel glass-panel">
            <h2><span className="step-number">1</span> Detalles del Producto</h2>

            <div className="input-group">
                <label>Logo de la Empresa</label>
                <div
                    className="upload-box"
                    onClick={() => fileInputRef.current.click()}
                >
                    {data.logo ? (
                        <div className="preview-thumb">
                            <img src={data.logo} alt="Logo" />
                            <span>Cambiar imagen</span>
                        </div>
                    ) : (
                        <>
                            <Upload size={24} />
                            <span>Subir Logo (PNG/JPG)</span>
                        </>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        hidden
                    />
                </div>
            </div>

            <div className="input-group">
                <label>Nombre del Producto</label>
                <div className="input-wrapper">
                    <Type size={18} />
                    <input
                        type="text"
                        value={data.productName}
                        onChange={(e) => onUpdate('productName', e.target.value)}
                        placeholder="Ej. Arroz Premium"
                    />
                </div>
            </div>

            <div className="row">
                <div className="input-group">
                    <label>Precio</label>
                    <div className="input-wrapper">
                        <DollarSign size={18} />
                        <input
                            type="number"
                            value={data.price}
                            onChange={(e) => onUpdate('price', e.target.value)}
                            placeholder="0.00"
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label>Peso / Unidad</label>
                    <div className="weight-inputs">
                        <div className="input-wrapper">
                            <Scale size={18} />
                            <input
                                type="tex"
                                value={data.weight}
                                onChange={(e) => onUpdate('weight', e.target.value)}
                                placeholder="250"
                                className="weight-value"
                            />
                        </div>
                        <select
                            value={data.unit}
                            onChange={(e) => onUpdate('unit', e.target.value)}
                            className="unit-select"
                        >
                            <option value="gr">gr</option>
                            <option value="kg">kg</option>
                            <option value="ml">ml</option>
                            <option value="L">L</option>
                            <option value="und">und</option>
                        </select>
                    </div>
                </div>
            </div>

            <style>{`
        .glass-panel {
          background: var(--bg-panel);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        h2 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .step-number {
            background: var(--primary);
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

        .input-group {
          margin-bottom: 1.25rem;
        }

        label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .input-wrapper {
          position: relative;
          background: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          display: flex;
          align-items: center;
          padding: 0 1rem;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .input-wrapper:focus-within {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px var(--primary-glow);
        }

        .input-wrapper svg {
            color: var(--text-muted);
            margin-right: 0.75rem;
        }

        input {
          width: 100%;
          background: transparent;
          border: none;
          color: var(--text-main);
          padding: 0.85rem 0;
          font-size: 1rem;
          outline: none;
        }

        .upload-box {
          border: 2px dashed var(--border-color);
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-muted);
        }

        .upload-box:hover {
          border-color: var(--primary);
          background: rgba(59, 130, 246, 0.05);
          color: var(--primary);
        }

        .preview-thumb {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
        }

        .preview-thumb img {
            max-height: 60px;
            object-fit: contain;
        }

        .row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }

        .weight-inputs {
            display: flex;
            gap: 0.5rem;
        }

        .weight-value {
            flex: 1;
        }

        .unit-select {
            background: var(--bg-app);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            color: var(--text-main);
            padding: 0 1rem;
            outline: none;
            cursor: pointer;
        }

        .unit-select:focus {
            border-color: var(--primary);
        }
      `}</style>
        </div>
    );
};

export default LabelEditor;
