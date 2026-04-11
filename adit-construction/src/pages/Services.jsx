import React from 'react';
import { Link } from 'react-router-dom'; // Added for navigation
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { 
  Building2, 
  DraftingCompass, 
  Truck, 
  Lightbulb, 
  HardHat, 
  Globe 
} from 'lucide-react';

const Services = () => {
  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    textDark: '#0f172a',
    border: '#e2e8f0',
    lightBlueBorder: '#dbeafe'
  };

  const servicesList = [
    {
      icon: <Building2 size={40} color={theme.primaryBlue} />,
      title: "Civil Engineering",
      description: "From structural design to full-scale construction of commercial and residential buildings across Uganda.",
      features: ["Structural Integrity", "Modern Architecture", "Seismic Analysis"]
    },
    {
      icon: <DraftingCompass size={40} color={theme.primaryBlue} />,
      title: "Project Planning & Design",
      description: "Detailed blueprints and technical feasibility studies to ensure every project starts on solid ground.",
      features: ["CAD Drafting", "Cost Estimation", "Site Analysis"]
    },
    {
      icon: <Truck size={40} color={theme.primaryBlue} />,
      title: "Site Management & Logistics",
      description: "Comprehensive oversight of labor, materials, and equipment to ensure deadlines are met strictly.",
      features: ["On-site Supervision", "Supply Chain Management", "Safety Audits"]
    },
    {
      icon: <Lightbulb size={40} color={theme.primaryBlue} />,
      title: "Technological Consultancy",
      description: "Integrating smart tech into infrastructure, including networking, security, and sustainable energy solutions.",
      features: ["Smart Buildings", "Green Energy", "Network Infrastructure"]
    },
    {
      icon: <HardHat size={40} color={theme.primaryBlue} />,
      title: "Roads & Infrastructure",
      description: "High-quality road construction and maintenance, focusing on durability and local environmental conditions.",
      features: ["Asphalt Paving", "Drainage Systems", "Earthworks"]
    },
    {
      icon: <Globe size={40} color={theme.primaryBlue} />,
      title: "SME Business Consultancy",
      description: "Professional advice for emerging firms on tax compliance, financial statements, and business growth.",
      features: ["Tax Filing", "Business Scaling", "Financial Audits"]
    }
  ];

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif' }}>
      <Navbar />

      {/* --- HEADER (Pushed higher with reduced padding) --- */}
      <header style={{
        padding: '40px 20px 30px', // Reduced top padding to move heading up
        textAlign: 'center',
        backgroundColor: theme.primaryBlue,
        color: 'white'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', 
          fontWeight: '900', 
          color: theme.gold, 
          marginBottom: '10px' 
        }}>
          Our Services
        </h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9, maxWidth: '700px', margin: '0 auto' }}>
          Providing comprehensive construction and technological solutions tailored for the Ugandan market.
        </p>
      </header>

      {/* --- SERVICES GRID --- */}
      <section style={{ padding: '60px 8%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {servicesList.map((service, i) => (
            <div key={i} style={{ 
              padding: '40px', 
              borderRadius: '12px', 
              border: `1.5px solid ${theme.lightBlueBorder}`,
              transition: 'transform 0.3s, box-shadow 0.3s',
              cursor: 'default',
              backgroundColor: theme.white
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(30, 64, 175, 0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{ marginBottom: '20px' }}>{service.icon}</div>
              <h3 style={{ color: theme.primaryBlue, fontWeight: '800', fontSize: '1.4rem', marginBottom: '15px' }}>
                {service.title}
              </h3>
              <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '20px' }}>
                {service.description}
              </p>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {service.features.map((feature, idx) => (
                  <li key={idx} style={{ 
                    fontSize: '0.85rem', 
                    color: theme.textDark, 
                    fontWeight: '700', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    marginBottom: '8px'
                  }}>
                    <span style={{ color: theme.gold }}>✔</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROJECT CTA --- */}
      <section style={{ 
        padding: '80px 8%', 
        backgroundColor: theme.softGray, 
        textAlign: 'center',
        borderTop: `1px solid ${theme.border}` 
      }}>
        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: theme.primaryBlue, marginBottom: '20px' }}>
          Have a Specific Requirement?
        </h2>
        <p style={{ maxWidth: '600px', margin: '0 auto 40px', color: '#475569', fontSize: '1.1rem' }}>
          Whether it is a small renovation or a large-scale commercial project, our team is ready to deliver.
        </p>
        
        {/* Updated Button: Now directs to Contact Us */}
        <Link to="/contact">
          <button style={{ 
            backgroundColor: theme.primaryBlue, 
            color: 'white', 
            padding: '18px 45px', 
            border: 'none', 
            borderRadius: '4px', 
            fontWeight: '800', 
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1e3a8a'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = theme.primaryBlue}
          >
            TALK TO US TODAY
          </button>
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default Services;