import jacketOptions from '../data/jacketOptions';
import trouserOptions from '../data/trouserOptions';
import QuoteForm from './QuoteForm';

function getLabel(options, key, valueId) {
  const option = options[key];
  if (!option) return valueId || '—';
  const found = option.options.find((o) => o.id === valueId);
  return found ? found.label : valueId || '—';
}

export default function SummaryStep({ fabric, jacketSelections, trouserSelections }) {
  const buildConfigSummary = () => {
    const lines = [];
    lines.push('=== SUIT CONFIGURATION ===');
    lines.push('');
    lines.push('--- FABRIC ---');
    if (fabric) {
      lines.push(`Fabric: ${fabric.name}`);
      lines.push(`Mill: ${fabric.mill}`);
      lines.push(`Composition: ${fabric.composition}`);
      lines.push(`Season: ${fabric.season}`);
    }
    lines.push('');
    lines.push('--- JACKET ---');
    Object.entries(jacketOptions).forEach(([key]) => {
      lines.push(`${jacketOptions[key].label}: ${getLabel(jacketOptions, key, jacketSelections[key])}`);
    });
    if (jacketSelections.monogram) {
      lines.push(`Monogram: ${jacketSelections.monogram}`);
    }
    lines.push('');
    lines.push('--- TROUSER ---');
    Object.entries(trouserOptions).forEach(([key]) => {
      lines.push(`${trouserOptions[key].label}: ${getLabel(trouserOptions, key, trouserSelections[key])}`);
    });
    return lines.join('\n');
  };

  return (
    <div className="summary-step">
      <h2 className="summary-step__title">Your Configuration</h2>

      {/* Fabric Summary */}
      <div className="summary-step__section">
        <h3 className="summary-step__section-title">Fabric</h3>
        {fabric ? (
          <div className="summary-step__section-content">
            <div className="summary-step__fabric-preview">
              <div
                className="summary-step__fabric-swatch"
                style={{ backgroundColor: fabric.color }}
              />
              <div>
                <div className="summary-step__fabric-name">{fabric.name}</div>
                <div className="summary-step__fabric-mill">{fabric.mill}</div>
                <div className="summary-step__fabric-detail">{fabric.composition} &middot; {fabric.season}</div>
              </div>
            </div>
          </div>
        ) : (
          <p className="summary-step__empty">No fabric selected</p>
        )}
      </div>

      {/* Jacket Summary */}
      <div className="summary-step__section">
        <h3 className="summary-step__section-title">Jacket</h3>
        <div className="summary-step__options-grid">
          {Object.entries(jacketOptions).map(([key, option]) => (
            <div key={key} className="summary-step__option-row">
              <span className="summary-step__option-label">{option.label}</span>
              <span className="summary-step__option-value">
                {getLabel(jacketOptions, key, jacketSelections[key])}
              </span>
            </div>
          ))}
          {jacketSelections.monogram && (
            <div className="summary-step__option-row">
              <span className="summary-step__option-label">Monogram</span>
              <span className="summary-step__option-value">{jacketSelections.monogram}</span>
            </div>
          )}
        </div>
      </div>

      {/* Trouser Summary */}
      <div className="summary-step__section">
        <h3 className="summary-step__section-title">Trouser</h3>
        <div className="summary-step__options-grid">
          {Object.entries(trouserOptions).map(([key, option]) => (
            <div key={key} className="summary-step__option-row">
              <span className="summary-step__option-label">{option.label}</span>
              <span className="summary-step__option-value">
                {getLabel(trouserOptions, key, trouserSelections[key])}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Form */}
      <div className="summary-step__quote">
        <QuoteForm configSummary={buildConfigSummary()} />
      </div>
    </div>
  );
}
