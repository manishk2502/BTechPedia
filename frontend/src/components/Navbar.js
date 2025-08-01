import React from 'react';
import { 
  FaBook, 
  FaSignInAlt, 
  FaUserPlus, 
  FaUpload, 
  FaSearch, 
  FaHome,
  FaUserCircle,
  FaStar
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = ({ isLoggedIn = false }) => {
  // Get user data from localStorage
  const userData = JSON.parse(localStorage.getItem('userData'));
  const userInitial = userData?.name?.charAt(0).toUpperCase() || '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img 
            src="https://pluspng.com/img-png/book-png-book-stack-png-image-25686-1024.png" 
            alt="NotesHub Logo" 
            className="logo-img"
          />
          <span className="logo-text">BTechPedia</span>
        </Link>
        
        <div className="nav-menu">
          <Link to="/" className="nav-item">
            <FaHome className="nav-icon" />
            <span>Home</span>
          </Link>
          <Link to="/browse" className="nav-item">
            <FaSearch className="nav-icon" />
            <span>Browse Notes</span>
          </Link>
          <Link to="/upload" className="nav-item">
            <FaUpload className="nav-icon" />
            <span>Upload Notes</span>
          </Link>
          <Link to="/top-rated" className="nav-item">
            <FaStar className="nav-icon" />
            <span>PYQ Papers</span>
          </Link>
        </div>
        
        <div className="nav-buttons">
          {isLoggedIn ? (
            <div className="user-profile-container">
              <Link to="/profile" className="nav-item profile-btn">
                <div className="avatar-circle">
                  {userInitial}
                </div>
                <span>My Profile</span>
              </Link>
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-button login-btn">
                <FaSignInAlt className="btn-icon" />
                <span>Login</span>
              </Link>
              <Link to="/register" className="nav-button register-btn">
                <FaUserPlus className="btn-icon" />
                <span>Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;