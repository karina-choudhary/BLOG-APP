import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">MyBlog</Link>

        {/* Links */}
        <div className="navbar-links">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/articles" className="navbar-link">Articles</Link>
          <Link to="/about" className="navbar-link">About</Link>
          <Link to="/login" className="navbar-link">Login</Link>
          <Link to="/signup" className="navbar-btn">Signup</Link>
        </div>
      </div>
    </nav>
  );
}

