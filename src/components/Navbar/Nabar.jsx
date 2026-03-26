import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Spotify</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/myfav">Song</Link></li>
        <li><Link to="/playlist">MyPlaylist</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li>
          <Link to="/login" className="login-btn">Login</Link>
        </li>
        <li><Link to="/logout" className="loggout-btn">Logout</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
