export default function PriceChart({ coin }) {
  const prices = coin.sparkline_in_7d?.price || [];
  if (prices.length === 0) return null;

  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const W = 800;
  const H = 160;
  const pad = 20;

  const points = prices
    .map((p, i) => {
      const x = pad + (i / (prices.length - 1)) * (W - pad * 2);
      const y = H - pad - ((p - min) / range) * (H - pad * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const isUp = coin.price_change_percentage_7d_in_currency >= 0;
  const color = isUp ? "#2DB84B" : "#ef4444";
  const change = coin.price_change_percentage_24h;

  return (
    <section className="chart-section">
      <div className="chart-header">
        <div className="chart-coin-info">
          <img src={coin.image} alt={coin.name} className="chart-coin-img" />
          <div>
            <h2 className="chart-coin-name">{coin.name}</h2>
            <span className="chart-coin-symbol">{coin.symbol.toUpperCase()}</span>
          </div>
        </div>
        <div className="chart-price-info">
          <p className="chart-price">${coin.current_price?.toLocaleString()}</p>
          <span className={`chart-change ${change >= 0 ? "up" : "down"}`}>
            {change >= 0 ? "▲" : "▼"} {Math.abs(change)?.toFixed(2)}% (24h)
          </span>
        </div>
      </div>
      <div className="chart-wrapper">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="chart-svg">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon
            points={`${pad},${H - pad} ${points} ${W - pad},${H - pad}`}
            fill="url(#chartGrad)"
          />
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <div className="chart-labels">
          <span>${min.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          <span>7-day price history</span>
          <span>${max.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
        </div>
      </div>
    </section>
  );
}
