<h1 align="center">3D Gravity Simulation</h1>

<p align="center">
  <img src="./images/gravitySimulation.png" alt="3D Gravity Simulation - Interactive particle physics with real-time gravity manipulation" width="800">
</p>


<p align="center">
<a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/license-MIT-blue.svg" /></a>
<a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18+-61DAFB?logo=react" /></a>
<a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5+-3178C6?logo=typescript" /></a>
<img src="https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl" />
</p>

<p align="center">
  This repository contains an <strong>interactive 3D gravity simulator</strong> built with React, TypeScript, and WebGL.
  Experience real-time N-body physics with accurate gravitational calculations, orbital mechanics, and preset scenarios.
</p>

<p align="center">
<a href="#introduction">Introduction</a> &nbsp;&bull;&nbsp;
<a href="#installation">Installation</a> &nbsp;&bull;&nbsp;
<a href="#usage">Usage</a> &nbsp;&bull;&nbsp;
<a href="#physics">Physics</a> &nbsp;&bull;&nbsp;
<a href="#contributing">Contributing</a> &nbsp;&bull;&nbsp;
<a href="#license">License</a>
</p>

# Introduction

This **3D Gravity Simulation** provides real-time visualization of gravitational forces between celestial bodies using WebGL.

## Features

You can:

- Simulate N-body gravitational systems with accurate physics (F = GMm/r²)
- Explore 5 preset scenarios: Solar System, Binary Stars, Triple Stars, Earth-Moon, Jupiter Moons
- Add planets and particles interactively with automatic orbital calculations
- Adjust simulation parameters: speed (0.1×-3×), gravity constant, and center locking
- Visualize orbital paths and observe Kepler's laws in action
- Switch between dark/light modes with clean, responsive UI

**Key Features:**
- Real-time N-body physics with gravitational softening
- Keplerian orbital mechanics (v = √(GM/r))
- Interactive 3D controls (drag to rotate, scroll to zoom)
- Collision detection with momentum conservation
- WebGL-accelerated rendering at 60 FPS

### 🎨 Light & Dark Modes

<p align="center">
  <img src="./images/image1.png" alt="Light Mode - Solar System with gravitational field visualization" width="49%">
  <img src="./images/image2.png" alt="Dark Mode - Triple star system with orbital trails" width="49%">
</p>

---

## Installation

#### Clone the repository
```bash
git clone https://github.com/yourusername/gravitySystem.git
cd gravitySystem
```

#### Install dependencies
```bash
npm install
```

#### Start development server
```bash
npm run dev
```
The app will open at `http://localhost:5173`

#### Build for production
```bash
npm run build
```

## Usage

### Basic Controls

| Action | Control |
|--------|---------|
| **Rotate View** | Left mouse drag |
| **Zoom** | Mouse wheel |
| **Add Planet** | Click "Add Planet" button |
| **Add Particles** | Click "Add Particles" (massless tracers) |
| **Pause/Play** | Pause/play button |
| **Reset** | Reset button |
| **Fullscreen** | Fullscreen toggle |

### Parameters

- **Simulation Speed** (0.1× - 3.0×): Control time flow
- **Gravitational Constant** (0.1 - 2.0): Adjust force strength
- **Lock Central Mass**: Keep primary star fixed (best for solar systems)
- **Show Trails**: Visualize orbital paths

### Preset Scenarios

1. **Solar System**: Realistic star + 6 planets demonstrating Kepler's laws
2. **Binary Stars**: Two stars orbiting their barycenter
3. **Triple Stars**: Stable Lagrange triangular configuration
4. **Earth-Moon**: Planet-moon system with realistic mass ratio
5. **Jupiter Moons**: Jupiter with 4 Galilean moons

---

## Physics

The simulation implements accurate Newtonian gravitational physics:

### Newton's Law of Universal Gravitation
```
F = GMm/r²
```

### Gravitational Softening
```
a = -GM/(r² + ε²)^(3/2) × r⃗
```
Where ε = 0.05 prevents singularities and ensures smooth orbits.

### Circular Orbit Velocity (Vis-Viva Equation)
```
v = √(GM/r)
```

### Binary System Dynamics
```
r₁ = m₂ × d / (m₁ + m₂)
v₁ = √(G × m₂² / ((m₁ + m₂) × d))
```

**Validation:** The physics has been verified through conservation law checks, Kepler's laws (T² ∝ r³), and long-term stability tests.

---

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **WebGL 2.0** - Hardware-accelerated 3D graphics
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Vite** - Build tool

---

## Project Structure

```
gravitySystem/
├── src/
│   ├── App.tsx                      # Main application
│   ├── components/
│   │   ├── GravityVisualization.tsx # Physics engine & WebGL
│   │   ├── TutorialOverlay.tsx      # Tutorial UI
│   │   ├── common/                  # Common components
│   │   └── ui/                      # shadcn/ui components
│   └── lib/                         # Utils
├── index.html
├── package.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Issue

This repository is actively maintained. If you face any issues, please [raise an issue](https://github.com/yourusername/gravitySystem/issues/new).

<h4>Liked the work?</h4>
Give the repository a star ⭐
