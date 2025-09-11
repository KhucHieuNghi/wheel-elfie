<template>
  <div class="app">
    <div class="logo-section">
      <img 
        src="https://cdn.prod.website-files.com/63f08708b2643759c43b57bc/63f08708b26437300d3b5889_icon_elfie_coin-p-500.png" 
        alt="Elfie" 
        class="logo"
      />
    </div>
    <div class="config-section">
      <h3>Configure Sections</h3>
      <textarea
        id='input'
        v-model="sectionsInput"
        placeholder="Enter sections, one per line:\nTag A\nTag B\nTag C"
      ></textarea>
      <br>
      <button @click="updateWheel">Update Wheel</button>
    </div>

    <div class="wheel-container">
      <div class="wheel-wrapper">
        <div 
          class="wheel" 
          :class="{ spinning: isSpinning }"
          :style="{ transform: `rotate(${currentRotation}deg)` }"
          ref="wheel"
        >

          <svg width="450" height="450" style="position: absolute; top: 0; left: 0;">
            <path
              v-for="(piece, index) in pieces"
              :key="index"
              :d="getSectorPath(index)"
              :fill="getColor(index)"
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
              :fill="index % 2 === 0 ? 'white' : 'black'"
              font-family="Poppins, sans-serif"
              font-weight="600"
              font-size="16"
              :style="index % 2 === 0 ? 'filter: drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.5))' : ''"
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
          <div class="arrow"></div>
          SPIN
        </button>
      </div>
      <div class="result">{{ resultText }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'


const pieces = ref(['Tag A', 'Tag B', 'Tag C', 'Tag D', 'Tag E', 'Tag F'])
const sectionsInput = ref('Tag A\nTag B\nTag C\nTag D\nTag E\nTag F')
const isSpinning = ref(false)
const currentRotation = ref(0)
const resultText = ref('Click SPIN to start!')
const wheel = ref(null)


const getColor = (index) => {

  return index % 2 === 0 ? '#808080' : '#FFFFFF'
}


const updateWheel = () => {
  const input = sectionsInput.value.trim()
  if (input) {
    pieces.value = input.split('\n').filter(piece => piece.trim() !== '')
    resultText.value = 'Click SPIN to start!'
  }
}

const getSectorPath = (index) => {
  const sectionAngle = 360 / pieces.value.length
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
}

const getTextPosition = (index) => {
  const sectionAngle = 360 / pieces.value.length
  const radius = 225
  const centerX = radius
  const centerY = radius
  const textRadius = radius * 0.7
  
  const startAngle = (index * sectionAngle) - 90
  const textAngle = startAngle + (sectionAngle / 2)
  
  const textX = centerX + textRadius * Math.cos((textAngle * Math.PI) / 180)
  const textY = centerY + textRadius * Math.sin((textAngle * Math.PI) / 180)
  
  return { x: textX, y: textY }
}

const getTextTransform = (index) => {
  if (pieces.value.length <= 2) return ''
  
  const sectionAngle = 360 / pieces.value.length
  const startAngle = (index * sectionAngle) - 90
  const textAngle = startAngle + (sectionAngle / 2)
  const position = getTextPosition(index)
  
  return `rotate(${textAngle + 90}, ${position.x}, ${position.y})`
}

const spinWheel = () => {
  if (isSpinning.value) return
  
  isSpinning.value = true
  resultText.value = 'Spinning...'
  

  const minSpins = 3
  const maxSpins = 6
  const spins = Math.random() * (maxSpins - minSpins) + minSpins
  const finalAngle = Math.random() * 360
  const totalRotation = (spins * 360) + finalAngle
  
  currentRotation.value += totalRotation
  

  setTimeout(() => {
    const normalizedAngle = (360 - (currentRotation.value % 360)) % 360
    const sectionAngle = 360 / pieces.value.length
    const winningIndex = Math.floor(normalizedAngle / sectionAngle)
    const winningSection = pieces.value[winningIndex]
    
    resultText.value = `Winner: ${winningSection}!`
    isSpinning.value = false
  }, 4000)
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
  background: linear-gradient(135deg, #ff0283 0%, #ff0283 100%);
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
  outline: 12px solid #ffffff;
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
  top: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 12px solid #ffffff;
  z-index: 1;
}

.spin-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(145deg, #ff4757, #ff3742);
  color: white;
  border: 4px solid #ffffff;
  font-weight: 700;
  font-size: 18px;
  cursor: pointer;
  z-index: 15;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.spin-button:hover {
  transform: translate(-50%, -50%) scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

.spin-button:active {
  transform: translate(-50%, -50%) scale(0.95);
}

.spin-button:disabled {
  background: linear-gradient(145deg, #95a5a6, #7f8c8d);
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
  width: -webkit-fill-available;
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

.logo-section {
  position: fixed;
  top: 30px;
  right: 30px;
  background: white;
  border-radius: 15px;
  padding: 15px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  z-index: 10;
}

.logo {
  width: 80px;
  height: 80px;
  object-fit: contain;
  display: block;
}
</style>