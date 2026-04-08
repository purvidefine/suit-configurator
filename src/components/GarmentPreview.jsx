import { useState } from 'react';
import JacketPreview from './JacketPreview';
import TrouserPreview from './TrouserPreview';

export default function GarmentPreview({ fabricColor, fabricPattern, currentStep, jacketSelections, trouserSelections }) {
  const [view, setView] = useState('jacket');

  const activeView = currentStep === 2 ? 'trouser' : view;

  return (
    <div className="garment-preview">
      <div className="garment-preview__toggles">
        <button
          className={`garment-preview__toggle ${activeView === 'jacket' ? 'garment-preview__toggle--active' : ''}`}
          onClick={() => setView('jacket')}
          title="View Jacket"
        >
          <svg viewBox="0 0 30 40" width="30" height="40" fill={activeView === 'jacket' ? '#2c3e2d' : '#aaa'}>
            <path d="M5 8 L3 12 L2 30 L3 36 L12 37 L15 35 L18 37 L27 36 L28 30 L27 12 L25 8 L20 5 L17 4 L15 3 L13 4 L10 5 Z"/>
          </svg>
          {activeView === 'jacket' && <div className="garment-preview__toggle-bar" />}
        </button>
        <button
          className={`garment-preview__toggle ${activeView === 'trouser' ? 'garment-preview__toggle--active' : ''}`}
          onClick={() => setView('trouser')}
          title="View Trouser"
        >
          <svg viewBox="0 0 30 40" width="30" height="40" fill={activeView === 'trouser' ? '#2c3e2d' : '#aaa'}>
            <path d="M8 4 L7 20 L6 36 L14 36 L15 20 L16 36 L24 36 L23 20 L22 4 Z"/>
          </svg>
          {activeView === 'trouser' && <div className="garment-preview__toggle-bar" />}
        </button>
      </div>

      <div className="garment-preview__canvas">
        <div className="garment-preview__svg-wrapper">
          {activeView === 'jacket' ? (
            <JacketPreview
              fabricColor={fabricColor || '#3d3d3d'}
              pattern={fabricPattern || 'solid'}
              selections={jacketSelections || {}}
            />
          ) : (
            <TrouserPreview
              fabricColor={fabricColor || '#3d3d3d'}
              pattern={fabricPattern || 'solid'}
              selections={trouserSelections || {}}
            />
          )}
        </div>
      </div>

      <div className="garment-preview__hint">
        {fabricColor ? '' : 'Select a fabric to see preview'}
      </div>
    </div>
  );
}
