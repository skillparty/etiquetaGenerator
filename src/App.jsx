import React, { useState } from 'react';
import LabelEditor from './components/LabelEditor';
import LabelPreview from './components/LabelPreview';
import { LayoutDashboard } from 'lucide-react';

function App() {
  const [data, setData] = useState({
    productName: 'Producto Ejemplo',
    price: '9.99',
    weight: '250',
    unit: 'gr',
    logo: null // URL string or base64
  });

  const handleUpdate = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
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
