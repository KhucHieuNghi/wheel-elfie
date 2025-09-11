# Lucky Wheel - Vue.js Application

This is a Vue.js conversion of the original Lucky Wheel HTML application. The application maintains all the original functionality while leveraging Vue.js for better component structure and reactivity.

## Features

- **Interactive Spinning Wheel**: Click the SPIN button to randomly select from configured sections
- **Configurable Sections**: Add, remove, or modify wheel sections through the configuration panel
- **Vibrant Design**: Modern UI with gradients, animations, and glassmorphism effects
- **Responsive Layout**: Works on different screen sizes
- **SVG-based Rendering**: Precise sector drawing that works with any number of sections (1-12+)

## Project Structure

```
├── package.json          # Project dependencies and scripts
├── vite.config.js        # Vite build configuration
├── index-vue.html        # Main HTML entry point
├── src/
│   ├── main.js          # Vue application bootstrap
│   └── App.vue          # Main Lucky Wheel component
└── README-vue.md        # This file
```

## Development

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
This will start the development server at `http://localhost:3000`

### Build for Production
```bash
npm run build
```
Builds the app for production to the `dist` folder.

### Preview Production Build
```bash
npm run preview
```

## Conversion Details

### What Was Converted
- **HTML Structure**: Converted to Vue.js template syntax with reactive data binding
- **CSS Styles**: Maintained all original styling with scoped CSS in the Vue component
- **JavaScript Logic**: Converted to Vue.js methods and reactive data properties
- **SVG Rendering**: Maintained the SVG-based wheel sector generation for proper geometry

### Vue.js Features Used
- **Reactive Data**: `pieces`, `isSpinning`, `currentRotation`, `resultText`
- **Computed Properties**: Dynamic SVG path generation and text positioning
- **Event Handling**: `@click` for button interactions
- **Conditional Rendering**: Dynamic CSS classes and disabled states
- **Template Loops**: `v-for` for generating wheel sectors and text elements

### Key Improvements
- **Component Structure**: Better organization with Vue.js single-file component
- **Reactivity**: Automatic UI updates when data changes
- **Build System**: Modern Vite build system for fast development and optimized production builds
- **Maintainability**: Cleaner separation of template, script, and styles

## Usage

1. **Configure Sections**: Use the configuration panel on the left to add or modify wheel sections
2. **Update Wheel**: Click "Update Wheel" to apply your changes
3. **Spin**: Click the red "SPIN" button in the center to start spinning
4. **View Result**: The winner will be displayed below the wheel after spinning completes

## Technical Notes

- Uses Vue 3 with Composition API available but implemented with Options API for clarity
- Vite for fast development and building
- SVG-based wheel rendering ensures perfect sectors regardless of section count
- CSS transitions and animations maintained from original design
- Responsive design works on desktop and mobile devices