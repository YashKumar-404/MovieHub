import {Link } from "react-router-dom";
import '../css/NavBar.css'
function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/home">Movie App</Link>
        <div className="navbar-links">
          <Link to="/home" className="navbar-link">
            Home
          </Link>
          <Link to="/favourites" className="navbar-link">
            Favourites
          </Link>
        </div>
      </div>
    </nav>
  );
}
export default NavBar;
