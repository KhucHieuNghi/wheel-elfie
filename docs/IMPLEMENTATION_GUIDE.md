# Lucky Wheel Implementation Guide

## Overview

This document explains the implementation approach and mathematical calculations used in the Lucky Wheel application (`index.html`). The wheel is a fully interactive spinning game built with HTML, CSS, and vanilla JavaScript.

## Core Concepts

### 1. Two-Color Alternating Scheme

The wheel uses a minimalist two-color palette:
- **Even-indexed sections (0, 2, 4...)**: Grey (#808080)
- **Odd-indexed sections (1, 3, 5...)**: White (#FFFFFF)


### 2. SVG-Based Section Rendering

Each wheel section is rendered as an SVG path element for precise geometric control:

#### Mathematical Calculations

**Section Angle Calculation:**
```javascript
const sectionAngle = 360 / pieces.length;
```

**Starting Position (90° Offset):**
- Sections start from the top (12 o'clock position)
- Applied by subtracting 90° from each angle calculation

```javascript
const startAngle = (index * sectionAngle) - 90;
const endAngle = ((index + 1) * sectionAngle) - 90;
```

**Arc Point Calculations:**
```javascript
// Convert degrees to radians
const startRad = (startAngle * Math.PI) / 180;
const endRad = (endAngle * Math.PI) / 180;

// Calculate arc endpoints
const x1 = centerX + radius * Math.cos(startRad);
const y1 = centerY + radius * Math.sin(startRad);
const x2 = centerX + radius * Math.cos(endRad);
const y2 = centerY + radius * Math.sin(endRad);
```

**SVG Path Generation:**
```javascript
const pathData = [
    `M ${centerX} ${centerY}`,        // Move to center
    `L ${x1} ${y1}`,                  // Line to start point
    `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`, // Arc to end point
    'Z'                               // Close path
].join(' ');
```

### 3. Text Positioning and Styling

**Text Placement:**
- Positioned at 70% of the radius from center
- Centered within each section

```javascript
const textAngle = startAngle + (sectionAngle / 2);
const textRadius = radius * 0.7;
const textX = centerX + textRadius * Math.cos((textAngle * Math.PI) / 180);
const textY = centerY + textRadius * Math.sin((textAngle * Math.PI) / 180);
```

**Dynamic Text Colors:**
- White text on grey sections (even indices)
- Black text on white sections (odd indices)
- Text shadow applied only to white text for better contrast

```javascript
text.setAttribute('fill', index % 2 === 0 ? 'white' : 'black');
if (index % 2 === 0) {
    text.style.filter = 'drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.5))';
}
```

**Text Rotation:**
- Rotated 90° relative to section angle for readability
- Only applied when there are more than 2 sections

```javascript
if (pieces.length > 2) {
    text.setAttribute('transform', `rotate(${textAngle + 90}, ${textX}, ${textY})`);
}
```

### 4. Spin Mechanics

**Random Spin Generation:**
```javascript
const minSpins = 3;
const maxSpins = 6;
const spins = Math.random() * (maxSpins - minSpins) + minSpins;
const finalAngle = Math.random() * 360;
const totalRotation = (spins * 360) + finalAngle;
```

**Winner Calculation:**
The winner is determined by where the top arrow points after the spin stops:

```javascript
// Normalize the rotation to 0-360 degrees
const normalizedAngle = (360 - (currentRotation % 360)) % 360;

// Calculate which section the arrow points to
const sectionAngle = 360 / pieces.length;
const winningIndex = Math.floor(normalizedAngle / sectionAngle);
const winningSection = pieces[winningIndex];
```

**Why This Formula Works:**
1. `currentRotation % 360` gets the final position (0-360°)
2. `360 - ...` reverses the direction (wheel spins clockwise, but we measure counter-clockwise)
3. `% 360` ensures the result stays within 0-360°
4. Division by `sectionAngle` determines which section the arrow points to

### 5. UI Components

**Arrow Positioning:**
- Fixed at the top center of the wheel
- Points downward into the wheel
- Positioned inside the spin button for better visual integration

**Spin Button:**
- Centered on the wheel with flexbox layout
- Contains the arrow element
- Disabled during spinning to prevent multiple simultaneous spins
- Hover and active states for better user feedback

**Animation:**
- 4-second CSS transition with cubic-bezier easing
- Smooth deceleration effect: `cubic-bezier(0.23, 1, 0.32, 1)`

## Key Features

1. **Dynamic Configuration**: Users can add/remove sections via textarea input
2. **Responsive Design**: Scales well on different screen sizes
3. **Smooth Animations**: CSS transitions for professional feel
4. **Accessibility**: High contrast text colors and clear visual hierarchy
5. **Performance**: SVG rendering for crisp graphics at any scale

## Technical Decisions

### Why SVG Over Canvas?
- Vector graphics scale perfectly
- Individual elements can be styled with CSS
- Better accessibility support
- Easier to debug and modify

### Why Two-Color Scheme?
- Minimalist, professional appearance
- High contrast for better readability
- Reduces visual complexity
- Works well with any number of sections

### Why 90° Starting Position?
- Intuitive - sections start from the top
- Arrow points to the "winning" section naturally
- Matches common wheel of fortune conventions

This implementation provides a robust, scalable, and visually appealing spinning wheel that can be easily customized and integrated into larger applications.