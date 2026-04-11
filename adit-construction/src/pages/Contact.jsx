import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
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
    alert("Thank you for reaching out! Our team will contact you shortly.");
  };

  // Internal CSS for responsiveness and input fixing
  const inputStyle = {
    padding: '14px',
    borderRadius: '8px',
    border: `1px solid ${theme.border}`,
    fontSize: '1rem',
    outline: 'none',
    width: '100%', // Ensures it never exceeds container
    boxSizing: 'border-box', // Fixes padding overflow
    backgroundColor: theme.white,
    fontFamily: 'inherit'
  };

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif', margin: 0, padding: 0 }}>
      <Navbar />

      {/* --- HEADER (Pushed higher) --- */}
      <header style={{
        padding: '40px 20px 30px', // Reduced padding
        textAlign: 'center',
        backgroundColor: theme.primaryBlue,
        color: 'white'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', 
          fontWeight: '900', 
          color: theme.gold, 
          marginBottom: '15px' 
        }}>
          Contact Us
        </h1>
        <p style={{ 
          fontSize: '1.1rem', 
          opacity: 0.95, 
          maxWidth: '700px', 
          margin: '0 auto',
          lineHeight: '1.6' 
        }}>
          Have a project in mind? Let’s discuss how we can build your vision together.
        </p>
      </header>

      <section style={{ padding: '60px 5%', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '60px',
          alignItems: 'start' 
        }}>
          
          {/* --- CONTACT INFO (Polished "Get In Touch") --- */}
          <div>
            <h2 style={{ 
              color: theme.primaryBlue, 
              fontWeight: '900', 
              fontSize: '2.2rem', 
              marginBottom: '20px' 
            }}>
              Get In Touch
            </h2>
            <div style={{ width: '50px', height: '4px', backgroundColor: theme.gold, marginBottom: '30px' }}></div>
            <p style={{ color: '#64748b', lineHeight: '1.7', marginBottom: '40px', fontSize: '1.05rem' }}>
              Our offices are open for consultations. Reach out for engineering expertise, 
              technological solutions, or a free project quote.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { icon: <Phone size={20} />, title: "Call Us", detail: "+256 788 117576" },
                { icon: <Mail size={20} />, title: "Email Us", detail: "info@aditconstruction.com" },
                { icon: <MapPin size={20} />, title: "Office Location", detail: "Kampala, Uganda" },
                { icon: <Clock size={20} />, title: "Working Hours", detail: "Mon - Sat: 8:00 AM - 6:00 PM" }
              ].map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '20px',
                  padding: '15px',
                  borderRadius: '12px',
                  backgroundColor: theme.softGray,
                  border: `1px solid ${theme.lightBlueBorder}`
                }}>
                  <div style={{ 
                    color: theme.primaryBlue,
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontWeight: '800', color: theme.primaryBlue, fontSize: '1rem' }}>{item.title}</h4>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem' }}>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- CONTACT FORM (Responsive Fixed) --- */}
          <div style={{ 
            backgroundColor: theme.white, 
            padding: '40px', 
            borderRadius: '20px', 
            border: `1.5px solid ${theme.border}`,
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ 
              marginBottom: '30px', 
              color: theme.primaryBlue, 
              fontWeight: '800', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              fontSize: '1.5rem' 
            }}>
              <MessageSquare size={26} color={theme.gold} /> Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Responsive Grid for Name/Email */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '15px' 
              }}>
                <div style={{ width: '100%' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', fontSize: '0.9rem' }}>Full Name</label>
                  <input type="text" placeholder="John Doe" required style={inputStyle} />
                </div>
                <div style={{ width: '100%' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', fontSize: '0.9rem' }}>Email Address</label>
                  <input type="email" placeholder="john@example.com" required style={inputStyle} />
                </div>
              </div>

              <div style={{ width: '100%' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', fontSize: '0.9rem' }}>Subject</label>
                <input type="text" placeholder="Project Inquiry" required style={inputStyle} />
              </div>

              <div style={{ width: '100%' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '700', fontSize: '0.9rem' }}>Message</label>
                <textarea 
                  placeholder="Tell us about your project requirements..." 
                  rows="5" 
                  required 
                  style={{ ...inputStyle, resize: 'none' }}
                ></textarea>
              </div>

              <button type="submit" style={{
                backgroundColor: theme.primaryBlue,
                color: 'white',
                padding: '16px',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '800',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                marginTop: '10px'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#1e3a8a';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = theme.primaryBlue;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              >
                SEND MESSAGE <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;