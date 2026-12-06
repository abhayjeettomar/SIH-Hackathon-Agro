# AgriPulse — Bilingual Crop Price & Profit Predictor

> **Smart India Hackathon (SIH) Project** | Ranked **#52 out of 500+ teams** in the Bennett University Internal SIH Hackathon.

**AgriPulse** is a bilingual, offline-first agricultural decision-support web application built with **React**, **TypeScript**, **Vite**, and **Supabase**. It empowers farmers, agronomists, and agricultural planners to forecast crop market prices, evaluate soil-to-crop suitability, and calculate net profitability per unit of land—even in low- or zero-connectivity rural environments.

---

## Table of Contents

1. [Problem Statement & Motivation](#problem-statement--motivation)
2. [Core Features](#core-features)
3. [Technology Stack](#technology-stack)
4. [System Architecture & Offline-First Workflow](#system-architecture--offline-first-workflow)
5. [Profitability & Analytics Engine](#profitability--analytics-engine)
6. [Project Structure](#project-structure)
7. [Database & Authentication Design](#database--authentication-design)
8. [Getting Started](#getting-started)
9. [Environment Configuration](#environment-configuration)
10. [Available Scripts](#available-scripts)
11. [Future Roadmap](#future-roadmap)
12. [Author & Contact](#author--contact)

---

## Problem Statement & Motivation

Small and marginal farmers frequently face three critical information gaps during crop planning and post-harvest sales:

1. **Price & Margin Opacity:** Crop selection is often driven by habit rather than projected net margins after accounting for seed, fertilizer, irrigation, and labor costs.
2. **Language Barriers:** Most agricultural analytics platforms are exclusively in English, limiting adoption among Hindi-speaking farming communities.
3. **Intermittent Rural Connectivity:** Cloud-only web applications fail in fields and rural mandis where mobile data is unreliable or unavailable.

**AgriPulse** addresses all three bottlenecks by combining a localized **English / Hindi** interface, deterministic cost-and-yield profitability modeling, and an **offline-first local persistence layer** backed by **Supabase**.

---

## Core Features

### 1. Bilingual User Interface (English & Hindi)
- Instant, zero-reload switching between **English (`en`)** and **Hindi (`hi`)** across navigation, crop catalogs, soil descriptors, cost inputs, and analytical summaries.
- Localized agricultural terminology tailored for practical usability in Indian farming contexts.

### 2. Offline-First Architecture & Synchronization
- **Local Cache & Persistence:** Stores reference datasets (crop profiles, baseline mandi rates, soil suitability matrices) and user simulation records locally in browser storage (`localStorage` / IndexedDB).
- **Resilient Execution:** Full profit calculation, crop comparison, and historical scenario review remain functional with zero network connectivity.
- **Deferred Cloud Sync:** Queues user-created farm profiles and saved profitability reports locally when offline and synchronizes automatically with Supabase once connectivity is restored.

### 3. Crop Price & Net Profit Predictor
- Computes projected gross revenue and net profit based on:
  - Crop selection and regional variety
  - Cultivated area (acres / hectares)
  - Expected yield per unit area adjusted for soil compatibility
  - Itemized input expenditure (seeds, fertilizers, pesticides, irrigation, labor, and transport)
  - Estimated mandi selling price per quintal
- Generates clear break-even price thresholds and return-on-investment (ROI) percentages to quantify financial risk before sowing.

### 4. Soil & Market Profitability Analytics
- **Soil-Crop Compatibility Scoring:** Evaluates suitability across major soil classifications (Alluvial, Black/Regur, Red, Laterite, Sandy/Loamy) and flags yield penalties for suboptimal pairings.
- **Comparative Crop Matrix:** Ranks multiple candidate crops side-by-side by expected net profit, input capital required, and price volatility.
- **Regional Market Trend Insights:** Visualizes seasonal price movements to help farmers identify optimal sowing and selling windows.

### 5. Passwordless OTP Authentication
- Frictionless onboarding via **Supabase Auth OTP** (one-time passcode verification), eliminating complex password management while isolating user farm records through PostgreSQL Row-Level Security (RLS).

---

## Technology Stack

| Layer | Technologies & Tools | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18, TypeScript | Component-driven UI with strict static type safety |
| **Build Tooling** | Vite | Fast HMR development server and optimized production bundling |
| **Styling & UI** | CSS3 / Utility Styling, Responsive Layout | Mobile-first interface optimized for budget smartphones |
| **Backend & Database** | Supabase (PostgreSQL) | Managed relational database, RESTful APIs, and Row-Level Security |
| **Authentication** | Supabase Auth | Passwordless OTP verification and session persistence |
| **Offline Storage** | Web Storage / IndexedDB | Client-side caching of crop/soil datasets and offline calculation state |
| **Version Control** | Git, GitHub | Source control and collaborative hackathon workflow |

---

## System Architecture & Offline-First Workflow

```text
+-----------------------------------------------------------------------+
|                     Client Application (React + TS)                   |
|                                                                       |
|  +--------------------+   +--------------------+   +---------------+  |
|  | Bilingual i18n     |   | Profit & Soil      |   | Offline Cache |  |
|  | Layer (EN / HI)    |   | Analytics Engine   |   | & Sync Queue  |  |
|  +---------+----------+   +---------+----------+   +-------+-------+  |
|            |                        |                      |          |
|            +------------------------+----------------------+          |
|                                     |                                 |
+-------------------------------------|---------------------------------+
                                      |
                         [ Network Connectivity Check ]
                           /                        \
                   (Offline Mode)              (Online Mode)
                         /                            \
                        v                              v
         +-----------------------------+   +---------------------------+
         | Local Browser Persistence   |   |     Supabase Backend      |
         | - Cached Crop/Mandi Rates   |   | - PostgreSQL Database     |
         | - Saved Farm Scenarios      |   | - OTP Auth & JWT Session  |
         | - Pending Sync Operations   |   | - Row-Level Security      |
         +-----------------------------+   +---------------------------+
```

### Data Flow Summary
1. **Initialization:** On first load with internet access, AgriPulse authenticates the user via Supabase OTP and caches baseline crop, soil, and regional market datasets locally.
2. **Simulation & Calculation:** All profitability and soil-suitability calculations execute client-side in TypeScript, guaranteeing sub-millisecond responsiveness even on slow 2G/3G networks or airplane mode.
3. **Persistence & Sync:** Saved farm plans write immediately to local storage and reconcile asynchronously with PostgreSQL tables in Supabase whenever an active connection is detected.

---

## Profitability & Analytics Engine

AgriPulse models farm-level unit economics using a transparent, deterministic pipeline:

$$\text{Adjusted Yield} = \text{Base Yield}_{\text{crop}} \times \text{Soil Factor}_{\text{soil, crop}} \times \text{Area}$$

$$\text{Gross Revenue} = \text{Adjusted Yield} \times \text{Projected Mandi Price}$$

$$\text{Total Input Cost} = C_{\text{seed}} + C_{\text{fertilizer}} + C_{\text{irrigation}} + C_{\text{labor}} + C_{\text{misc}}$$

$$\text{Net Profit} = \text{Gross Revenue} - \text{Total Input Cost}$$

$$\text{Break-Even Price} = \frac{\text{Total Input Cost}}{\text{Adjusted Yield}}, \qquad \text{ROI (\%)} = \left(\frac{\text{Net Profit}}{\text{Total Input Cost}}\right) \times 100$$

This breakdown enables farmers to stress-test best-case, baseline, and conservative mandi price scenarios before committing working capital.

---

## Project Structure

```text
SIH-Hackathon-AgroP/
├── public/                  # Static assets, icons, and manifest files
├── src/
│   ├── components/          # Reusable UI cards, charts, language toggle, OTP modal
│   ├── contexts/            # AuthContext, LanguageContext (EN/HI), OfflineSyncContext
│   ├── data/                # Baseline crop, soil, and regional mandi reference datasets
│   ├── hooks/               # Custom hooks for network status, local cache, and calculations
│   ├── lib/                 # Supabase client initialization and typed API helpers
│   ├── pages/               # Dashboard, Profit Predictor, Soil & Market Analytics, Saved Plans
│   ├── types/               # TypeScript interfaces for crops, soil profiles, and simulations
│   ├── utils/               # Profit calculation formulas, unit converters, and formatters
│   ├── App.tsx              # Root routing and layout wrapper
│   └── main.tsx             # Application entry point
├── .env.example             # Environment variable template
├── index.html               # HTML shell
├── package.json             # Project dependencies and npm scripts
├── tsconfig.json            # TypeScript compiler configuration
└── vite.config.ts           # Vite bundler configuration
```

---

## Database & Authentication Design

AgriPulse leverages **Supabase** for secure user data management:

- **Authentication (`auth.users`):** Passwordless OTP login creates a verified user identity without requiring users to remember credentials.
- **Core Relational Tables:**
  - `profiles`: Stores farmer preferences, preferred language (`en` or `hi`), primary district/region, and default land unit.
  - `crops_reference`: Master catalog of supported crops, average yields, growth durations, and baseline market prices.
  - `soil_compatibility`: Mapping table scoring crop performance across soil types.
  - `profit_simulations`: Stores user-saved crop scenarios, itemized input costs, projected revenues, and timestamps.
- **Security:** PostgreSQL **Row-Level Security (RLS)** policies ensure that authenticated users can only read and modify their own saved `profiles` and `profit_simulations`, while `crops_reference` and `soil_compatibility` remain read-only.

---

## Getting Started

### Prerequisites
- **Node.js** `v18.0.0` or higher
- **npm** `v9.0.0` or higher (or `yarn` / `pnpm`)
- A free or paid **Supabase** project with Email/Phone OTP Auth enabled

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/abhayjeettomar/SIH-Hackathon-AgroP.git
   cd SIH-Hackathon-AgroP
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory (see [Environment Configuration](#environment-configuration)).

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` in your browser.

---

## Environment Configuration

Create a `.env` file in the project root with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

> **Note:** Never commit your `.env` file or expose `service_role` keys in frontend client code. Only the public `anon` key should be used with `VITE_` environment variables.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server with hot module replacement |
| `npm run build` | Type-checks with TypeScript and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally to verify offline caching and assets |
| `npm run lint` | Runs ESLint across the TypeScript/React codebase |

---

## Future Roadmap

- [ ] **Live AGMARKNET / e-NAM API Integration:** Automated daily ingestion of official government mandi commodity prices.
- [ ] **Hyperlocal Weather & Rainfall Risk Adjustment:** Factor seasonal monsoon forecasts into yield and irrigation cost estimates.
- [ ] **Voice Input in Hindi & Regional Dialects:** Speech-to-text crop and cost entry for hands-free accessibility.
- [ ] **PDF / WhatsApp Advisory Export:** One-click downloadable bilingual cost-and-profit summary sheet for farmers and rural credit officers.

---

## Author & Contact

**Abhayjeet Tomar** — Lead Developer  
B.Tech Computer Science & Engineering, Bennett University

- **GitHub:** [@abhayjeettomar](https://github.com/abhayjeettomar)
- **LinkedIn:** [linkedin.com/in/abhayjeet-tomar](https://www.linkedin.com/in/abhayjeet-tomar)
- **Email:** abhayjeettomar238@gmail.com