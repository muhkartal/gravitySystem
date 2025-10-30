# Contributing to 3D Gravity Simulation

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## How to Contribute

### Reporting Bugs

If you find a bug, please [open an issue](https://github.com/yourusername/gravitySystem/issues/new) with:
- A clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Your browser and OS version

### Suggesting Features

Feature suggestions are welcome! Please [open an issue](https://github.com/yourusername/gravitySystem/issues/new) describing:
- The feature you'd like to see
- Why it would be useful
- How it might work

### Submitting Pull Requests

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/yourusername/gravitySystem.git`
3. **Create a branch**: `git checkout -b feature/your-feature-name`
4. **Make your changes**
5. **Test thoroughly** - ensure the simulation still works correctly
6. **Commit** with clear messages: `git commit -m "Add: description of changes"`
7. **Push** to your fork: `git push origin feature/your-feature-name`
8. **Open a Pull Request** with a clear description

## Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Code Guidelines

### TypeScript
- Use TypeScript for all new code
- Provide proper type annotations
- Avoid `any` types when possible

### Code Style
- Follow existing code formatting
- Use meaningful variable names
- Add comments for complex physics calculations
- Keep functions focused and modular

### Physics Accuracy
- Verify physics calculations are accurate
- Include comments explaining physics formulas
- Test with known scenarios (e.g., stable orbits)

### UI/UX
- Maintain the clean, monochromatic design
- Ensure responsive behavior
- Test on different screen sizes

## Areas for Contribution

We welcome contributions in these areas:

- **Physics Features**: Elliptical orbits, tidal effects, relativistic corrections
- **Visualizations**: Velocity fields, energy graphs, phase space diagrams
- **Performance**: Optimization for more objects, spatial partitioning
- **Mobile**: Touch controls, mobile-optimized UI
- **Accessibility**: Keyboard navigation, screen reader support
- **Documentation**: Improve README, add code comments
- **Testing**: Unit tests, integration tests

## Questions?

If you have questions, feel free to [open an issue](https://github.com/yourusername/gravitySystem/issues/new) or reach out to the maintainers.

Thank you for contributing! 🌟

