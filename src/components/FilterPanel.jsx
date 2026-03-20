import { useState } from 'react';

export default function FilterPanel({ filters: initialFilters }) {
  const [filters, setFilters] = useState(initialFilters);

  const toggleFilter = (section, index) => {
    setFilters(prev => {
      const next = { ...prev };
      next[section] = prev[section].map((item, i) =>
        i === index ? { ...item, checked: !item.checked } : item
      );
      return next;
    });
  };

  return (
    <aside className="panel-filters">
      <div className="panel-header uppercase">Discovery Parameters</div>

      <div className="filter-section">
        <div className="filter-title uppercase">Field of Study →</div>
        <ul className="filter-list">
          {filters.fieldOfStudy.map((item, i) => (
            <li
              key={item.label}
              className="filter-item"
              onClick={() => toggleFilter('fieldOfStudy', i)}
            >
              <span
                className="filter-box"
                style={
                  item.checked
                    ? {
                        background: item.color || 'var(--text-main)',
                        borderColor: item.color || 'var(--border-color)',
                      }
                    : undefined
                }
              />
              <span className="heavy-underline">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section">
        <div className="filter-title uppercase">Background Context →</div>
        <ul className="filter-list">
          {filters.backgroundContext.map((item, i) => (
            <li
              key={item.label}
              className="filter-item"
              onClick={() => toggleFilter('backgroundContext', i)}
            >
              <span
                className="filter-box"
                style={
                  item.checked
                    ? {
                        background: item.color || 'var(--text-main)',
                        borderColor: item.color || 'var(--border-color)',
                      }
                    : undefined
                }
              />
              <span className="heavy-underline">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="filter-section" style={{ borderBottom: 'none', flexGrow: 1 }}>
        <div className="filter-title uppercase">Funding Required →</div>
        <div style={{ fontSize: '24px', fontWeight: 600, marginTop: '8px' }}>$10k — $50k</div>
      </div>
    </aside>
  );
}
