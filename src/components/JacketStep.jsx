import { useState } from 'react';
import jacketOptions from '../data/jacketOptions';

export default function JacketStep({ selections, onUpdate }) {
  const [expandedOption, setExpandedOption] = useState(null);

  const handleSelect = (optionKey, valueId) => {
    onUpdate({ ...selections, [optionKey]: valueId });
  };

  const toggleExpand = (key) => {
    setExpandedOption(expandedOption === key ? null : key);
  };

  const getSelectedLabel = (optionKey) => {
    const option = jacketOptions[optionKey];
    const selected = option.options.find((o) => o.id === selections[optionKey]);
    return selected ? selected.label : option.options[0].label;
  };

  return (
    <div className="options-step">
      <h2 className="options-step__title">Choose your options</h2>

      {/* Model selection with visual thumbnails */}
      <div className="options-step__row">
        <button
          className="options-step__row-header"
          onClick={() => toggleExpand('model')}
        >
          <span className="options-step__row-label">MODEL</span>
          <span className="options-step__row-value">
            {getSelectedLabel('model').toUpperCase()}
            <svg className={`options-step__chevron ${expandedOption === 'model' ? 'options-step__chevron--open' : ''}`} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>
        {expandedOption === 'model' && (
          <div className="options-step__model-grid">
            {jacketOptions.model.options.map((opt) => (
              <button
                key={opt.id}
                className={`options-step__model-card ${selections.model === opt.id ? 'options-step__model-card--selected' : ''}`}
                onClick={() => handleSelect('model', opt.id)}
              >
                <div className="options-step__model-icon">
                  <svg viewBox="0 0 60 80" width="60" height="80" fill="none" stroke="#2c3e2d" strokeWidth="1">
                    {opt.id === 'double-breasted' ? (
                      <path d="M10 15 L8 20 L5 40 L4 65 L20 66 L30 64 L40 66 L56 65 L55 40 L52 20 L50 15 L42 10 L35 8 L30 7 L25 8 L18 10 Z M25 20 L30 60 M35 20 L30 60 M22 30 Q27 32 30 30 M38 30 Q33 32 30 30" />
                    ) : opt.id === 'three-buttons' ? (
                      <path d="M10 15 L8 20 L5 40 L4 65 L20 66 L30 64 L40 66 L56 65 L55 40 L52 20 L50 15 L42 10 L35 8 L30 7 L25 8 L18 10 Z M30 7 L30 64 M22 18 L30 25 M38 18 L30 25" />
                    ) : (
                      <path d="M10 15 L8 20 L5 40 L4 65 L20 66 L30 64 L40 66 L56 65 L55 40 L52 20 L50 15 L42 10 L35 8 L30 7 L25 8 L18 10 Z M30 7 L30 64 M22 18 L30 25 M38 18 L30 25" />
                    )}
                  </svg>
                </div>
                <span className="options-step__model-label">{opt.label.toUpperCase()}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Remaining options as dropdown rows */}
      {Object.entries(jacketOptions)
        .filter(([key]) => key !== 'model')
        .map(([key, option]) => (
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

      {/* Monogram input */}
      <div className="options-step__row">
        <div className="options-step__row-header options-step__row-header--static">
          <span className="options-step__row-label">MONOGRAM</span>
          <input
            type="text"
            className="options-step__monogram-input"
            placeholder="Enter initials (optional)"
            maxLength={5}
            value={selections.monogram || ''}
            onChange={(e) => onUpdate({ ...selections, monogram: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
