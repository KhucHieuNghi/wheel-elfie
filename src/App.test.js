import { describe, it, expect } from 'vitest'

// Standalone utility functions extracted for testing
const getColor = (index) => {
  return index % 2 === 0 ? '#808080' : '#FFFFFF'
}

const getSectorPath = (index, totalSections) => {
  const centerX = 225
  const centerY = 225
  const radius = 200
  const anglePerSection = 360 / totalSections
  const startAngle = index * anglePerSection
  const endAngle = (index + 1) * anglePerSection
  
  const startAngleRad = (startAngle * Math.PI) / 180
  const endAngleRad = (endAngle * Math.PI) / 180
  
  const x1 = centerX + radius * Math.cos(startAngleRad)
  const y1 = centerY + radius * Math.sin(startAngleRad)
  const x2 = centerX + radius * Math.cos(endAngleRad)
  const y2 = centerY + radius * Math.sin(endAngleRad)
  
  const largeArcFlag = anglePerSection > 180 ? 1 : 0
  
  return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`
}

const getTextPosition = (index, totalSections) => {
  const centerX = 225
  const centerY = 225
  const radius = 140
  const anglePerSection = 360 / totalSections
  const angle = (index * anglePerSection + anglePerSection / 2) * Math.PI / 180
  
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle)
  }
}

const getTextTransform = (index, totalSections) => {
  if (totalSections <= 2) return ''
  
  const anglePerSection = 360 / totalSections
  const angle = index * anglePerSection + anglePerSection / 2
  const position = getTextPosition(index, totalSections)
  
  return `rotate(${angle > 90 && angle < 270 ? angle + 180 : angle}, ${position.x}, ${position.y})`
}

const updateWheel = (sectionsInput) => {
  const newPieces = sectionsInput
    .split('\n')
    .map(piece => piece.trim())
    .filter(piece => piece.length > 0)
  
  return newPieces.length > 0 ? newPieces : null
}

const getRandomRotation = () => {
  return Math.random() * 360 + 1440
}

const determineWinner = (rotation, pieces) => {
  const normalizedRotation = rotation % 360
  const sectionAngle = 360 / pieces.length
  const winnerIndex = Math.floor((360 - normalizedRotation) / sectionAngle) % pieces.length
  return pieces[winnerIndex]
}

describe('Lucky Wheel Functions', () => {
  describe('Color Function', () => {
    it('should return grey for even indices', () => {
      expect(getColor(0)).toBe('#808080')
      expect(getColor(2)).toBe('#808080')
      expect(getColor(4)).toBe('#808080')
    })

    it('should return white for odd indices', () => {
      expect(getColor(1)).toBe('#FFFFFF')
      expect(getColor(3)).toBe('#FFFFFF')
      expect(getColor(5)).toBe('#FFFFFF')
    })
  })

  describe('Geometry Calculations', () => {
    it('should generate valid SVG path for sector', () => {
      const path = getSectorPath(0, 6)
      expect(path).toContain('M 225 225') // starts at center
      expect(path).toContain('L') // line to edge
      expect(path).toContain('A') // arc command
      expect(path).toContain('Z') // close path
    })

    it('should calculate different paths for different sectors', () => {
      const path1 = getSectorPath(0, 6)
      const path2 = getSectorPath(1, 6)
      expect(path1).not.toBe(path2)
    })

    it('should calculate text position correctly', () => {
      const position = getTextPosition(0, 6)
      expect(position).toHaveProperty('x')
      expect(position).toHaveProperty('y')
      expect(typeof position.x).toBe('number')
      expect(typeof position.y).toBe('number')
    })

    it('should return empty transform for 2 or fewer sections', () => {
      expect(getTextTransform(0, 1)).toBe('')
      expect(getTextTransform(0, 2)).toBe('')
    })

    it('should return rotation transform for more than 2 sections', () => {
      const transform = getTextTransform(0, 6)
      expect(transform).toContain('rotate(')
    })
  })

  describe('Update Wheel Function', () => {
    it('should parse sections input correctly', () => {
      const input = 'Option 1\nOption 2\nOption 3'
      const result = updateWheel(input)
      expect(result).toEqual(['Option 1', 'Option 2', 'Option 3'])
    })

    it('should filter out empty lines', () => {
      const input = 'Option 1\n\nOption 2\n   \nOption 3'
      const result = updateWheel(input)
      expect(result).toEqual(['Option 1', 'Option 2', 'Option 3'])
    })

    it('should trim whitespace from options', () => {
      const input = '  Option 1  \n  Option 2  '
      const result = updateWheel(input)
      expect(result).toEqual(['Option 1', 'Option 2'])
    })

    it('should return null for empty input', () => {
      expect(updateWheel('')).toBe(null)
      expect(updateWheel('   ')).toBe(null)
      expect(updateWheel('\n\n')).toBe(null)
    })

    it('should handle single option', () => {
      const result = updateWheel('Single Option')
      expect(result).toEqual(['Single Option'])
    })
  })

  describe('Spin Functionality', () => {
    it('should generate rotation between 1440 and 1800 degrees', () => {
      const rotation = getRandomRotation()
      expect(rotation).toBeGreaterThanOrEqual(1440)
      expect(rotation).toBeLessThan(1800)
    })

    it('should generate different rotations on multiple calls', () => {
      const rotation1 = getRandomRotation()
      const rotation2 = getRandomRotation()
      // Very unlikely to be exactly the same
      expect(rotation1).not.toBe(rotation2)
    })

    it('should generate predictable rotation with mocked Math.random', () => {
      const originalRandom = Math.random
      Math.random = () => 0.5
      
      const rotation = getRandomRotation()
      expect(rotation).toBe(1620) // 0.5 * 360 + 1440
      
      Math.random = originalRandom
    })
  })

  describe('Winner Determination', () => {
    const testPieces = ['A', 'B', 'C', 'D', 'E', 'F']

    it('should determine winner based on rotation', () => {
      const winner = determineWinner(0, testPieces)
      expect(testPieces).toContain(winner)
    })

    it('should handle full rotation (360 degrees)', () => {
      const winner1 = determineWinner(0, testPieces)
      const winner2 = determineWinner(360, testPieces)
      expect(winner1).toBe(winner2)
    })

    it('should handle multiple full rotations', () => {
      const winner1 = determineWinner(0, testPieces)
      const winner2 = determineWinner(720, testPieces) // 2 full rotations
      const winner3 = determineWinner(1080, testPieces) // 3 full rotations
      expect(winner1).toBe(winner2)
      expect(winner1).toBe(winner3)
    })

    it('should work with different numbers of pieces', () => {
      const twoPieces = ['X', 'Y']
      const winner = determineWinner(180, twoPieces)
      expect(twoPieces).toContain(winner)

      const eightPieces = ['1', '2', '3', '4', '5', '6', '7', '8']
      const winner2 = determineWinner(45, eightPieces)
      expect(eightPieces).toContain(winner2)
    })
  })

  describe('Input Validation', () => {
    it('should handle special characters in section names', () => {
      const input = 'Option & 1\nOption @ 2\nOption # 3'
      const result = updateWheel(input)
      expect(result).toEqual(['Option & 1', 'Option @ 2', 'Option # 3'])
    })

    it('should handle very long section names', () => {
      const longName = 'A'.repeat(100)
      const result = updateWheel(longName)
      expect(result).toEqual([longName])
    })

    it('should handle unicode characters', () => {
      const input = '选项 1\nOpción 2\nOption 🎯'
      const result = updateWheel(input)
      expect(result).toEqual(['选项 1', 'Opción 2', 'Option 🎯'])
    })
  })

  describe('Mathematical Edge Cases', () => {
    it('should handle single section geometry', () => {
      const path = getSectorPath(0, 1)
      expect(path).toContain('M 225 225')
      expect(path).toContain('A')
    })

    it('should handle large number of sections', () => {
      const path = getSectorPath(0, 100)
      expect(path).toContain('M 225 225')
      expect(path).toContain('A')
    })

    it('should calculate text positions for edge cases', () => {
      // Single section - angle is 180 degrees (middle of the section)
      const pos1 = getTextPosition(0, 1)
      expect(pos1.x).toBeCloseTo(85, 0) // 225 - 140 (cos(180°) = -1)
      expect(pos1.y).toBeCloseTo(225, 0) // 225 + 140 * sin(180°) = 225

      // Two sections - first section angle is 90 degrees
      const pos2 = getTextPosition(0, 2)
      expect(pos2.x).toBeCloseTo(225, 0) // 225 + 140 * cos(90°) = 225
      expect(pos2.y).toBeCloseTo(365, 0) // 225 + 140 * sin(90°) = 365
    })
  })
})