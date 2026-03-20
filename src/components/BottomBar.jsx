import { SmileyIcon } from './Icons';

export default function BottomBar({ portfolioCount, totalCommitment, scholarName }) {
  return (
    <footer className="bottom-bar">
      <div className="bottom-status">
        <SmileyIcon />
        <span className="heavy-underline">
          Portfolio ({portfolioCount} Student{portfolioCount !== 1 ? 's' : ''})
        </span>
      </div>
      <div className="bottom-total">
        Total Commitment{' '}
        <span style={{ marginLeft: '16px', fontSize: '16px' }} className="serif">
          ${totalCommitment.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
      </div>
      <button className="btn-checkout">
        <span className="heavy-underline">Invest in {scholarName} →</span>
      </button>
    </footer>
  );
}
