import Configurator from './components/Configurator';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__logo">
          <span className="app-header__brand">YOUR BRAND</span>
        </div>
        <nav className="app-header__nav">
          <a href="#">Clothing</a>
          <a href="#">Collections</a>
          <a href="#">Fabrics</a>
          <a href="#">Services</a>
        </nav>
        <div className="app-header__actions">
          <button className="app-header__icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
          <button className="app-header__icon-btn" aria-label="Account">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </header>
      <main>
        <Configurator />
      </main>
    </div>
  );
}

export default App;
