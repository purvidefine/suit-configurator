import { useState, useMemo } from 'react';
import fabrics from '../data/fabrics';

const SEASONS = ['All', 'Four Seasons', 'Spring Summer'];
const COMPOSITIONS = ['All', 'Wool', 'Linen', 'Cotton', 'Cashmere'];

export default function FabricStep({ selectedFabricId, onSelectFabric }) {
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [compositionFilter, setCompositionFilter] = useState('All');

  const filtered = useMemo(() => {
    return fabrics.filter((f) => {
      const matchSearch =
        !search ||
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.mill.toLowerCase().includes(search.toLowerCase());
      const matchSeason = seasonFilter === 'All' || f.season === seasonFilter;
      const matchComp =
        compositionFilter === 'All' ||
        f.composition.toLowerCase().includes(compositionFilter.toLowerCase());
      return matchSearch && matchSeason && matchComp;
    });
  }, [search, seasonFilter, compositionFilter]);

  return (
    <div className="fabric-step">
      <div className="fabric-step__header">
        <h2 className="fabric-step__title">Select a fabric</h2>
        <div className="fabric-step__controls">
          <div className="fabric-step__search">
            <svg className="fabric-step__search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="fabric-step__search-input"
            />
          </div>
          <button
            className="fabric-step__filter-btn"
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="11" y1="18" x2="13" y2="18" />
            </svg>
            FILTER BY
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="fabric-step__filters">
          <div className="fabric-step__filter-group">
            <label className="fabric-step__filter-label">Season</label>
            <div className="fabric-step__filter-options">
              {SEASONS.map((s) => (
                <button
                  key={s}
                  className={`fabric-step__filter-chip ${seasonFilter === s ? 'fabric-step__filter-chip--active' : ''}`}
                  onClick={() => setSeasonFilter(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="fabric-step__filter-group">
            <label className="fabric-step__filter-label">Composition</label>
            <div className="fabric-step__filter-options">
              {COMPOSITIONS.map((c) => (
                <button
                  key={c}
                  className={`fabric-step__filter-chip ${compositionFilter === c ? 'fabric-step__filter-chip--active' : ''}`}
                  onClick={() => setCompositionFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="fabric-step__grid">
        {filtered.map((fabric) => (
          <div
            key={fabric.id}
            className={`fabric-card ${selectedFabricId === fabric.id ? 'fabric-card--selected' : ''}`}
            onClick={() => onSelectFabric(fabric)}
          >
            <div
              className="fabric-card__swatch"
              style={{ backgroundColor: fabric.color }}
            >
              {fabric.pattern === 'pinstripe' && (
                <div className="fabric-card__pinstripes" />
              )}
              {fabric.season === 'Four Seasons' && (
                <span className="fabric-card__badge">TIMELESS</span>
              )}
            </div>
            <div className="fabric-card__info">
              <span className="fabric-card__mill">{fabric.mill}</span>
              <span className="fabric-card__name">{fabric.name}</span>
              <span className="fabric-card__season">{fabric.season}</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="fabric-step__empty">No fabrics match your search criteria.</div>
      )}
    </div>
  );
}
