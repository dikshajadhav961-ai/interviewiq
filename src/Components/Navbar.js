import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 

// Pass isLoggedIn and role as props to this component
const Navbar = ({ isLoggedIn, role }) => {
  return (
    <nav className="main-navbar">
      <div className="logo-section">
        <Link to="/" className="logo-link">
          <div className="logo-icon">IQ</div>
          <span className="logo-text">
            Interview<span className="text-highlight">IQ</span>
          </span>
        </Link>
      </div>

     <ul className="nav-links">
  <li><Link to="/Home">Home</Link></li>

  {/* Show if NOT logged in */}
  {!isLoggedIn && (
    <>
      <li><Link to="/login">Login</Link></li>
      <li><Link to="/Registration">Registration</Link></li>
    </>
  )}

  {/* Show Admin if logged in AND role is ADMIN (ignoring case) */}
  {isLoggedIn && role?.toLowerCase() === 'admin' && (
    <li><Link to="/AdminDashboard">AdminDashboard</Link></li>
  )}

  {/* Show User if logged in AND role is USER (ignoring case) */}
  {isLoggedIn && role?.toLowerCase() === 'user' && (
    <li><Link to="/UserDashboard">UserDashboard</Link></li>
  )}
</ul>
    </nav>
  );
};

export default Navbar;