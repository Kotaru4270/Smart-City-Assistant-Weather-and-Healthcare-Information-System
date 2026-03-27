# 🏙️ Smart City Assistant

A full-stack **React + Node.js** application for real-time Weather, Healthcare & Tourism information.
Supports **UN SDG Goal 11** — Sustainable Cities and Communities.

---

## 🗂️ Project Structure

```
smart-city/
├── backend/                  ← Node.js + Express API
│   ├── server.js
│   ├── .env.example          ← Copy this to .env
│   ├── package.json
│   └── routes/
│       ├── weather.js        ← OpenWeatherMap API
│       ├── healthcare.js     ← Google Places API
│       └── admin.js          ← Status / config endpoints
│
└── frontend/                 ← React + Vite SPA
    ├── index.html
    ├── vite.config.js        ← Proxies /api → localhost:5000
    ├── package.json
    └── src/
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── Weather.jsx
        │   ├── Healthcare.jsx
        │   ├── Dashboard.jsx
        │   └── Admin.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   └── UI.jsx
        └── hooks/
            └── weatherUtils.js
```

---

## 🚀 Setup (5 minutes)

### Step 1 — Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2 — Configure API Keys

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
OPENWEATHER_API_KEY=paste_your_key_here
GOOGLE_MAPS_API_KEY=paste_your_key_here
PORT=5000
```

### Step 3 — Start both servers

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# → Running at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# → Running at http://localhost:3000
```

### Step 4 — Open the app

```
http://localhost:3000
```

---

## 🔑 Getting Free API Keys

### OpenWeatherMap (Weather page)
| Step | Action |
|------|--------|
| 1 | Go to [openweathermap.org/api](https://openweathermap.org/api) |
| 2 | Sign up free |
| 3 | Go to **API Keys** tab → copy the default key |
| 4 | Free tier: **1,000 calls/day** |

> ⏱️ New keys can take up to 2 hours to activate.

### Google Maps Platform (Healthcare map)
| Step | Action |
|------|--------|
| 1 | Go to [console.cloud.google.com](https://console.cloud.google.com) |
| 2 | Create a project |
| 3 | Enable: **Maps JavaScript API**, **Places API**, **Geocoding API** |
| 4 | Create credentials → **API Key** |
| 5 | Free tier: **$200/month credit** (~28,000 map loads) |

> 💡 The Healthcare map uses **OpenStreetMap/Leaflet** as fallback (no key needed for basic maps).

---

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with city search |
| Weather | `/weather` | Current weather + 7-day forecast |
| Healthcare | `/healthcare` | Nearby hospitals + Leaflet map |
| Dashboard | `/dashboard` | Stats, quick search, live preview |
| Admin | `/admin` | API status, key config, settings |

---

## 🛠️ Tech Stack

**Backend**
- Node.js + Express
- OpenWeatherMap REST API
- Google Places / Geocoding API
- dotenv, cors, node-fetch

**Frontend**
- React 18 + React Router v6
- Vite (dev server + build)
- Leaflet.js (open-source maps, no API key)
- Google Fonts: Sora + DM Sans

---

## 🌍 UN SDG 11

> "Make cities and human settlements inclusive, safe, resilient and sustainable"

This app supports SDG 11 by giving citizens access to essential city services — emergency healthcare, weather safety, and community information — from any device.
