/*=============== DARK / LIGHT THEME ===============*/
// Follows the system until the visitor picks a theme; the choice is then remembered
const root = document.documentElement
const themeButton = document.getElementById('theme-button')
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches
const syncButton = () => themeButton.setAttribute('aria-pressed', isDark())

themeButton.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark'
    syncButton()
    localStorage.setItem('selected-theme', root.dataset.theme)
})

systemDark.addEventListener('change', syncButton)
syncButton()
