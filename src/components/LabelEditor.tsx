import React, { useRef, useState, ChangeEvent, ReactNode } from 'react';
import { Upload, Type, DollarSign, Scale, Palette, Frame, Maximize, AlignLeft, AlignCenter, AlignRight, ChevronDown, ChevronUp, Move, LucideIcon, Image as ImageIcon, Circle, Square, BoxSelect } from 'lucide-react';
import { useLabelContext } from '../context/LabelContext';
import type { LabelData } from '../types';
import './LabelEditor.css';

interface AccordionItemProps {
    title: string;
    isOpen: boolean;
    onToggle: () => void;
    children: ReactNode;
    icon?: LucideIcon;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ title, isOpen, onToggle, children, icon: Icon }) => (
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

interface TextControlGroupProps {
    label: string;
    prefix: 'productName' | 'price' | 'weight';
    data: LabelData;
    updateField: <K extends keyof LabelData>(field: K, value: LabelData[K]) => void;
}

const TextControlGroup: React.FC<TextControlGroupProps> = ({ label, prefix, data, updateField }) => {
    const sizeKey = `${prefix}Size` as keyof LabelData;
    const xKey = `${prefix}X` as keyof LabelData;
    const yKey = `${prefix}Y` as keyof LabelData;
    const alignKey = `${prefix}Align` as keyof LabelData;

    return (
        <div className="text-control-group">
            <label className="group-label">{label}</label>

            <div className="control-row">
                <label className="sub-label"><Maximize size={12} /> Tamaño</label>
                <input
                    type="range"
                    min="50"
                    max="200"
                    value={(data[sizeKey] as number) || 100}
                    onChange={(e) => updateField(sizeKey, Number(e.target.value) as never)}
                />
            </div>

            <div className="control-row">
                <label className="sub-label"><Move size={12} /> Posición (X / Y)</label>
                <div className="xy-controls">
                    <input
                        type="range"
                        min="-100"
                        max="100"
                        value={(data[xKey] as number) || 0}
                        onChange={(e) => updateField(xKey, Number(e.target.value) as never)}
                        title="Horizontal Offset"
                    />
                    <input
                        type="range"
                        min="-100"
                        max="100"
                        value={(data[yKey] as number) || 0}
                        onChange={(e) => updateField(yKey, Number(e.target.value) as never)}
                        title="Vertical Offset"
                    />
                </div>
            </div>

            <div className="control-row">
                <div className="align-buttons">
                    {(['left', 'center', 'right'] as const).map(align => (
                        <button
                            key={align}
                            className={`icon-btn ${data[alignKey] === align ? 'active' : ''}`}
                            onClick={() => updateField(alignKey, align as never)}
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
};

const LabelEditor: React.FC = () => {
    const { data, updateField } = useLabelContext();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const shapeInputRef = useRef<HTMLInputElement>(null);

    const handlePriceChange = (value: string): void => {
        const sanitized = value.replace(/[^0-9.]/g, '');
        const parts = sanitized.split('.');
        const formatted = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : sanitized;
        updateField('price', formatted);
    };

    const handleWeightChange = (value: string): void => {
        const sanitized = value.replace(/[^0-9.]/g, '');
        const parts = sanitized.split('.');
        const formatted = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : sanitized;
        updateField('weight', formatted);
    };
    const [openSections, setOpenSections] = useState({
        details: true,
        branding: true,
        style: false,
        typography: false
    });

    const toggleSection = (section: keyof typeof openSections): void => {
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

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateField('logo', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleShapeUpload = (e: ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateField('customShape', reader.result as string);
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
                            onChange={(e) => updateField('productName', e.target.value)}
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
                                onChange={(e) => updateField('currency', e.target.value as LabelData['currency'])}
                                className="unit-select"
                                style={{ width: 'auto' }}
                            >
                                {currencies.map(c => <option key={c.id} value={c.id}>{c.id}</option>)}
                            </select>
                            <div className="input-wrapper" style={{ flex: 1 }}>
                                <DollarSign size={18} />
                                <input
                                    type="text"
                                    inputMode="decimal"
                                    value={data.price}
                                    onChange={(e) => handlePriceChange(e.target.value)}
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
                                    type="text"
                                    inputMode="decimal"
                                    value={data.weight}
                                    onChange={(e) => handleWeightChange(e.target.value)}
                                    placeholder="250"
                                    className="weight-value"
                                />
                            </div>
                            <select
                                value={data.unit}
                                onChange={(e) => updateField('unit', e.target.value)}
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
                        onClick={() => fileInputRef.current?.click()}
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
                            <div className="control-row" style={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <label className="sub-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input
                                        type="checkbox"
                                        checked={data.logoAsBackground}
                                        onChange={(e) => updateField('logoAsBackground', e.target.checked)}
                                        style={{ width: 'auto', margin: 0 }}
                                    />
                                    <span style={{ fontSize: '0.9rem' }}>Usar como fondo</span>
                                </label>
                            </div>

                            {!data.logoAsBackground && (
                                <>
                                    <div className="control-row">
                                        <label className="sub-label"><Maximize size={14} /> Tamaño</label>
                                        <input
                                            type="range"
                                            min="20"
                                            max="150"
                                            value={data.logoSize || 100}
                                            onChange={(e) => updateField('logoSize', Number(e.target.value))}
                                        />
                                    </div>
                                    <div className="control-row">
                                        <label className="sub-label">Alineación</label>
                                        <div className="align-buttons">
                                            <button
                                                className={`icon-btn ${data.logoAlign === 'left' ? 'active' : ''}`}
                                                onClick={() => updateField('logoAlign', 'left')}
                                            >
                                                <AlignLeft size={16} />
                                            </button>
                                            <button
                                                className={`icon-btn ${data.logoAlign === 'center' ? 'active' : ''}`}
                                                onClick={() => updateField('logoAlign', 'center')}
                                            >
                                                <AlignCenter size={16} />
                                            </button>
                                            <button
                                                className={`icon-btn ${data.logoAlign === 'right' ? 'active' : ''}`}
                                                onClick={() => updateField('logoAlign', 'right')}
                                            >
                                                <AlignRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="control-row">
                                        <label className="sub-label">Estilo</label>
                                        <div className="align-buttons">
                                            <button
                                                className={`icon-btn ${data.logoStyle === 'none' ? 'active' : ''}`}
                                                onClick={() => updateField('logoStyle', 'none')}
                                                title="Cuadrado"
                                            >
                                                <Square size={16} />
                                            </button>
                                            <button
                                                className={`icon-btn ${data.logoStyle === 'rounded' ? 'active' : ''}`}
                                                onClick={() => updateField('logoStyle', 'rounded')}
                                                title="Redondeado"
                                            >
                                                <BoxSelect size={16} />
                                            </button>
                                            <button
                                                className={`icon-btn ${data.logoStyle === 'circle' ? 'active' : ''}`}
                                                onClick={() => updateField('logoStyle', 'circle')}
                                                title="Circular"
                                            >
                                                <Circle size={16} />
                                            </button>
                                            <button
                                                className={`icon-btn ${data.logoStyle === 'thumbnail' ? 'active' : ''}`}
                                                onClick={() => updateField('logoStyle', 'thumbnail')}
                                                title="Marco"
                                            >
                                                <Frame size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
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
                                onClick={() => updateField('theme', t.id as LabelData['theme'])}
                                style={{ '--theme-color': t.color } as React.CSSProperties}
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
                                onClick={() => updateField('frame', f.id as LabelData['frame'])}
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
                                onClick={() => updateField('shape', s.id as LabelData['shape'])}
                            >
                                <span>{s.name}</span>
                            </button>
                        ))}
                    </div>

                    {data.shape === 'custom' && (
                        <div className="upload-box" style={{ marginTop: '1rem' }} onClick={() => shapeInputRef.current?.click()}>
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
                        onChange={(e) => updateField('fontFamily', e.target.value)}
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
                <TextControlGroup label="Nombre del Producto" prefix="productName" data={data} updateField={updateField} />
                <TextControlGroup label="Precio" prefix="price" data={data} updateField={updateField} />
                <TextControlGroup label="Peso / Unidad" prefix="weight" data={data} updateField={updateField} />
            </AccordionItem>
        </div>
    );
};

export default LabelEditor;
