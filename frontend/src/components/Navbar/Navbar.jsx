import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Pulse
      </div>

      <div className="nav-links">

        <a href="#">Workspace</a>

        <a href="#">Repositories</a>

        <a href="#">Signals</a>

      </div>

    </nav>
  );
}

export default Navbar;