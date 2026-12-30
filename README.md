## Leaf colour coverage · portfolio build

Run `npm ci` and `npm run dev` with Node 24. Click **Inspect leaf** or open `/analysis/index.html`. Use a close crop of one leaf against a neutral background. Inspect yellow and brown areas within a green, yellow and brown colour mask. Choose **Try an example** for a reproducible test input. The new tool works locally and exports measured results as JSON. The preloaded dashboard and scenario flows are illustrative.

The overlay measures colour only. Lighting and backgrounds affect it. It cannot identify diseases or recommend treatment. Run `node --test tests/measure.test.mjs` and `npm run build` to verify.

# 🌾 CropGuard AI — AI-Powered Crop Disease Detection & Management System

> **Smart India Hackathon (SIH) Prototype**  
> An intelligent AgriTech platform combining deep learning foliar pathology prediction, Explainable AI (Grad-CAM attention heatmaps), automated disease severity assessment, and actionable agronomic management guidance.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Lucide Icons](https://img.shields.io/badge/Icons-Lucide-F56565)](https://lucide.dev/)
[![Recharts](https://img.shields.io/badge/Charts-Recharts-22C55E)](https://recharts.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## 📸 Key Features

- 🔬 **AI Foliar Pathology Scanner**: Upload or capture plant leaves with instant feedback and 1-click sample specimen presets.
- ⚡ **Multi-Stage Animated Inference Pipeline**: Simulates OpenCV contour segmentation, MobileNetV3 feature extraction, disease pattern classification, and advisory generation.
- 🧠 **Explainable AI (XAI) Grad-CAM Heatmaps**: Interactive Before/After split comparison slider and opacity controls showing convolutional attention hotspots on necrotic lesions.
- 📊 **Farmer Health Dashboard**: Real-time KPI statistics, microclimate fungal/bacterial spore risk forecast, and recent scan logs.
- 📈 **Macro Epidemiology Analytics**: Disease distribution donut charts, severity bar charts, 30-day health trends, and regional outbreak surveillance tables.
- 📚 **Crop Disease Encyclopedia**: Catalog of 15+ agricultural pathogens with visual symptoms, favorable microclimates, and organic management methods.
- 🌐 **Multilingual Support**: Available in English, हिन्दी (Hindi), मराठी (Marathi), and Español (Spanish).
- 🔌 **Dual Operational Engine**: Seamless toggle between Demo AI Mode and live FastAPI Backend (`VITE_API_URL`).

---

## 🛠️ Architecture & Tech Stack

```text
Frontend: React 18 + Vite + Custom AgriTech CSS Design System
Icons: Lucide React
Charts: Recharts
AI Explainability: HTML5 Canvas Grad-CAM Synthesizer & Split Slider
Backend Specification: FastAPI (Python) + PyTorch / MobileNetV3 + OpenCV
Database: PostgreSQL
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/soham5022/CropGuard-AI.git
cd CropGuard-AI
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 📜 3-Minute SIH Presentation Workflow

1. **Overview**: View the **Landing Page** and **Farmer Dashboard** for real-time microclimate risks.
2. **Scan**: Go to **Scan Crop**, select the *Tomato — Early Blight* or *Potato — Late Blight* preset.
3. **Analyze**: Click **Analyze Crop** to see the 6-stage edge AI pipeline in action.
4. **Diagnostic**: Review the **94.8% AI Confidence**, **Moderate Severity (38% Affected Area)**, and **Visual Symptoms**.
5. **Explainability**: Test the **Grad-CAM Attention Heatmap Split Slider**.
6. **Advisory & Export**: Review biological management guidance, save to history, or export the diagnostic sheet.

---

## 📄 License
This project is licensed under the MIT License.
