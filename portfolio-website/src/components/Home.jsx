export default function Home() {
  return (
    <section id="home" className="hero-section" aria-labelledby="home-title">
      <div className="hero-meta">
        <p>IT STUDENT · VSU ISABEL</p>
        <p>PHILIPPINES</p>
      </div>

      <h1 id="home-title" className="sr-only">Nylle B. Aldiano</h1>
      <p className="hero-eyebrow">PERSONAL PORTFOLIO · 2026</p>
      <p className="hero-word" aria-hidden="true">NYLLE B.  ALDIANO</p>
      <img
        className="hero-portrait"
        src={`${import.meta.env.BASE_URL}images/pictureme.png`}
        alt="Portrait of Nylle B. Aldiano"
      />

      <div className="hero-copy">
        <p className="hero-subtitle">I make clear websites and useful digital tools.</p>
      </div>

      <div className="hero-footer">
        <div className="hero-actions">
          <a className="button button-primary wow-button" href="#projects">
            <span>View my work</span>
            <b aria-hidden="true">↘</b>
          </a>
          <a className="button button-secondary" href="#about">
            <span>About</span>
            <b aria-hidden="true">↘</b>
          </a>
        </div>
      </div>
    </section>
  )
}