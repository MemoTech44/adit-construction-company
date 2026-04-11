import React from 'react';

const Footer = () => {
  const theme = {
    blue: '#1e40af',    // Match the new Royal Blue
    darkBlue: '#1e3a8a', 
    gold: '#fbbf24',    // Brand Yellow
    white: '#ffffff',
    slate: '#cbd5e1',   // Lighter text for the blue background
    border: 'rgba(255, 255, 255, 0.1)'
  };

  const styles = {
    footer: {
      backgroundColor: theme.blue,
      padding: '80px 5% 40px',
      color: theme.slate,
      fontFamily: '"Segoe UI", Tahoma, sans-serif',
      marginTop: 'auto'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '40px',
      maxWidth: '1200px',
      margin: '0 auto',
      paddingBottom: '50px',
      borderBottom: `1px solid ${theme.border}`
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    },
    brandTitle: {
      color: theme.gold,
      fontSize: '1.4rem',
      fontWeight: '900',
      letterSpacing: '1px',
      margin: '0 0 10px 0'
    },
    title: {
      color: theme.white,
      fontSize: '0.85rem',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      marginBottom: '15px'
    },
    link: {
      color: theme.slate,
      textDecoration: 'none',
      fontSize: '0.9rem',
      transition: '0.3s',
      cursor: 'pointer'
    },
    contactText: {
      fontSize: '0.9rem',
      margin: '4px 0',
      lineHeight: '1.5'
    },
    bottom: {
      maxWidth: '1200px',
      margin: '30px auto 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '15px',
      fontSize: '0.75rem',
      opacity: 0.8,
      textTransform: 'uppercase',
      letterSpacing: '1px'
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.grid}>
        
        {/* Branding Column - Text based to replace the messy logo */}
        <div style={styles.column}>
          <h2 style={styles.brandTitle}>ADIT CONSTRUCTION</h2>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.7', margin: 0 }}>
            Building excellence across Uganda with precision, safety, and modern engineering standards. Quality at its best.
          </p>
        </div>

        {/* Navigation */}
        <div style={styles.column}>
          <h3 style={styles.title}>Navigation</h3>
          <a href="/aboutus" style={styles.link}>About Our Vision</a>
          <a href="/projects" style={styles.link}>Recent Projects</a>
          <a href="/services" style={styles.link}>Our Expertise</a>
        </div>

        {/* Support */}
        <div style={styles.column}>
          <h3 style={styles.title}>Support</h3>
          <a href="/contact" style={styles.link}>Request a Quote</a>
          <a href="/contact" style={styles.link}>Site Inquiries</a>
          <a href="/careers" style={styles.link}>Work With Us</a>
        </div>

        {/* Contact */}
        <div style={styles.column}>
          <h3 style={styles.title}>Connect</h3>
          <p style={styles.contactText}>Kampala, Uganda</p>
          <p style={{ ...styles.contactText, fontWeight: 'bold', color: theme.white }}>
            +256 788 117576
          </p>
          <p style={{ ...styles.contactText, color: theme.gold, fontWeight: 'bold' }}>
            info@aditconstruction.com
          </p>
        </div>

      </div>

      <div style={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Adit Construction Co. All Rights Reserved.</p>
        <p style={{ color: theme.gold, fontWeight: 'bold' }}>
          QUALITY AT ITS BEST
        </p>
      </div>
    </footer>
  );
};

export default Footer;