# Mesh Circular Shift Visualizer

**PDC Assignment #02 — Spring 2026**  
**Student:** Ali Naqi — 23F-3052 — SE-6B

## 📐 About

Interactive web application that simulates and visualizes the **2-stage circular q-shift** operation on a 2D mesh topology in parallel computing.

### What is a Circular q-Shift?

In parallel computing, a circular q-shift is a permutation operation where node `i` transfers its data to node `(i + q) mod p`. On a 2D mesh, this is implemented efficiently in **two stages**:

1. **Stage 1 — Row Shift:** Each node shifts within its row by `(q mod √p)` positions
2. **Stage 2 — Column Shift:** Each node shifts within its column by `⌊q / √p⌋` positions

## 🚀 Live Deployment

**🔗 Live URL:** [https://mesh-shift-visualizer-two.vercel.app/](https://mesh-shift-visualizer-two.vercel.app/)

## 🛠️ Setup & Run Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/mesh-shift-visualizer.git
cd mesh-shift-visualizer

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
mesh-shift-visualizer/
├── public/
├── src/
│   ├── components/
│   │   ├── MeshGrid.js         ← Grid rendering + animation
│   │   ├── ControlPanel.js     ← User inputs + validation
│   │   └── ComplexityPanel.js  ← Analysis panel
│   ├── utils/
│   │   └── shiftLogic.js       ← Pure shift algorithm (testable)
│   ├── App.js                  ← Main application
│   ├── index.js                ← Entry point
│   └── style.css               ← Styling
├── index.html
├── README.md
└── package.json
```

## 🎯 Features

- **Input Controls:** Select `p` (4–64, perfect squares) and `q` (1 to p−1) with validation
- **Mesh Grid Visualization:** SVG-rendered √p × √p grid with node indices and data values
- **Step-by-Step Animation:** Animated Stage 1 (row shift) and Stage 2 (column shift) with directional arrows
- **Before/After States:** Three-panel view showing initial, after-row-shift, and final states
- **Complexity Analysis Panel:** Real-time Mesh vs Ring step comparison with bar chart
- **Verification:** Automatic correctness check of the shift result

## 📊 Complexity Analysis

| Topology | Formula             | Steps (p=16, q=5)             |
| -------- | ------------------- | ----------------------------- |
| **Ring** | min{q, p−q}         | min(5, 11) = 5                |
| **Mesh** | (q mod √p) + ⌊q/√p⌋ | (5 mod 4) + ⌊5/4⌋ = 1 + 1 = 2 |

The mesh is **60% more efficient** than the ring for this configuration!

## 🧪 Technology Stack

- **Vite** — Build tool and dev server
- **Vanilla JavaScript** — No framework dependencies
- **SVG** — Vector graphics for grid rendering
- **CSS3** — Glassmorphism, animations, responsive design

## 📝 License

This project was created for academic purposes — PDC course assignment.
