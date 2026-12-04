import Navigation from './Navigation'

export default function Header({ theme, onThemeToggle }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Nylle Aldiano, go to home">
        <span className="brand-mark">NA</span>
        <span className="brand-name">NYLLE ALDIANO</span>
      </a>
      <Navigation />
      <button
        className="theme-toggle"
        type="button"
        onClick={onThemeToggle}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      >
        {theme === 'light' ? '☾' : '☀'}
      </button>
    </header>
  )
}