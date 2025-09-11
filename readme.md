# Lucky Wheel 🎯

## 🌐 Live Demo
**Try it now:** [https://c3aqlbiq.pinit.eth.limo](https://c3aqlbiq.pinit.eth.limo)

## 🤖 AI-Powered Development
This project showcases the power of AI-assisted development:
- **95% AI Generated** - Core logic and UI components
- **5% Human Input** - Project direction and refinements
- **Total Development Time: 4 hours**
  - 1 hour: Research and ideation
  - 1 hour: Setup plan/spec implementation
  - 1 hour: Vibe-Coding implementation
  - 1 hour: Documentation and workflow diagrams

## 💡 Project Overview

Lucky Wheel is an interactive spinning wheel application that allows users to:
- **Customize sections** with their own labels/options
- **Spin the wheel** with realistic physics and animations
- **Get random results** with visual feedback
- **Responsive design** that works on all devices

### Key Features
- 🎨 **Beautiful UI** with gradient backgrounds and smooth animations
- ⚙️ **Configurable sections** - Add/remove wheel segments dynamically
- 🎲 **Fair randomization** - Cryptographically secure random selection
- 📱 **Mobile responsive** - Works perfectly on phones and tablets
- 🎯 **Visual feedback** - Clear winner indication with animations

## 🔄 Vibe Workflow

![Vibe Workflow](./docs/vibe-workflow.png)

Our development process leverages modern AI tools for rapid prototyping and implementation.

## 🛠️ Tech Stack & Tools

### Frontend Framework
- **Vue.js 3** - Progressive JavaScript framework
- **Vite** - Fast build tool and dev server
- **SVG Graphics** - Scalable vector graphics for wheel rendering

### Development Tools
- **[Trae.ai](https://trae.ai)** - AI-powered IDE for intelligent coding
- **[Spec-kit](https://github.com/github/spec-kit)** - Specification and documentation toolkit
- **Vue.js Ecosystem** - Composition API, reactive data binding



## 🚀 Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm package manager

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wheel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📋 Specs Directory

The `docs/specs/` directory contains the specification-driven development artifacts:

- **prompt.txt** - Original feature requirements and development prompts including:
  - Lucky Wheel feature specifications with evenly divided sections
  - UI design requirements for visual consistency
  - Layout integrity across different item quantities (1-3+ items)
  - Vue.js conversion requirements with Vite compilation

This project follows a **specify → plan → implement** workflow using spec-driven development principles.

## 📁 Project Structure

```
wheel/
├── src/
│   ├── App.vue          # Main Vue component
│   └── main.js          # Application entry point
├── public/
│   └── index.html       # HTML template
├── docs/
│   ├── vibe-workflow.png
│   ├── prompt.txt       # Development specifications
│   └── specs/           # Spec-driven development artifacts
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## 🎮 How to Use

1. **Configure Sections**: Use the left panel to add your custom wheel sections (one per line)
2. **Update Wheel**: Click "Update Wheel" to apply your changes
3. **Spin**: Click the central "SPIN" button to start the wheel
4. **View Result**: Wait for the animation to complete and see your winner!

---