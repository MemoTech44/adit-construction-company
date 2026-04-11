import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { Briefcase, GraduationCap, Users, CheckCircle } from 'lucide-react';

const Careers = () => {
  const [submitted, setSubmitted] = useState(false);

  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    textDark: '#0f172a',
    border: '#e2e8f0'
  };

  const handleApply = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const openRoles = [
    { title: "Civil Engineer", type: "Full-time", location: "Mukono / Kampala" },
    { title: "Site Supervisor", type: "Contract", location: "Entebbe" },
    { title: "Quantity Surveyor", type: "Full-time", location: "Kampala" },
    { title: "IT Systems Intern", type: "Internship", location: "Remote/Office" }
  ];

  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
          <div>
            <CheckCircle size={80} color={theme.gold} style={{ marginBottom: '20px' }} />
            <h2 style={{ fontSize: '2.5rem', color: theme.primaryBlue, fontWeight: '900' }}>Application Sent!</h2>
            <p style={{ color: '#64748b', margin: '20px 0', lineHeight: '1.6' }}>
              Thank you for your interest in joining Adit Construction. <br /> 
              Our HR team will review your CV and reach out if you're a match.
            </p>
            <button onClick={() => setSubmitted(false)} style={btnStyle(theme)}>BACK TO CAREERS</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: theme.white, fontFamily: '"Inter", sans-serif' }}>
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: theme.primaryBlue, color: 'white' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '900', color: theme.gold, marginBottom: '15px' }}>Build Your Future</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: '700px', margin: '0 auto', lineHeight: '1.8' }}>
          Join a team of innovators, engineers, and visionaries shaping the landscape of Uganda.
        </p>
      </header>

      {/* --- WHY JOIN US --- */}
      <section style={{ padding: '80px 8%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
        <div style={benefitCard}>
          <Users size={40} color={theme.primaryBlue} />
          <h3 style={{ color: theme.primaryBlue, margin: '15px 0' }}>Expert Team</h3>
          <p style={{ lineHeight: '1.6', color: '#475569' }}>Work alongside top-tier professionals in civil engineering and construction management.</p>
        </div>
        <div style={benefitCard}>
          <GraduationCap size={40} color={theme.primaryBlue} />
          <h3 style={{ color: theme.primaryBlue, margin: '15px 0' }}>Growth</h3>
          <p style={{ lineHeight: '1.6', color: '#475569' }}>We invest in our people through continuous training and technological certifications.</p>
        </div>
        <div style={benefitCard}>
          <Briefcase size={40} color={theme.primaryBlue} />
          <h3 style={{ color: theme.primaryBlue, margin: '15px 0' }}>Impact</h3>
          <p style={{ lineHeight: '1.6', color: '#475569' }}>Every project we build contributes directly to the infrastructure and economy of our nation.</p>
        </div>
      </section>

      {/* --- OPEN POSITIONS --- */}
      <section style={{ padding: '60px 8%', backgroundColor: theme.softGray }}>
        <h2 style={{ textAlign: 'center', color: theme.primaryBlue, fontSize: '2.2rem', marginBottom: '40px', fontWeight: '900' }}>Open Roles</h2>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {openRoles.map((role, i) => (
            <div key={i} style={roleRow}>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.2rem', color: theme.primaryBlue }}>{role.title}</h4>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#64748b' }}>{role.type} • {role.location}</p>
              </div>
              <button style={{ 
                padding: '10px 20px', 
                backgroundColor: 'transparent', 
                border: `2px solid ${theme.primaryBlue}`, 
                color: theme.primaryBlue,
                fontWeight: 'bold',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* --- GENERAL APPLICATION --- */}
      <section style={{ padding: '80px 8%', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ color: theme.primaryBlue, fontWeight: '900' }}>Don't see a match?</h2>
          <p style={{ color: '#475569' }}>Send us your CV anyway for future opportunities.</p>
        </div>
        
        <form onSubmit={handleApply} style={formStyle(theme)}>
          <input type="text" placeholder="Full Name" required style={inputStyle} />
          <input type="email" placeholder="Email Address" required style={inputStyle} />
          <input type="text" placeholder="Area of Expertise (e.g. Masonry, Finance)" required style={inputStyle} />
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 'bold', color: theme.primaryBlue }}>Paste CV Link (Google Drive/LinkedIn)</label>
            <input type="url" placeholder="https://..." style={{...inputStyle, marginTop: '5px'}} />
          </div>
          <button type="submit" style={{ ...btnStyle(theme), gridColumn: '1 / -1', marginTop: '20px' }}>
            SUBMIT APPLICATION
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

// --- STYLES ---
const benefitCard = {
  padding: '40px 30px',
  backgroundColor: '#fff',
  borderRadius: '12px',
  textAlign: 'center',
  boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
  border: '1px solid #e2e8f0'
};

const roleRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '25px',
  backgroundColor: 'white',
  borderRadius: '10px',
  marginBottom: '15px',
  border: '1px solid #e2e8f0',
  transition: '0.2s'
};

const formStyle = (theme) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '20px',
  padding: '40px',
  backgroundColor: theme.softGray,
  borderRadius: '15px'
});

const inputStyle = {
  padding: '15px',
  borderRadius: '8px',
  border: '1.5px solid #e2e8f0',
  outline: 'none',
  fontSize: '1rem',
  width: '100%',
  boxSizing: 'border-box'
};

const btnStyle = (theme) => ({
  backgroundColor: theme.gold,
  color: theme.primaryBlue,
  padding: '18px 40px',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '900',
  cursor: 'pointer',
  textTransform: 'uppercase'
});

export default Careers;