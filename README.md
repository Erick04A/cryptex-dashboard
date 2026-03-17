<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:000000,40:1a3a1a,100:0d5016&height=240&section=header&text=CRYPTEX&fontSize=64&fontColor=FFD700&fontAlignY=45&desc=Live%20Cryptocurrency%20Market%20Intelligence&descAlignY=66&descSize=14&descColor=a8d5a2&animation=fadeIn" width="100%"/>

[![React](https://img.shields.io/badge/React_18-000000?style=for-the-badge&logo=react&logoColor=2DB84B)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-000000?style=for-the-badge&logo=vite&logoColor=FFD700)](https://vitejs.dev/)
[![CoinGecko](https://img.shields.io/badge/CoinGecko%20API-000000?style=for-the-badge&logoColor=2DB84B)](https://coingecko.com)
[![Live](https://img.shields.io/badge/STATUS-LIVE-2DB84B?style=for-the-badge&labelColor=000000)]()

**[View Live Dashboard →](https://erick04a.github.io/cryptex-dashboard)**

</div>

---

## What this is

A real-time cryptocurrency market dashboard that tracks the top 20 coins by market cap. Data refreshes automatically every 30 seconds using the CoinGecko public API — no API key required.

Built as a portfolio piece to demonstrate React architecture, live data integration, and data visualization skills.

---

## Features

| Feature | Details |
|---|---|
| **Live Prices** | Auto-refreshes every 30 seconds via CoinGecko API |
| **Market Overview** | Cards showing total market cap, 24h volume and top gainer |
| **7-Day Chart** | SVG sparkline chart for any selected coin |
| **Sortable Table** | Click any column to sort ascending or descending |
| **Live Search** | Filter coins by name or symbol instantly |
| **No API Key** | Uses CoinGecko's free public API — works out of the box |

---

## Quick Start

```bash
git clone https://github.com/Erick04A/cryptex-dashboard.git
cd cryptex-dashboard
npm install
npm run dev
```

Open `http://localhost:5173` and the dashboard loads live market data immediately.

---

## Project Structure

```
cryptex-dashboard/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx        Navigation and refresh control
│   │   ├── StatCards.jsx     Market overview cards
│   │   ├── PriceChart.jsx    7-day SVG sparkline chart
│   │   └── CoinTable.jsx     Sortable and searchable data table
│   ├── App.jsx               Root component and data fetching
│   ├── App.css               Full design system
│   └── main.jsx              Entry point
│
├── index.html
├── vite.config.js
└── package.json
```

---

## Developer

<div align="center">

**ERICK QUINCHIGUANGO**

AI Automation Developer — Available for remote projects worldwide

[![GitHub](https://img.shields.io/badge/GitHub-Erick04A-000000?style=for-the-badge&logo=github&logoColor=2DB84B)](https://github.com/Erick04A)
[![Email](https://img.shields.io/badge/Contact-quinchiguango04de%40gmail.com-000000?style=for-the-badge&logo=gmail&logoColor=FFD700)](mailto:quinchiguango04de@gmail.com)

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,50:0d5016,100:1a3a1a&height=120&section=footer&text=Built%20to%20automate.%20Designed%20to%20scale.&fontSize=14&fontColor=FFD700&fontAlignY=65" width="100%"/>

</div>
