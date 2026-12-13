/** Map an Open-Meteo WMO weather code to a plain condition label. */
export function getWeatherCondition(code: number): string {
  if (code === 0) return 'Clear'
  if (code <= 3) return 'Cloudy'
  if (code <= 9) return 'Foggy'
  if (code <= 19) return 'Drizzle'
  if (code <= 29) return 'Rain'
  if (code <= 39) return 'Snow'
  if (code <= 49) return 'Foggy'
  if (code <= 59) return 'Drizzle'
  if (code <= 69) return 'Rain'
  if (code <= 79) return 'Snow'
  if (code <= 84) return 'Showers'
  if (code <= 89) return 'Hail'
  return 'Storm'
}

export function conditionEmoji(condition: string): string {
  switch (condition) {
    case 'Clear': return '☀️'
    case 'Cloudy': return '☁️'
    case 'Rain': return '🌧️'
    case 'Snow': return '❄️'
    case 'Storm': return '⛈️'
    case 'Drizzle': return '🌦️'
    default: return '🌫️'
  }
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** 'Today' for the first forecast day, else the weekday of an ISO date (local, no TZ shift). */
export function dayLabel(isoDate: string, index: number): string {
  if (index === 0) return 'Today'
  const [y, m, d] = isoDate.split('-').map(Number)
  return DAYS[new Date(y, m - 1, d).getDay()]
}
