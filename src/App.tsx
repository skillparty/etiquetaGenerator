import React from 'react';
import LabelEditor from './components/LabelEditor';
import LabelPreview from './components/LabelPreview';
import { LabelProvider } from './context/LabelContext';
import { LayoutDashboard } from 'lucide-react';
import './App.css';

const App: React.FC = () => {
  return (
    <LabelProvider>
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
