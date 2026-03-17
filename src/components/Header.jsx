export default function Header({ lastUpdated, onRefresh }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-mark" />
        <div>
          <h1 className="header-title">CRYPTEX</h1>
          <p className="header-sub">Live Market Intelligence</p>
        </div>
      </div>
      <div className="header-right">
        {lastUpdated && (
          <span className="last-updated">
            Updated {lastUpdated.toLocaleTimeString()}
          </span>
        )}
        <button className="refresh-btn" onClick={onRefresh}>
          Refresh
        </button>
      </div>
    </header>
  );
}
