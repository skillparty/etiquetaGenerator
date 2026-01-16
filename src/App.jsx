import React, { useState } from 'react';
import LabelEditor from './components/LabelEditor';
import LabelPreview from './components/LabelPreview';
import { SHAPE_LAYOUTS } from './utils/layoutPresets';
import { LayoutDashboard } from 'lucide-react';

function App() {
  const [data, setData] = useState({
    productName: 'Producto Ejemplo',
    price: '9.99',
    weight: '250',
    unit: 'gr',
    logo: null,
    theme: 'modern',
    frame: 'standard',
    logoSize: 100, // percentage
    logoAlign: 'left', // left, center, right

    // TEXT CONTROLS
    productNameSize: 100, productNameAlign: 'left', productNameX: 0, productNameY: 0,
    priceSize: 100, priceAlign: 'right', priceX: 0, priceY: 0,
    weightSize: 100, weightAlign: 'left', weightX: 0, weightY: 0,

    // PHASE 5: NEW FEATURES
    fontFamily: 'Inter',
    shape: 'rect', // rect, pig, cow, lamb, custom
    customShape: null, // URL for uploaded mask
    currency: '$' // $, Bs, €
  });

  const handleUpdate = (field, value) => {
    setData(prev => {
      let newData = { ...prev, [field]: value };

      // SMART LAYOUT TRIGGER
      if (field === 'shape' && SHAPE_LAYOUTS[value]) {
        const layout = SHAPE_LAYOUTS[value];
        newData = {
          ...newData,
          // Product Name
          productNameX: layout.productName.x,
          productNameY: layout.productName.y,
          productNameAlign: layout.productName.align,
          productNameSize: layout.productName.size,
          // Price
          priceX: layout.price.x,
          priceY: layout.price.y,
          priceAlign: layout.price.align,
          priceSize: layout.price.size,
          // Weight
          weightX: layout.weight.x,
          weightY: layout.weight.y,
          weightAlign: layout.weight.align,
          weightSize: layout.weight.size,
          // Logo
          logoSize: layout.logo.size,
          logoAlign: layout.logo.align
        };
      }

      return newData;
    });
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <LayoutDashboard size={28} className="icon-primary" />
          <h1>Etiqueta <span className="highlight">Generator</span></h1>
        </div>
        <p className="subtitle">Crea etiquetas profesionales para supermercados</p>
      </header>

      <main className="main-layout">
        <section className="editor-section">
          <LabelEditor data={data} onUpdate={handleUpdate} />
        </section>

        <section className="preview-section">
          <LabelPreview data={data} />
        </section>
      </main>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          height: 100%;
        }

        .app-header {
          text-align: center;
          margin-bottom: 1rem;
        }

        .logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 0.5rem;
        }
        
        h1 {
          font-size: 2.5rem;
          font-weight: 800;
          letter-spacing: -0.05em;
        }

        .highlight {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: var(--text-muted);
          font-size: 1.1rem;
        }

        .main-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
        }

        .preview-section {
          position: sticky;
          top: 2rem;
        }
        
        .icon-primary {
          color: var(--primary);
        }

        @media (max-width: 900px) {
          .main-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
