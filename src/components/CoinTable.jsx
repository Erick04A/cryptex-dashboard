import { useState } from "react";

function Pct({ val }) {
  if (val == null) return <span>—</span>;
  return (
    <span className={`pct ${val >= 0 ? "up" : "down"}`}>
      {val >= 0 ? "▲" : "▼"} {Math.abs(val).toFixed(2)}%
    </span>
  );
}

export default function CoinTable({ coins, search, onSearch, onSelect, selected }) {
  const [sortKey, setSortKey] = useState("market_cap_rank");
  const [sortDir, setSortDir] = useState("asc");

  function toggleSort(key) {
    sortKey === key
      ? setSortDir((d) => (d === "asc" ? "desc" : "asc"))
      : (setSortKey(key), setSortDir("asc"));
  }

  const sorted = [...coins].sort((a, b) => {
    const av = a[sortKey] ?? 0;
    const bv = b[sortKey] ?? 0;
    return sortDir === "asc" ? av - bv : bv - av;
  });

  const Th = ({ label, k }) => (
    <th className={`th ${sortKey === k ? "th--active" : ""}`} onClick={() => toggleSort(k)}>
      {label} {sortKey === k ? (sortDir === "asc" ? "↑" : "↓") : ""}
    </th>
  );

  return (
    <section className="table-section">
      <div className="table-header">
        <h3 className="table-title">Live Market</h3>
        <input
          className="search-input"
          placeholder="Search coin..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <div className="table-wrapper">
        <table className="coin-table">
          <thead>
            <tr>
              <Th label="#" k="market_cap_rank" />
              <th className="th">Coin</th>
              <Th label="Price" k="current_price" />
              <Th label="1h %" k="price_change_percentage_1h_in_currency" />
              <Th label="24h %" k="price_change_percentage_24h" />
              <Th label="7d %" k="price_change_percentage_7d_in_currency" />
              <Th label="Market Cap" k="market_cap" />
              <Th label="Volume 24h" k="total_volume" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((coin) => (
              <tr
                key={coin.id}
                className={`tr ${selected?.id === coin.id ? "tr--selected" : ""}`}
                onClick={() => onSelect(coin)}
              >
                <td className="td td--rank">{coin.market_cap_rank}</td>
                <td className="td td--coin">
                  <img src={coin.image} alt={coin.name} className="coin-img" />
                  <span className="coin-name">{coin.name}</span>
                  <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
                </td>
                <td className="td td--price">${coin.current_price?.toLocaleString()}</td>
                <td className="td"><Pct val={coin.price_change_percentage_1h_in_currency} /></td>
                <td className="td"><Pct val={coin.price_change_percentage_24h} /></td>
                <td className="td"><Pct val={coin.price_change_percentage_7d_in_currency} /></td>
                <td className="td">${(coin.market_cap / 1e9).toFixed(2)}B</td>
                <td className="td">${(coin.total_volume / 1e9).toFixed(2)}B</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
