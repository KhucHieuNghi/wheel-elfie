<template>
  <div class="app">
    <div class="config-section">
      <h3>Configure Sections</h3>
      <textarea 
        v-model="sectionsInput" 
        placeholder="Enter sections, one per line:\nTag A\nTag B\nTag C"
      ></textarea>
      <br>
      <button @click="updateWheel">Update Wheel</button>
    </div>

    <div class="wheel-container">
      <div class="wheel-wrapper">
        <div class="arrow"></div>
        <div 
          class="wheel" 
          :class="{ spinning: isSpinning }"
          :style="{ transform: `rotate(${currentRotation}deg)` }"
          ref="wheel"
        >
          <!-- SVG wheel sections -->
          <svg width="450" height="450" style="position: absolute; top: 0; left: 0;">
            <path
              v-for="(piece, index) in pieces"
              :key="index"
              :d="getSectorPath(index)"
              :fill="colors[index % colors.length]"
              stroke="rgba(255, 255, 255, 0.3)"
              stroke-width="1"
            />
            <text
              v-for="(piece, index) in pieces"
              :key="`text-${index}`"
              :x="getTextPosition(index).x"
              :y="getTextPosition(index).y"
              text-anchor="middle"
              dominant-baseline="middle"
              fill="white"
              font-family="Poppins, sans-serif"
              font-weight="600"
              font-size="16"
              style="filter: drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.5))"
              :transform="getTextTransform(index)"
            >
              {{ piece }}
            </text>
          </svg>
        </div>
        <button 
          class="spin-button" 
          @click="spinWheel" 
          :disabled="isSpinning"
        >
          SPIN
        </button>
      </div>
      <div class="result">{{ resultText }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LuckyWheel',
  data() {
    return {
      pieces: ['Tag A', 'Tag B', 'Tag C', 'Tag D', 'Tag E', 'Tag F'],
      sectionsInput: 'Tag A\nTag B\nTag C\nTag D\nTag E\nTag F',
      isSpinning: false,
      currentRotation: 0,
      resultText: 'Click SPIN to start!',
      colors: [
        '#FF6B6B', // Red
        '#4ECDC4', // Teal
        '#45B7D1', // Blue
        '#96CEB4', // Green
        '#FFEAA7', // Yellow
        '#DDA0DD', // Plum
        '#98D8C8', // Mint
        '#F7DC6F', // Light Yellow
        '#BB8FCE', // Light Purple
        '#85C1E9', // Light Blue
        '#F8C471', // Orange
        '#82E0AA'  // Light Green
      ]
    }
  },
  methods: {
    updateWheel() {
      const input = this.sectionsInput.trim()
      if (input) {
        this.pieces = input.split('\n').filter(piece => piece.trim() !== '')
        this.resultText = 'Click SPIN to start!'
      }
    },
    getSectorPath(index) {
      const sectionAngle = 360 / this.pieces.length
      const radius = 225
      const centerX = radius
      const centerY = radius
      
      const startAngle = (index * sectionAngle) - 90
      const endAngle = ((index + 1) * sectionAngle) - 90
      
      const startRad = (startAngle * Math.PI) / 180
      const endRad = (endAngle * Math.PI) / 180
      
      const x1 = centerX + radius * Math.cos(startRad)
      const y1 = centerY + radius * Math.sin(startRad)
      const x2 = centerX + radius * Math.cos(endRad)
      const y2 = centerY + radius * Math.sin(endRad)
      
      const largeArcFlag = sectionAngle > 180 ? 1 : 0
      
      return [
        `M ${centerX} ${centerY}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ')
    },
    getTextPosition(index) {
      const sectionAngle = 360 / this.pieces.length
      const radius = 225
      const centerX = radius
      const centerY = radius
      const textRadius = radius * 0.7
      
      const startAngle = (index * sectionAngle) - 90
      const textAngle = startAngle + (sectionAngle / 2)
      
      const textX = centerX + textRadius * Math.cos((textAngle * Math.PI) / 180)
      const textY = centerY + textRadius * Math.sin((textAngle * Math.PI) / 180)
      
      return { x: textX, y: textY }
    },
    getTextTransform(index) {
      if (this.pieces.length <= 2) return ''
      
      const sectionAngle = 360 / this.pieces.length
      const startAngle = (index * sectionAngle) - 90
      const textAngle = startAngle + (sectionAngle / 2)
      const position = this.getTextPosition(index)
      
      return `rotate(${textAngle + 90}, ${position.x}, ${position.y})`
    },
    spinWheel() {
      if (this.isSpinning) return
      
      this.isSpinning = true
      this.resultText = 'Spinning...'
      
      // Generate random spin (3-6 full rotations + random angle)
      const minSpins = 3
      const maxSpins = 6
      const spins = Math.random() * (maxSpins - minSpins) + minSpins
      const finalAngle = Math.random() * 360
      const totalRotation = (spins * 360) + finalAngle
      
      this.currentRotation += totalRotation
      
      // Calculate winning section after spin completes
      setTimeout(() => {
        const normalizedAngle = (360 - (this.currentRotation % 360) + 90) % 360
        const sectionAngle = 360 / this.pieces.length
        const winningIndex = Math.floor(normalizedAngle / sectionAngle)
        const winningSection = this.pieces[winningIndex]
        
        this.resultText = `Winner: ${winningSection}!`
        this.isSpinning = false
      }, 4000) // Match the CSS transition duration
    }
  }
}
</script>

<style scoped>
.app {
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  font-family: 'Poppins', sans-serif;
}

.wheel-container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.wheel-wrapper {
  position: relative;
  width: 450px;
  height: 450px;
}

.wheel {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 12px solid #ffffff;
  position: relative;
  transition: transform 4s cubic-bezier(0.23, 1, 0.32, 1);
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.4), 0 0 80px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.wheel.spinning {
  transition: transform 4s cubic-bezier(0.23, 1, 0.32, 1);
}

.arrow {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  border-top: 30px solid #ffffff;
  z-index: 10;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
}

.spin-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(145deg, #e74c3c, #c0392b);
  color: white;
  border: 4px solid #ffffff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(231, 76, 60, 0.4);
}

.spin-button:hover:not(:disabled) {
  background: linear-gradient(145deg, #c0392b, #a93226);
  transform: translate(-50%, -50%) scale(1.05);
  box-shadow: 0 6px 20px rgba(231, 76, 60, 0.6);
}

.spin-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: translate(-50%, -50%);
}

.result {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 25px 40px;
  font-size: 24px;
  font-weight: 600;
  color: white;
  text-align: center;
  min-width: 300px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.config-section {
  position: fixed;
  top: 30px;
  left: 30px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 25px;
  color: white;
  min-width: 280px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.config-section h3 {
  margin: 0 0 15px 0;
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
}

.config-section textarea {
  width: 100%;
  height: 120px;
  padding: 12px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  resize: vertical;
  backdrop-filter: blur(5px);
  transition: all 0.3s ease;
}

.config-section textarea:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
}

.config-section textarea::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.config-section button {
  background: linear-gradient(145deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.config-section button:hover {
  background: linear-gradient(145deg, #2980b9, #21618c);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}
</style>