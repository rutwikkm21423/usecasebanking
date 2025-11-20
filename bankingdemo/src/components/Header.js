import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <>
      {/* FDIC Banner */}
      <div className="fdic-banner">
        <div className="fdic-content">
          <span className="fdic-logo">FDIC</span>
          <span className="fdic-text">
            FDIC-Insured - Backed by the full faith and credit of the U.S. Government
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="header-container">
          {/* Logo Section */}
          <div className="logo-section">
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div className="logo-box">
                <span className="logo-letter">H</span>
              </div>
              <div className="logo-text">
                <h1 className="bank-name">Demo Bank</h1>
                <p className="tagline">Better Happens Together®</p>
              </div>
            </Link>
          </div>

          {/* Utility Navigation */}
          <div className="utility-nav">
            <a href="#search" className="utility-link">
              <span className="icon">🔍</span>
              <span>Search</span>
            </a>
            <a href="#login" className="utility-link">
              <span className="icon">👤</span>
              <span>LOG IN</span>
            </a>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="primary-nav">
          <a href="#personal">Personal</a>
          <a href="#business">Business</a>
          <a href="#associations">Associations</a>
          <Link to="/loans">Loans</Link>
          <a href="#intrafi">IntraFi</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#locations">Locations & Hours</a>
          <a href="#contact" className="highlighted">Contact Us</a>
          <a href="#espanol">En Español</a>
        </nav>
      </header>
    </>
  );
};

export default Header;