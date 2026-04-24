const THEME_KEY = 'vuenav_theme_settings'
const DEFAULT_THEME = {
  primaryColor: '#689eff',
  accentColor: '#2774fd',
  selectionBg: '#ff07f6',
  scrollbarThumb: '#FFA711'
}

const PRESET_THEMES = [
  {
    name: '默认蓝',
    colors: {
      primaryColor: '#689eff',
      accentColor: '#2774fd',
      selectionBg: '#ff07f6',
      scrollbarThumb: '#FFA711'
    }
  },
  {
    name: '海洋蓝',
    colors: {
      primaryColor: '#1890ff',
      accentColor: '#096dd9',
      selectionBg: '#40a9ff',
      scrollbarThumb: '#1890ff'
    }
  },
  {
    name: '清新绿',
    colors: {
      primaryColor: '#52c41a',
      accentColor: '#389e0d',
      selectionBg: '#73d13d',
      scrollbarThumb: '#52c41a'
    }
  },
  {
    name: '活力橙',
    colors: {
      primaryColor: '#fa8c16',
      accentColor: '#d46b08',
      selectionBg: '#ffa940',
      scrollbarThumb: '#fa8c16'
    }
  },
  {
    name: '热情红',
    colors: {
      primaryColor: '#f5222d',
      accentColor: '#cf1322',
      selectionBg: '#ff4d4f',
      scrollbarThumb: '#f5222d'
    }
  },
  {
    name: '典雅紫',
    colors: {
      primaryColor: '#722ed1',
      accentColor: '#531dab',
      selectionBg: '#9254de',
      scrollbarThumb: '#722ed1'
    }
  },
  {
    name: '深邃黑',
    colors: {
      primaryColor: '#333333',
      accentColor: '#1a1a1a',
      selectionBg: '#555555',
      scrollbarThumb: '#666666'
    }
  },
  {
    name: '粉色系',
    colors: {
      primaryColor: '#eb2f96',
      accentColor: '#c41d7f',
      selectionBg: '#f759ab',
      scrollbarThumb: '#eb2f96'
    }
  }
]

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    console.warn('Failed to load theme settings:', e)
  }
  return { ...DEFAULT_THEME }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, JSON.stringify(theme))
  } catch (e) {
    console.warn('Failed to save theme settings:', e)
  }
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

function lightenColor(hex, percent) {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  const lighten = Math.round(255 * percent / 100)
  return `#${[rgb.r, rgb.g, rgb.b]
    .map(c => Math.min(255, Math.max(0, c + lighten)))
    .map(c => c.toString(16).padStart(2, '0'))
    .join('')}`
}

function darkenColor(hex, percent) {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  const darken = Math.round(255 * percent / 100)
  return `#${[rgb.r, rgb.g, rgb.b]
    .map(c => Math.min(255, Math.max(0, c - darken)))
    .map(c => c.toString(16).padStart(2, '0'))
    .join('')}`
}

function applyTheme(theme) {
  const root = document.documentElement
  const { primaryColor, accentColor, selectionBg, scrollbarThumb } = theme
  const primaryLight = lightenColor(primaryColor, 15)
  const primaryDark = darkenColor(primaryColor, 10)
  const primaryAlpha = hexToRgb(primaryColor)
    ? `rgba(${hexToRgb(primaryColor).r}, ${hexToRgb(primaryColor).g}, ${hexToRgb(primaryColor).b}, 0.1)`
    : 'rgba(104, 158, 255, 0.1)'

  root.style.setProperty('--primary-color', primaryColor)
  root.style.setProperty('--primary-light', primaryLight)
  root.style.setProperty('--primary-dark', primaryDark)
  root.style.setProperty('--primary-alpha', primaryAlpha)
  root.style.setProperty('--accent-color', accentColor)
  root.style.setProperty('--selection-bg', selectionBg)
  root.style.setProperty('--scrollbar-thumb', scrollbarThumb)
}

function getCurrentTheme() {
  return getSavedTheme()
}

function updateTheme(newTheme) {
  const currentTheme = getSavedTheme()
  const updatedTheme = { ...currentTheme, ...newTheme }
  saveTheme(updatedTheme)
  applyTheme(updatedTheme)
  return updatedTheme
}

function resetToDefault() {
  saveTheme({ ...DEFAULT_THEME })
  applyTheme({ ...DEFAULT_THEME })
  return { ...DEFAULT_THEME }
}

function initTheme() {
  const savedTheme = getSavedTheme()
  applyTheme(savedTheme)
  return savedTheme
}

export {
  DEFAULT_THEME,
  PRESET_THEMES,
  THEME_KEY,
  getSavedTheme,
  saveTheme,
  applyTheme,
  getCurrentTheme,
  updateTheme,
  resetToDefault,
  initTheme,
  lightenColor,
  darkenColor,
  hexToRgb
}
