import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__border" />
      <div className="footer__inner">
        <span className="footer__logo">&lt;Ramanaidu /&gt;</span>
        <p>&copy; 2026 Chinta Mani Durga Ramanaidu</p>
        <p className="footer__craft">Crafted with <i className="fas fa-heart" /> and React</p>
      </div>
    </footer>
  )
}

export default Footer
