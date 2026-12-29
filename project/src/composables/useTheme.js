import { ref, watch } from 'vue'

const STORAGE_KEY = 'roast-roulette-thema'

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function readSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function saveTheme(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Opslag niet beschikbaar: het thema werkt nog, het wordt alleen niet onthouden.
  }
}

// Gedeelde state: alle componenten gebruiken dezelfde ref.
const theme = ref(readSavedTheme() ?? readSystemTheme())

document.documentElement.dataset.theme = theme.value

watch(theme, (value) => {
  document.documentElement.dataset.theme = value
  saveTheme(value)
})

export default function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
