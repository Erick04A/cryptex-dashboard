import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import StatCards from "./components/StatCards";
import PriceChart from "./components/PriceChart";
import CoinTable from "./components/CoinTable";
import "./App.css";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=1h,24h,7d";

export default function App() {
  const [coins, setCoins] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchCoins = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCoins(data);
      setFiltered(data);
      if (!selected && data.length > 0) setSelected(data[0]);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCoins();
    const interval = setInterval(fetchCoins, 30000);
    return () => clearInterval(interval);
  }, [fetchCoins]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      coins.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.symbol.toLowerCase().includes(q)
      )
    );
  }, [search, coins]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-orb" />
        <p>Fetching live market data...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header lastUpdated={lastUpdated} onRefresh={fetchCoins} />
      <main className="main">
        <StatCards coins={coins} />
        {selected && <PriceChart coin={selected} />}
        <CoinTable
          coins={filtered}
          search={search}
          onSearch={setSearch}
          onSelect={setSelected}
          selected={selected}
        />
      </main>
    </div>
  );
}
