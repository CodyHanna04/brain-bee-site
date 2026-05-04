import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <header className="nav">
      <div className="container navInner">
        <a className="brand" href="/#top" aria-label="Brain Bee Home">
          <img
            src="/brain-bee-logo.png"
            alt="Brain Bee Logo"
            className="brandLogo"
          />
          <span className="brandText">Brain Bee</span>
        </a>

        <nav className="navLinks" aria-label="Primary">
          <a href="/#details">Details</a>
          <a href="/#how">How it works</a>
          <a href="/#register">Register</a>
          <a href="/#study">Study</a>
          <Link to="/practice">Practice</Link>
          <a href="/#about">About</a>
        </nav>
      </div>
    </header>
  );
}