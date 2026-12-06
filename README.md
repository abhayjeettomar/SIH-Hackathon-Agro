# AgriPulse 🌾 — Bilingual Crop Price & Profit Predictor

> **Smart India Hackathon (SIH) Project** | Ranked **#52 out of 500+ teams** in the Bennett University Internal SIH Hackathon.

**AgriPulse** is a bilingual, offline-first web application designed to help farmers and agricultural stakeholders make data-driven decisions by predicting crop market prices and estimating net profitability based on soil conditions, crop selection, and regional market trends.

---

## ✨ Key Features

- **🌐 Bilingual Support (English & Hindi):** Accessible interface tailored for regional farmers, ensuring ease of use across language barriers.
- **📴 Offline-First Architecture:** Built to function reliably in low-connectivity rural areas, caching critical crop/soil data locally and syncing when online.
- **📈 Crop Price & Profit Prediction:** Evaluates expected market prices alongside input costs (seeds, fertilizers, irrigation) to forecast net profit per acre/hectare.
- **🌱 Soil & Market Analytics:** Interactive dashboards comparing crop suitability across soil types and historical regional mandi/market trends.
- **🔐 Secure OTP Authentication:** Seamless, passwordless phone/email OTP login powered by Supabase Auth.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS / CSS3 |
| **Backend & Auth** | Supabase (PostgreSQL, Row-Level Security, OTP Authentication) |
| **Analytics & Logic** | TypeScript / Python (Crop yield & profitability modeling) |
| **Deployment & Tooling** | Git, GitHub, Vite Build Pipeline |

---

## 🏗️ System Architecture

```text
┌──────────────────────────────────────────────────────────┐
│                  Client (React + TypeScript)             │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────┐  │
│  │ Bilingual UI   │  │ Profit Engine  │  │ Local Cache│  │
│  │ (EN / HI)      │  │ (Soil/Market)  │  │ (Offline)  │  │
│  └───────┬────────┘  └───────┬────────┘  └─────┬──────┘  │
└──────────┼───────────────────┼─────────────────┼─────────┘
           │                   │                 │
           └───────────────────┼─────────────────┘
                               ▼
                ┌─────────────────────────────┐
                │          Supabase           │
                │  • OTP Authentication       │
                │  • Crop & Mandi Database    │
                │  • Sync & User Profiles     │
                └─────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- A **Supabase** project (for authentication and database sync)

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/abhayjeettomar/SIH-Hackathon-AgroP.git
   cd SIH-Hackathon-AgroP
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser to view the application.

---

## 📸 Screenshots & Demo

> *Tip: Add 2–3 screenshots of your Bilingual Dashboard, Profit Calculator, and Market Analytics views here before sharing your resume with recruiters!*

| Home & Language Toggle | Profit & Soil Predictor | Market Analytics |
| :---: | :---: | :---: |
| ![Dashboard](docs/screenshot-dashboard.png) | ![Predictor](docs/screenshot-predictor.png) | ![Analytics](docs/screenshot-analytics.png) |

---

## 🏆 Achievements

- **Top 10% Finish:** Ranked **#52 out of 500+ competing teams** at the Bennett University Internal Smart India Hackathon (SIH).

---

## 👨‍💻 Author

**Abhayjeet Tomar** — Lead Developer  
- GitHub: [@abhayjeettomar](https://github.com/abhayjeettomar)  
- LinkedIn: [in/abhayjeet-tomar](https://www.linkedin.com/in/abhayjeet-tomar)  
- Email: abhayjeettomar238@gmail.com