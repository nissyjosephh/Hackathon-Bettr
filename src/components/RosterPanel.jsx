export default function RosterPanel({ scholars, activeId, onSelect }) {
  return (
    <section className="panel-roster">
      {scholars.map(scholar => (
        <div
          key={scholar.id}
          className={`roster-item${activeId === scholar.id ? ' active' : ''}`}
          onClick={() => onSelect(scholar.id)}
        >
          <div className="roster-img-container">
            <img src={scholar.image} className="roster-img" alt={scholar.name} />
          </div>
          <div className="roster-info">
            <div className="roster-name serif">{scholar.name}</div>
            <div className="roster-meta">
              <span className="heavy-underline">{scholar.field}</span>
              <span>{scholar.fundingLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
