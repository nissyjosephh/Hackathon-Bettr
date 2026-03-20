import { StarburstBadge } from './Icons';

export default function DetailPanel({ scholar }) {
  if (!scholar) return null;

  const bioParagraphs = scholar.bio.split('\n\n');

  return (
    <article className="panel-detail">
      <div className="detail-bg-shape" />

      <div className="detail-content-wrapper">
        <header className="detail-hero">
          <h1 className="detail-name serif huge-title">
            {scholar.firstName}
            <br />
            {scholar.lastName}
          </h1>
          <div className="heavy-underline" style={{ fontSize: '18px', display: 'inline-block' }}>
            Currently →<br />
            {scholar.currentStudy}
          </div>
          <StarburstBadge />
        </header>

        <div className="detail-grid">
          <div className="detail-cell">
            <div className="cell-label uppercase">Academic Index →</div>
            <div className="cell-value serif">
              {scholar.gpa} <span style={{ fontSize: '14px' }} className="sans">GPA</span>
            </div>
          </div>
          <div className="detail-cell">
            <div className="cell-label uppercase">Funding Goal →</div>
            <div className="cell-value serif">
              ${scholar.funding.toLocaleString()}
            </div>
          </div>
          <div
            className="detail-cell"
            style={{ gridColumn: '1 / -1', borderBottom: 'var(--grid-line)' }}
          >
            <div className="cell-label uppercase">Achievements & Milestones →</div>
            <div style={{ fontSize: '16px' }}>
              {scholar.achievements.map((a, i) => (
                <span key={i}>
                  <span className="heavy-underline">{a}</span>
                  {i < scholar.achievements.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="detail-bio">
          {bioParagraphs.map((p, i) => (
            <span key={i}>
              {i > 0 && (
                <>
                  <br />
                  <br />
                </>
              )}
              {p}
            </span>
          ))}
        </div>

        <div className="detail-images">
          {scholar.workImages.map((img, i) => (
            <img key={i} src={img} className="detail-img" alt={`Work ${i + 1}`} />
          ))}
        </div>
      </div>
    </article>
  );
}
