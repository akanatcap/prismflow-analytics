<div align="center">
  <img src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" alt="PrismFlow Analytics Banner" width="800" />
  <h1>💎 PrismFlow Analytics</h1>
  <p><b>A professional-grade, AI-augmented data visualization & dashboarding platform.</b></p>
  
  [![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
  [![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)](https://reactjs.org/)
  [![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
  [![Gemini](https://img.shields.io/badge/AI-Gemini%202.0%20Flash-4285F4?logo=google-gemini)](https://ai.google.dev/)
</div>

---

## 🚀 Overview

PrismFlow Analytics is designed for analysts who need premium, high-fidelity visualizations with the power of generative AI. It combines a reactive React frontend for real-time exploratory analysis with a robust Python backend for server-side static rendering and advanced data science operations.

### ✨ Key Features

- **🤖 Antigravity Assistant**: A built-in AI chatbot (powered by Gemini-2.0-Flash) that suggests optimal chart configurations based on your dataset headers and patterns.
- **📊 Shared Charting Engine**: A centralized `ChartRenderer` component that provides 100% visual consistency between the workspace and the final dashboard widgets.
- **🎨 Deep Customization**: 
  - Native **Color Wheel** picker for series and background styles.
  - Granular **Text Customization** (Titles, Font Styles: Serif/Mono/Sans).
  - Advanced Recharts controls (Legend alignment, Data Labels, Linear/Log scales).
- **🏗️ Dashboard Constructor**:
  - Live, data-driven widgets (no more placeholders).
  - **Clone/Duplicate** functionality for rapid iteration.
  - Multi-device preview frames (Mobile, Tablet, Desktop).
- **🛒 Template Marketplace**: One-click deployment of professional analytical frames curated for Product, Engineering, and Finance.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Framer Motion, Lucide Icons.
- **Backend**: Python 3.10+, FastAPI, Pydantic, Seaborn/Matplotlib/Plotly.
- **AI Integration**: Google Generative AI (Gemini SDK).
- **Data Handling**: Fast JSON-based persistence layers for datasets, charts, and dashboards.

---

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [Python](https://www.python.org/) (v3.10+)
- [Gemini API Key](https://aistudio.google.com/app/apikey)

### 1. Repository Setup

```bash
git clone https://github.com/your-username/prismflow-analytics.git
cd prismflow-analytics
```

### 2. Frontend Installation

```bash
npm install
```

### 3. Backend Installation

```bash
pip install -r requirements.txt
```

### 4. Configuration

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_actual_api_key_here
```

### 5. Running the Platform

**Start the Backend:**
```bash
python main.py
```

**Start the Frontend:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## ⚖️ Current State & Honesty

PrismFlow is currently in an **Advanced Beta** stage.

| Feature | Status | Notes |
| :--- | :--- | :--- |
| **Recharts Rendering** | ✅ Stable | Supports Bar, Line, Area, Pie, Scatter, and Histogram. |
| **Backend Rendering** | 🧪 Experimental | Seaborn/Plotly integration is linked but performance varies with large datasets. |
| **AI Suggestions** | ✅ Stable | Highly accurate for schema-based chart selection. |
| **Persistence** | ✅ Functional | Saves to local JSON; concurrent multi-user support is not yet implemented. |
| **Responsive Preview** | 🟡 Partial | Viewport scaling works, but some complex Recharts responsive containers may slightly overflow in 'Mobile' view. |

### ⚠️ Known Issues
- Large CSV files (>100k rows) may experience slight UI lag during initial parsing.
- Native color wheel picker behavior may vary slightly between Chromium and Safari.

---

## 📜 License

Distributed under the Apache License 2.0. See `LICENSE` for more information.

---

<div align="center">
  <p>Built with ❤️ by the PrismFlow Team</p>
</div>
