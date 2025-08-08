// src/Components/Navbar.jsx

import React, { useState, useEffect, useContext } from 'react';
import { WishlistContext } from './store/WishlistContext'; // adjust if path differs
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const { wishlist } = useContext(WishlistContext);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (user) {
      setLoggedInUser(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setLoggedInUser(null);
    navigate('/');
  };

  return (
    <div>
      <header className="navbar">
        <div className="logo">Snapdeal</div>

        {/* Toggle Button for Mobile */}
        <div className="toggle-btn" onClick={toggleMenu}>
          &#9776;
        </div>

        {/* Nav Links */}
        <nav className={`nav-links ${menuOpen ? 'show' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/electronics">Electronics</Link>
          <Link to="/fashion">Fashion</Link>
          <Link to="/">Deals</Link>
        </nav>

        {/* Search Bar */}
        <div className="search-bar">
          <input type="text" placeholder="Search products…" />
          <button>Search</button>
        </div>

        {/* Wishlist & Dark Mode */}
        <div className="nav-icons">
          <li className="wishlist-link">
            <Link to="/wishlist" className="wishlist-link-item">
              <div className="wishlist-icon-wrapper">
                <span className="wishlist-count">{wishlist.length}</span>
                <span className="wishlist-text">Wishlist</span>
                <span className="wishlist-icon">🤍</span>
              </div>
            </Link>
          </li>

          <div className="dark-toggle" onClick={toggleDarkMode}>
            <span style={{ fontSize: '14px', cursor: 'pointer' }}>
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </span>
          </div>
        </div>

        {/* Auth Section */}
        <div className={`auth-links ${menuOpen ? 'show' : ''}`}>
          {loggedInUser ? (
            <>
              <span className="user-name">{"Hello " +loggedInUser.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
            
              <Link to="/login">Login</Link> &nbsp; &nbsp;
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </header>
      <br />
    </div>
  );
};

export default Navbar;
