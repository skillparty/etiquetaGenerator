import React, { useRef, useState } from 'react';
import { Upload, Type, DollarSign, Scale, Palette, Frame, Maximize, AlignLeft, AlignCenter, AlignRight, ChevronDown, ChevronUp, Move } from 'lucide-react';

const AccordionItem = ({ title, isOpen, onToggle, children, icon: Icon }) => (
    <div className="accordion-item">
        <button className="accordion-header" onClick={onToggle}>
            <div className="accordion-title">
                {Icon && <Icon size={18} />}
                <span>{title}</span>
            </div>
            {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {isOpen && <div className="accordion-content">{children}</div>}
    </div>
);

const TextControlGroup = ({ label, prefix, data, onUpdate }) => (
    <div className="text-control-group">
        <label className="group-label">{label}</label>

        <div className="control-row">
            <label className="sub-label"><Maximize size={12} /> Tamaño</label>
            <input
                type="range"
                min="50"
                max="200"
                value={data[`${prefix}Size`] || 100}
                onChange={(e) => onUpdate(`${prefix}Size`, e.target.value)}
            />
        </div>

        <div className="control-row">
            <label className="sub-label"><Move size={12} /> Posición (X / Y)</label>
            <div className="xy-controls">
                <input
                    type="range"
                    min="-100"
                    max="100"
                    value={data[`${prefix}X`] || 0}
                    onChange={(e) => onUpdate(`${prefix}X`, e.target.value)}
                    title="Horizontal Offset"
                />
                <input
                    type="range"
                    min="-100"
                    max="100"
                    value={data[`${prefix}Y`] || 0}
                    onChange={(e) => onUpdate(`${prefix}Y`, e.target.value)}
                    title="Vertical Offset"
                />
            </div>
        </div>

        <div className="control-row">
            <div className="align-buttons">
                {['left', 'center', 'right'].map(align => (
                    <button
                        key={align}
                        className={`icon-btn ${data[`${prefix}Align`] === align ? 'active' : ''}`}
                        onClick={() => onUpdate(`${prefix}Align`, align)}
                    >
                        {align === 'left' && <AlignLeft size={16} />}
                        {align === 'center' && <AlignCenter size={16} />}
                        {align === 'right' && <AlignRight size={16} />}
                    </button>
                ))}
            </div>
        </div>
    </div>
);

const LabelEditor = ({ data, onUpdate }) => {
    const fileInputRef = useRef(null);
    const shapeInputRef = useRef(null);
    const [openSections, setOpenSections] = useState({
        details: true,
        branding: true,
        style: false,
        typography: false
    });

    const toggleSection = (section) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const themes = [
        { id: 'modern', name: 'Modern Dark', color: '#1e293b' },
        { id: 'white', name: 'Clean White', color: '#f8fafc' },
        { id: 'eco', name: 'Eco Fresh', color: '#10b981' },
        { id: 'saver', name: 'Super Saver', color: '#ef4444' },
    ];

    const frames = [
        { id: 'standard', name: 'Standard' },
        { id: 'bold', name: 'Bold' },
        { id: 'coupon', name: 'Coupon' },
        { id: 'classic', name: 'Classic' },
    ];

    const fonts = [
        { id: 'Inter', name: 'Inter (Standard)' },
        { id: 'Bebas Neue', name: 'Bebas Neue' },
        { id: 'Lobster', name: 'Lobster' },
        { id: 'Righteous', name: 'Righteous' },
        { id: 'Fredoka One', name: 'Fredoka One' },
        { id: 'Oswald', name: 'Oswald' },
    ];

    const shapes = [
        { id: 'rect', name: 'Rect', icon: 'Square' },
        { id: 'pig-body', name: 'Cerdo', icon: 'PigBody' },
        { id: 'cow-body', name: 'Vaca', icon: 'CowBody' },
        { id: 'lamb-body', name: 'Cordero', icon: 'LambBody' },
        { id: 'custom', name: 'Personalizado', icon: 'Upload' },
    ];

    const currencies = [
        { id: '$', name: 'USD ($)' },
        { id: 'Bs', name: 'Boliviano (Bs)' },
        { id: '€', name: 'Euro (€)' },
    ];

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

    const handleShapeUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                onUpdate('customShape', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="editor-panel glass-panel">
            <h2 className="panel-title">Editor de Etiquetas</h2>

            <AccordionItem
                title="Detalles del Producto"
                isOpen={openSections.details}
                onToggle={() => toggleSection('details')}
                icon={Type}
            >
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
                        <div className="price-inputs" style={{ display: 'flex', gap: '0.5rem' }}>
                            <select
                                value={data.currency}
                                onChange={(e) => onUpdate('currency', e.target.value)}
                                className="unit-select"
                                style={{ width: 'auto' }}
                            >
                                {currencies.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
                            </select>
                            <div className="input-wrapper" style={{ flex: 1 }}>
                                <DollarSign size={18} />
                                <input
                                    type="number"
                                    value={data.price}
                                    onChange={(e) => onUpdate('price', e.target.value)}
                                    placeholder="0.00"
                                />
                            </div>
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
            </AccordionItem>

            <AccordionItem
                title="Branding & Logo"
                isOpen={openSections.branding}
                onToggle={() => toggleSection('branding')}
                icon={Upload}
            >
                <div className="input-group">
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

                    {data.logo && (
                        <div className="logo-controls">
                            <div className="control-row">
                                <label className="sub-label"><Maximize size={14} /> Tamaño</label>
                                <input
                                    type="range"
                                    min="20"
                                    max="150"
                                    value={data.logoSize || 100}
                                    onChange={(e) => onUpdate('logoSize', e.target.value)}
                                />
                            </div>
                            <div className="control-row">
                                <label className="sub-label">Alineación</label>
                                <div className="align-buttons">
                                    <button
                                        className={`icon-btn ${data.logoAlign === 'left' ? 'active' : ''}`}
                                        onClick={() => onUpdate('logoAlign', 'left')}
                                    >
                                        <AlignLeft size={16} />
                                    </button>
                                    <button
                                        className={`icon-btn ${data.logoAlign === 'center' ? 'active' : ''}`}
                                        onClick={() => onUpdate('logoAlign', 'center')}
                                    >
                                        <AlignCenter size={16} />
                                    </button>
                                    <button
                                        className={`icon-btn ${data.logoAlign === 'right' ? 'active' : ''}`}
                                        onClick={() => onUpdate('logoAlign', 'right')}
                                    >
                                        <AlignRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </AccordionItem>

            <AccordionItem
                title="Diseño y Estilo"
                isOpen={openSections.style}
                onToggle={() => toggleSection('style')}
                icon={Palette}
            >
                <div className="input-group">
                    <label>Estilo Visual</label>
                    <div className="grid-options">
                        {themes.map(t => (
                            <button
                                key={t.id}
                                className={`option-btn ${data.theme === t.id ? 'active' : ''}`}
                                onClick={() => onUpdate('theme', t.id)}
                                style={{ '--theme-color': t.color }}
                            >
                                <div className="color-dot"></div>
                                <span>{t.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="input-group">
                    <label>Tipo de Marco</label>
                    <div className="grid-options">
                        {frames.map(f => (
                            <button
                                key={f.id}
                                className={`option-btn ${data.frame === f.id ? 'active' : ''}`}
                                onClick={() => onUpdate('frame', f.id)}
                            >
                                <Frame size={16} />
                                <span>{f.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="input-group">
                    <label>Forma de Etiqueta</label>
                    <div className="grid-options">
                        {shapes.map(s => (
                            <button
                                key={s.id}
                                className={`option-btn ${data.shape === s.id ? 'active' : ''}`}
                                onClick={() => onUpdate('shape', s.id)}
                            >
                                <span>{s.name}</span>
                            </button>
                        ))}
                    </div>

                    {data.shape === 'custom' && (
                        <div className="upload-box" style={{ marginTop: '1rem' }} onClick={() => shapeInputRef.current.click()}>
                            {data.customShape ? (
                                <div className="preview-thumb">
                                    <span style={{ fontSize: '0.8rem' }}>Máscara activa</span>
                                    <span>Cambiar archivo</span>
                                </div>
                            ) : (
                                <>
                                    <Upload size={24} />
                                    <span>Subir Silueta (PNG/SVG)</span>
                                </>
                            )}
                            <input
                                type="file"
                                ref={shapeInputRef}
                                onChange={handleShapeUpload}
                                accept="image/png, image/svg+xml"
                                hidden
                            />
                        </div>
                    )}
                </div>

                <div className="input-group">
                    <label>Tipografía Principal</label>
                    <select
                        value={data.fontFamily}
                        onChange={(e) => onUpdate('fontFamily', e.target.value)}
                        className="unit-select"
                        style={{ width: '100%', padding: '0.75rem' }}
                    >
                        {fonts.map(f => (
                            <option key={f.id} value={f.id} style={{ fontFamily: f.id }}>
                                {f.name}
                            </option>
                        ))}
                    </select>
                </div>
            </AccordionItem>

            <AccordionItem
                title="Tipografía y Posición"
                isOpen={openSections.typography}
                onToggle={() => toggleSection('typography')}
                icon={Move}
            >
                <TextControlGroup label="Nombre del Producto" prefix="productName" data={data} onUpdate={onUpdate} />
                <TextControlGroup label="Precio" prefix="price" data={data} onUpdate={onUpdate} />
                <TextControlGroup label="Peso / Unidad" prefix="weight" data={data} onUpdate={onUpdate} />
            </AccordionItem>

            <style>{`
        .glass-panel {
          background: var(--bg-panel);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .panel-title {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          padding-left: 0.5rem;
        }

        /* Accordion Styles */
        .accordion-item {
            border: 1px solid var(--border-color);
            background: var(--bg-app);
            border-radius: 12px;
            overflow: hidden;
            transition: all 0.2s;
        }

        .accordion-header {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1rem;
            background: transparent;
            border: none;
            color: var(--text-main);
            font-weight: 500;
            cursor: pointer;
            transition: background 0.2s;
        }

        .accordion-header:hover {
            background: rgba(255,255,255,0.03);
        }

        .accordion-title {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .accordion-content {
            padding: 1.5rem;
            border-top: 1px solid var(--border-color);
            background: rgba(0,0,0,0.1);
        }

        .input-group {
          margin-bottom: 1.25rem;
        }

        .input-group:last-child {
            margin-bottom: 0;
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

        .grid-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
        }

        .option-btn {
            background: var(--bg-app);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 0.75rem;
            color: var(--text-muted);
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.9rem;
            transition: all 0.2s;
        }

        .option-btn:hover {
            border-color: var(--primary);
            background: rgba(59, 130, 246, 0.05);
        }

        .option-btn.active {
            border-color: var(--primary);
            background: rgba(59, 130, 246, 0.1);
            color: var(--primary);
            font-weight: 600;
        }

        .color-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background-color: var(--theme-color);
            border: 1px solid rgba(0,0,0,0.1);
        }

        .logo-controls, .text-control-group {
            margin-top: 1rem;
            background: var(--bg-app);
            padding: 1rem;
            border-radius: 8px;
            border: 1px solid var(--border-color);
        }

        .text-control-group {
            margin-bottom: 1rem;
        }
        
        .group-label {
            font-weight: 600;
            color: var(--primary);
            margin-bottom: 0.75rem;
        }

        .control-row {
            margin-bottom: 0.75rem;
        }

        .control-row:last-child {
            margin-bottom: 0;
        }

        .sub-label {
            font-size: 0.8rem;
            color: var(--text-muted);
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }

        input[type="range"] {
            width: 100%;
            accent-color: var(--primary);
            cursor: pointer;
        }

        .xy-controls {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.5rem;
        }

        .align-buttons {
            display: flex;
            gap: 0.5rem;
        }

        .icon-btn {
            background: transparent;
            border: 1px solid var(--border-color);
            color: var(--text-muted);
            width: 32px;
            height: 32px;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }

        .icon-btn:hover {
            border-color: var(--primary);
            color: var(--text-main);
        }

        .icon-btn.active {
            background: var(--primary);
            border-color: var(--primary);
            color: white;
        }
      `}</style>
        </div>
    );
};

export default LabelEditor;
