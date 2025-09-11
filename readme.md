# Lucky Wheel

> **Security Notice**: This is clean source code (no malware or backdoor). When running the source, you can read through it if you feel unsafe about executing it.

## Live Demo
**Try it now:** [https://xuxtxkvm.pinit.eth.limo](https://xuxtxkvm.pinit.eth.limo)

![Wheel UI](./docs/ui.png)

## AI-Powered Development
This project showcases the power of AI-assisted development:
- **95% AI Generated** - Core logic and UI components
- **5% Human Input** - Project direction and refinements
- **Research Process** - Initial idea research conducted with Gemini AI
- **Planning Documentation** - Detailed prompts and implementation ideas stored in `docs/prompt.txt`
- **Total Development Time: 4 hours**
  - 1 hour: Research and ideation
  - 1 hour: Setup plan/spec implementation
  - 1 hour: Vibe-Coding implementation
  - 1 hour: Documentation and workflow diagrams

The "Lucky Wheel" app was built entirely through AI-generated code, demonstrating the effectiveness of AI-assisted development workflows.

## Project Overview

Lucky Wheel is an interactive spinning wheel application that allows users to:
- **Customize sections** with their own labels/options
- **Spin the wheel** with realistic physics and animations
- **Get random results** with visual feedback

### Key Features
- **Beautiful UI** with gradient backgrounds and smooth animations
- **Configurable sections** - Add/remove wheel segments dynamically
- **Fair randomization** - Cryptographically secure random selection

## Vibe Workflow

![Vibe Workflow](./docs/vibe-workflow.png)

Our development process leverages modern AI tools for rapid prototyping and implementation.

## Tech Stack & Tools

### Frontend Framework
- **Vue.js 3** - Progressive JavaScript framework
- **Vite** - Fast build tool and dev server
- **SVG Graphics** - Scalable vector graphics for wheel rendering

### Development Tools
- **[Trae.ai](https://trae.ai)** - AI-powered IDE for intelligent coding
- **[Spec-kit](https://github.com/github/spec-kit)** - Specification and documentation toolkit
- **Vue.js Ecosystem** - Composition API, reactive data binding



## Development Setup

### Prerequisites
- Node.js (v20 or higher)
- npm package manager

### Installation & Running

1. **Clone the repository**
   ```bash
   git clone git@github.com:KhucHieuNghi/wheel-elfie.git
   cd wheel-elfie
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

## Specs Directory

The `docs/specs/` directory contains the specification-driven development artifacts:

- **prompt.txt** - Original feature requirements and development prompts including:
  - Lucky Wheel feature specifications with evenly divided sections
  - UI design requirements for visual consistency
  - Layout integrity across different item quantities (1-3+ items)
  - Vue.js conversion requirements with Vite compilation

This project follows a **specify → plan → implement** workflow using spec-driven development principles.

## Project Structure

```
whell/
├── .gitignore           # Git ignore rules
├── LICENSE              # Project license
├── index.html           # Main HTML file
├── package.json         # Dependencies and scripts
├── package-lock.json    # Locked dependency versions
├── readme.md            # This file
├── vite.config.js       # Vite configuration
├── vitest.config.js     # Vitest testing configuration
├── src/
│   ├── App.vue          # Main Vue component
│   ├── App.test.js      # Unit tests for App component
│   └── main.js          # Application entry point
├── public/
│   └── index.html       # HTML template
└── docs/
    ├── prompt.txt       # Development specifications
    ├── specs/           # Spec-driven development artifacts
    │   ├── 001-user-story/
    │   └── 002-convert-vuejs/
    ├── ui.png           # Current app UI screenshot
    ├── vibe-workflow.png # Workflow diagram
    └── wheel-example-ui.png # UI example screenshot
```

## Unit Testing

### Test Coverage
Our test suite includes **25 passing tests** covering:

- **Color Function Tests** - Alternating color logic for wheel sections
- **Geometry Calculations** - SVG sector paths, text positioning, rotation transforms
- **Update Wheel Function** - Input parsing, validation, whitespace handling
- **Spin Functionality** - Random rotation generation and range validation
- **Winner Determination** - Calculation based on rotation with full rotation handling
- **Input Validation** - Special characters, Unicode support, long section names
- **Mathematical Edge Cases** - Single sections, large section counts, precise positioning

### Running Tests

```bash
npm run test:run
```

### Test Philosophy
Tests focus on **function-only testing** without DOM manipulation, ensuring:
- Mathematical accuracy of wheel calculations
- Reliable business logic validation
- Comprehensive edge case coverage
- Fast execution with predictable results

## How to Use

1. **Configure Sections**: Use the left panel to add your custom wheel sections (one per line)
2. **Update Wheel**: Click "Update Wheel" to apply your changes
3. **Spin**: Click the central "SPIN" button to start the wheel
4. **View Result**: Wait for the animation to complete and see your winner!

---