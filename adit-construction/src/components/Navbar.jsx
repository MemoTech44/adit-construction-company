import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const theme = {
    blue: '#1e40af',
    darkBlue: '#1e3a8a',
    gold: '#fbbf24',
    white: '#ffffff',
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
    { name: 'Careers', path: '/careers' },
    { name: 'Get a Quote', path: '/get-quote' } // UPDATED TO MATCH APP.JSX
  ];

  const styles = {
    nav: {
      backgroundColor: theme.blue,
      color: theme.white,
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      width: '100%'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 4%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '80px'
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      textDecoration: 'none',
    },
    logoImg: { height: '45px', width: 'auto', borderRadius: '4px' },
    desktopMenu: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    navLink: {
      color: theme.white,
      textDecoration: 'none',
      fontSize: '0.72rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      transition: '0.3s',
      padding: '6px 8px'
    },
    quoteLink: {
      backgroundColor: theme.gold,
      color: theme.blue,
      padding: '8px 14px',
      borderRadius: '4px',
      fontWeight: '800',
      marginLeft: '5px'
    },
    mobileMenu: {
      display: isOpen ? 'block' : 'none',
      backgroundColor: theme.darkBlue,
      padding: '20px 5%',
      position: 'absolute',
      width: '100%',
      left: 0,
      top: '80px'
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        
        {/* Branding */}
        <Link to="/" style={styles.logoSection} onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Adit Logo" style={styles.logoImg} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: '900', color: theme.gold }}>ADIT</span>
            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', letterSpacing: '1.5px', color: theme.white }}>CONSTRUCTION</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-links" style={styles.desktopMenu}>
          {navItems.map((item) => (
            <li key={item.name}>
              <Link 
                to={item.path} 
                style={{
                  ...styles.navLink,
                  ...(item.name === 'Get a Quote' ? styles.quoteLink : {})
                }}
                onMouseOver={(e) => {
                  if (item.name !== 'Get a Quote') e.target.style.color = theme.gold;
                }}
                onMouseOut={(e) => {
                  if (item.name !== 'Get a Quote') e.target.style.color = theme.white;
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button 
          className="menu-icon"
          style={{ background: 'none', border: 'none', color: theme.white, cursor: 'pointer', display: 'none' }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {isOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div style={styles.mobileMenu} className="mobile-menu-container">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            to={item.path} 
            style={{
              display: 'block', 
              color: item.name === 'Get a Quote' ? theme.gold : theme.white, 
              padding: '15px 0', 
              textDecoration: 'none', 
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              fontSize: '0.9rem',
              fontWeight: 'bold'
            }}
            onClick={() => setIsOpen(false)}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .nav-links { display: none !important; }
          .menu-icon { display: block !important; }
        }
        @media (min-width: 1081px) {
          .nav-links { display: flex !important; }
          .menu-icon { display: none !important; }
          .mobile-menu-container { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;