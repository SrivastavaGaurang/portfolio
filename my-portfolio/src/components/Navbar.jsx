// src/components/Navbar.jsx
import React from 'react';

const Navbar = ({ activeSection, scrollToSection }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ 
      background: 'rgba(10, 10, 10, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0, 255, 136, 0.3)',
      zIndex: 1000
    }}>
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home" style={{ color: '#00ff88', fontSize: '1.5rem' }}>
          GS
        </a>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {['home', 'about', 'skills', 'projects', 'education', 'contact'].map(section => (
              <li className="nav-item" key={section}>
                <a 
                  className="nav-link" 
                  href={`#${section}`}
                  onClick={(e) => { 
                    e.preventDefault(); 
                    scrollToSection(section); 
                  }}
                  style={{ 
                    color: activeSection === section ? '#00ff88' : '#fff',
                    transition: 'color 0.3s',
                    fontWeight: activeSection === section ? '600' : '400'
                  }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;