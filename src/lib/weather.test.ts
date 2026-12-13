import { describe, expect, it } from 'vitest'
import { conditionEmoji, dayLabel, getWeatherCondition } from './weather'

describe('getWeatherCondition (WMO codes)', () => {
  it.each([
    [0, 'Clear'], [1, 'Cloudy'], [3, 'Cloudy'], [45, 'Foggy'], [48, 'Foggy'],
    [51, 'Drizzle'], [55, 'Drizzle'], [61, 'Rain'], [65, 'Rain'], [71, 'Snow'],
    [75, 'Snow'], [80, 'Showers'], [82, 'Showers'], [95, 'Storm'], [99, 'Storm'],
  ])('code %i -> %s', (code, label) => {
    expect(getWeatherCondition(code)).toBe(label)
  })
})

describe('dayLabel / conditionEmoji', () => {
  it('labels the first day Today and parses ISO dates without TZ shift', () => {
    expect(dayLabel('2026-12-13', 0)).toBe('Today')
    expect(dayLabel('2026-12-13', 1)).toBe('Sun') // 13 Dec 2026 is a Sunday
    expect(dayLabel('2026-12-14', 2)).toBe('Mon')
  })
  it('has an emoji per condition, fog as fallback', () => {
    expect(conditionEmoji('Clear')).toBe('☀️')
    expect(conditionEmoji('SomethingElse')).toBe('🌫️')
  })
})
