import GlassBubbles from './GlassBubbles'

export default function Footer() {
  return (
    <footer className="site-footer">
      <GlassBubbles />
      <p>© {new Date().getFullYear()} Nylle B. Aldiano</p>
      <div className="footer-links">
        <a href="mailto:nyllebarbosaaldiano@gmail.com">Email</a>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}