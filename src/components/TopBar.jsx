import { SunIcon } from './Icons';

export default function TopBar() {
  return (
    <header className="top-bar">
      <div className="top-bar-left">S. Scholar → Portfolio</div>
      <div className="top-bar-right">
        <SunIcon />
        12:55 UTC +1
      </div>
    </header>
  );
}
