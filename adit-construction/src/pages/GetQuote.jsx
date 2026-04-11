import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { FileText, Calculator, Clock, CheckCircle2 } from 'lucide-react';

const GetQuote = () => {
  const [submitted, setSubmitted] = useState(false);

  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    textDark: '#0f172a',
    border: '#e2e8f0',
    lightBlueBorder: '#dbeafe'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
          <div style={{ textAlign: 'center', maxWidth: '500px' }}>
            <CheckCircle2 size={80} color={theme.gold} style={{ marginBottom: '20px' }} />
            <h2 style={{ fontSize: '2.5rem', color: theme.primaryBlue, fontWeight: '900', lineHeight: '1.4' }}>Request Received!</h2>
            <p style={{ color: theme.textDark, fontSize: '1.1rem', lineHeight: '1.8', margin: '20px 0' }}>
              Thank you for choosing <span style={{color: theme.primaryBlue, fontWeight: 'bold'}}>Adit Construction</span>. Our engineering team is reviewing your requirements and will generate a preliminary quote within 24-48 hours.
            </p>
            <button 
              onClick={() => window.location.href = '/'}
              style={{ backgroundColor: theme.primaryBlue, color: 'white', padding: '12px 30px', border: 'none', borderRadius: '4px', fontWeight: '800', cursor: 'pointer' }}
            >
              RETURN HOME
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif' }}>
      <Navbar />

      {/* --- HEADER (Pushed higher with improved line spacing) --- */}
      <header style={{ 
        padding: '40px 20px 30px', // Reduced top padding
        textAlign: 'center', 
        backgroundColor: theme.primaryBlue, 
        color: 'white' 
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 3rem)', 
          fontWeight: '900', 
          color: theme.gold, 
          marginBottom: '15px',
          lineHeight: '1.2' 
        }}>
          Request a Quote
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          opacity: 0.95, 
          lineHeight: '1.6', // Increased line height
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Provide your project details below for a professional estimation.
        </p>
      </header>

      <section style={{ padding: '60px 8%', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* --- PROCESS STEPS --- */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px', 
          marginBottom: '60px' 
        }}>
          {[
            { icon: <FileText size={24} />, title: "Submit Details", desc: "Fill the form" },
            { icon: <Calculator size={24} />, title: "Estimation", desc: "Technical review" },
            { icon: <Clock size={24} />, title: "Quote Ready", desc: "Sent in 48 hours" }
          ].map((step, i) => (
            <div key={i} style={{ 
              textAlign: 'center', 
              padding: '30px 20px', 
              backgroundColor: theme.softGray, 
              borderRadius: '12px',
              border: `1px solid ${theme.lightBlueBorder}` 
            }}>
              <div style={{ color: theme.gold, marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>{step.icon}</div>
              <h4 style={{ margin: '0 0 10px 0', fontWeight: '800', color: theme.primaryBlue }}>{step.title}</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: theme.textDark, lineHeight: '1.5' }}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* --- FORM --- */}
        <form onSubmit={handleSubmit} style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '25px', 
          backgroundColor: theme.white, 
          padding: '40px', 
          borderRadius: '15px', 
          border: `2px solid ${theme.border}`,
          boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
        }}>
          {/* Client Info Section */}
          <div style={{ gridColumn: '1 / -1' }}>
            <h3 style={{ 
              borderBottom: `3px solid ${theme.gold}`, 
              display: 'inline-block', 
              paddingBottom: '5px',
              marginBottom: '25px', 
              color: theme.primaryBlue,
              fontWeight: '900'
            }}>
              Client Information
            </h3>
          </div>
          
          <div style={containerStyle}>
            <label style={labelStyle}>Full Name / Company</label>
            <input type="text" placeholder="Enter name" required style={inputStyle} />
          </div>

          <div style={containerStyle}>
            <label style={labelStyle}>Email Address</label>
            <input type="email" placeholder="example@email.com" required style={inputStyle} />
          </div>

          <div style={containerStyle}>
            <label style={labelStyle}>Phone Number</label>
            <input type="tel" placeholder="+256..." required style={inputStyle} />
          </div>

          <div style={containerStyle}>
            <label style={labelStyle}>Project Location</label>
            <input type="text" placeholder="e.g. Entebbe" required style={inputStyle} />
          </div>

          {/* Project Scope Section */}
          <div style={{ gridColumn: '1 / -1', marginTop: '30px' }}>
            <h3 style={{ 
              borderBottom: `3px solid ${theme.gold}`, 
              display: 'inline-block', 
              paddingBottom: '5px',
              marginBottom: '25px', 
              color: theme.primaryBlue,
              fontWeight: '900'
            }}>
              Project Scope
            </h3>
          </div>

          <div style={containerStyle}>
            <label style={labelStyle}>Service Required</label>
            <select required style={inputStyle}>
              <option value="">Select Service Type</option>
              <option value="civil">Civil Engineering / Building</option>
              <option value="roads">Roads & Infrastructure</option>
              <option value="site">Site Management</option>
              <option value="tech">Technological Consultancy</option>
              <option value="sme">SME Business Audit</option>
            </select>
          </div>

          <div style={containerStyle}>
            <label style={labelStyle}>Estimated Budget (UGX)</label>
            <select required style={inputStyle}>
              <option value="">Select Budget Range</option>
              <option value="low">Below 10 Million</option>
              <option value="mid">10M - 50M</option>
              <option value="high">50M - 200M</option>
              <option value="large">Above 200 Million</option>
            </select>
          </div>
          
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>Project Description</label>
            <textarea 
              placeholder="Please describe the project requirements in detail..." 
              style={{ ...inputStyle, minHeight: '150px', resize: 'none', lineHeight: '1.6' }}
              required
            ></textarea>
          </div>

          <button type="submit" style={{
            gridColumn: '1 / -1',
            backgroundColor: theme.gold,
            color: theme.primaryBlue,
            padding: '20px',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '900',
            fontSize: '1.1rem',
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginTop: '10px',
            transition: '0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#eab308'}
          onMouseOut={(e) => e.target.style.backgroundColor = theme.gold}
          >
            Submit Quote Request
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

// Internal styles for clean code
const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px'
};

const labelStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
  color: '#1e40af' // primaryBlue
};

const inputStyle = {
  padding: '15px',
  borderRadius: '8px',
  border: '1.5px solid #e2e8f0',
  fontSize: '1rem',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'inherit'
};

export default GetQuote;