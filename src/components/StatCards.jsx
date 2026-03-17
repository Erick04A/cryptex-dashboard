function fmt(n) {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  return `$${n?.toLocaleString()}`;
}

export default function StatCards({ coins }) {
  const totalMarketCap = coins.reduce((s, c) => s + (c.market_cap || 0), 0);
  const totalVolume = coins.reduce((s, c) => s + (c.total_volume || 0), 0);
  const gainers = coins.filter((c) => c.price_change_percentage_24h > 0).length;
  const topGainer = [...coins].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  )[0];

  const cards = [
    { label: "Total Market Cap", value: fmt(totalMarketCap), accent: "green" },
    { label: "24h Volume", value: fmt(totalVolume), accent: "gold" },
    { label: "Gainers (Top 20)", value: `${gainers} / 20`, accent: "green" },
    {
      label: "Top Gainer 24h",
      value: topGainer
        ? `${topGainer.symbol.toUpperCase()} +${topGainer.price_change_percentage_24h?.toFixed(2)}%`
        : "—",
      accent: "gold",
    },
  ];

  return (
    <section className="stat-cards">
      {cards.map((c) => (
        <div key={c.label} className={`stat-card stat-card--${c.accent}`}>
          <p className="stat-label">{c.label}</p>
          <p className="stat-value">{c.value}</p>
        </div>
      ))}
    </section>
  );
}
