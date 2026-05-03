import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        🌲 Trail Companion
      </div>
      <div className="navbar-links">
        <a href="/">Home</a>
        <a href="/explore">Explore</a>
      </div>
    </nav>
  );
}