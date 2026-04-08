import { useState } from 'react';
import trouserOptions from '../data/trouserOptions';

export default function TrouserStep({ selections, onUpdate }) {
  const [expandedOption, setExpandedOption] = useState(null);

  const handleSelect = (optionKey, valueId) => {
    onUpdate({ ...selections, [optionKey]: valueId });
  };

  const toggleExpand = (key) => {
    setExpandedOption(expandedOption === key ? null : key);
  };

  const getSelectedLabel = (optionKey) => {
    const option = trouserOptions[optionKey];
    const selected = option.options.find((o) => o.id === selections[optionKey]);
    return selected ? selected.label : option.options[0].label;
  };

  return (
    <div className="options-step">
      <h2 className="options-step__title">Choose your options</h2>

      {Object.entries(trouserOptions).map(([key, option]) => (
        <div key={key} className="options-step__row">
          <button
            className="options-step__row-header"
            onClick={() => toggleExpand(key)}
          >
            <span className="options-step__row-label">{option.label.toUpperCase()}</span>
            <span className="options-step__row-value">
              {getSelectedLabel(key).toUpperCase()}
              <svg className={`options-step__chevron ${expandedOption === key ? 'options-step__chevron--open' : ''}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>
          {expandedOption === key && (
            <div className="options-step__dropdown">
              {option.options.map((opt) => (
                <button
                  key={opt.id}
                  className={`options-step__option ${selections[key] === opt.id ? 'options-step__option--selected' : ''}`}
                  onClick={() => {
                    handleSelect(key, opt.id);
                    setExpandedOption(null);
                  }}
                >
                  {opt.label}
                  {selections[key] === opt.id && (
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
