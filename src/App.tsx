import React from 'react';
import LabelEditor from './components/LabelEditor';
import LabelPreview from './components/LabelPreview';
import { LabelProvider } from './context/LabelContext';
import { LayoutDashboard } from 'lucide-react';
import { MagneticText } from './components/MagneticText';
import './App.css';

const App: React.FC = () => {
  return (
    <LabelProvider>
      <div className="app-container">
        <header className="app-header">
          <div className="logo">
            <MagneticText threshold={150} strength={0.3}>
              <LayoutDashboard size={28} className="icon-primary" />
            </MagneticText>
            <MagneticText threshold={250} strength={0.4}>
              <h1>Etiqueta <span className="highlight">Generator</span></h1>
            </MagneticText>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <MagneticText threshold={200} strength={0.3}>
              <p className="subtitle">Crea etiquetas profesionales para supermercados</p>
            </MagneticText>
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            <MagneticText threshold={150} strength={0.5}>
              <p className="signature">Desarrollado por RollanSoft</p>
            </MagneticText>
          </div>
        </header>

        <main className="main-layout">
          <section className="editor-section">
            <LabelEditor />
          </section>

          <section className="preview-section">
            <LabelPreview />
          </section>
        </main>
      </div>
    </LabelProvider>
  );
}

export default App;
