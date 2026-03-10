import { useState, useEffect } from 'react';
import { UploadSection } from './components/UploadSection';
import { ExampleCharts } from './components/ExampleCharts';
import './App.css';

const THEME_STORAGE_KEY = 'chart-app-theme';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const t = localStorage.getItem(THEME_STORAGE_KEY);
      return t === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
    document.documentElement.setAttribute('data-theme', next);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Chart Type Definitions – React</h1>
        <button type="button" className="btn btn-secondary" onClick={toggleTheme}>
          {theme === 'light' ? 'Dark' : 'Light'} mode
        </button>
      </div>

      <div className="info">
        <h2>About</h2>
        <p>
          This app uses the TypeScript chart type definitions with React and Chart.js.
          Upload your own data or browse the example charts below.
        </p>
      </div>

      <UploadSection />
      <ExampleCharts />
    </div>
  );
}

export default App;
