import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="nav" role="banner">
        <div className="container navInner">
          <a className="brand" href="/#top" aria-label="Baltimore County Brain Bee — home">
            <img
              src="/brain-bee-logo.png"
              alt="Brain Bee Logo"
              className="brandLogo"
            />
            <span className="brandText">Brain Bee</span>
          </a>

          <nav className="navLinks" aria-label="Primary navigation">
            <a href="/#about">About</a>
            <a href="/#register">Register</a>
            <a href="/#study">Study</a>
            <a href="/#how">How it works</a>
            <a href="/#questions">Questions</a>
            <a href="/#details">Details</a>
            <Link to="/practice">Practice</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
