import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { Target, Eye, ShieldCheck, Award, Briefcase, Users, ChevronRight } from 'lucide-react';

const AboutUs = () => {
  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    mediumGray: '#f1f5f9', // Slightly darker gray for the journey section
    textDark: '#0f172a',
    border: '#e2e8f0',
    lightBlueBorder: '#dbeafe'
  };

  const cardStyle = {
    padding: '40px', 
    borderRadius: '12px', 
    border: `1px solid ${theme.border}`,
    backgroundColor: theme.white,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)'
  };

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif', margin: 0, padding: 0 }}>
      <Navbar />

      {/* --- PAGE HEADER (High Alignment) --- */}
      <header style={{
        padding: '40px 20px 30px', // Pushed heading up significantly
        textAlign: 'center',
        backgroundColor: theme.primaryBlue,
        color: 'white'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
          fontWeight: '900', 
          marginBottom: '15px', 
          color: theme.gold,
          lineHeight: '1.2' 
        }}>
          About Our Company
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          opacity: 0.95, 
          maxWidth: '800px', 
          margin: '0 auto',
          lineHeight: '1.6' 
        }}>
          Building the future of Uganda through engineering excellence and modern technology.
        </p>
      </header>

      {/* --- MISSION & VISION SECTION --- */}
      <section style={{ padding: '50px 8%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        <div style={{ ...cardStyle, backgroundColor: theme.softGray }}>
          <Target size={44} color={theme.primaryBlue} style={{ marginBottom: '20px' }} />
          <h2 style={{ color: theme.primaryBlue, fontWeight: '800', marginBottom: '15px' }}>Our Mission</h2>
          <p style={{ lineHeight: '1.7', color: '#475569' }}>
            To provide high-quality construction and technological services that exceed client expectations while maintaining the highest standards of safety and integrity.
          </p>
        </div>

        <div style={{ ...cardStyle, backgroundColor: theme.softGray }}>
          <Eye size={44} color={theme.primaryBlue} style={{ marginBottom: '20px' }} />
          <h2 style={{ color: theme.primaryBlue, fontWeight: '800', marginBottom: '15px' }}>Our Vision</h2>
          <p style={{ lineHeight: '1.7', color: '#475569' }}>
            To be the leading construction and engineering firm in East Africa, recognized for innovation, sustainability, and transformative infrastructure projects.
          </p>
        </div>
      </section>

      {/* --- CORE VALUES BOXES --- */}
      <section style={{ padding: '40px 8%' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.2rem', color: theme.primaryBlue, fontWeight: '900' }}>Our Core Values</h2>
          <div style={{ width: '50px', height: '4px', backgroundColor: theme.gold, margin: '15px auto' }}></div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '20px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {[
            { icon: <ShieldCheck size={32} color={theme.primaryBlue} />, title: "Integrity", desc: "Honesty in every contract." },
            { icon: <Award size={32} color={theme.primaryBlue} />, title: "Quality", desc: "Excellence in every brick." },
            { icon: <Briefcase size={32} color={theme.primaryBlue} />, title: "Professionalism", desc: "Expertise in every task." },
            { icon: <Users size={32} color={theme.primaryBlue} />, title: "Teamwork", desc: "Success through unity." }
          ].map((val, i) => (
            <div key={i} style={cardStyle}>
              <div style={{ marginBottom: '15px' }}>{val.icon}</div>
              <h4 style={{ color: theme.primaryBlue, fontWeight: '800', marginBottom: '10px' }}>{val.title}</h4>
              <p style={{ fontSize: '0.9rem', color: '#64748b', lineHeight: '1.5' }}>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- COMPANY JOURNEY (Updated to Light Gray Background) --- */}
      <section style={{ padding: '80px 8%', backgroundColor: theme.mediumGray }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: theme.primaryBlue, marginBottom: '20px' }}>Our Journey</h2>
            <div style={{ width: '60px', height: '4px', backgroundColor: theme.gold, marginBottom: '20px' }}></div>
            <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#334155' }}>
              With over 10 years of experience, Adit Construction & Technologies has grown from a local contractor in Kampala to a multi-disciplinary engineering firm. 
              <br /><br />
              We have successfully completed over 150 projects, ranging from residential complexes to large-scale civil engineering works. Our growth is driven by a commitment to using modern technologies and sustainable practices.
            </p>
          </div>
          
          <div style={{ 
            flex: '1 1 300px', 
            backgroundColor: theme.white, 
            padding: '40px', 
            borderRadius: '15px', 
            border: `1px solid ${theme.border}`,
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' 
          }}>
             <h3 style={{ color: theme.primaryBlue, fontSize: '1.6rem', marginBottom: '20px', fontWeight: '800' }}>Why We Lead</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
               {[
                 "100% Safety Compliance",
                 "Certified Engineering Team",
                 "Eco-friendly Technologies",
                 "Transparent Management"
               ].map((text, idx) => (
                 <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontWeight: '600' }}>
                   <ChevronRight size={18} color={theme.gold} />
                   <span>{text}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;