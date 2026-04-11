import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { 
  Construction, HardHat, Settings, MapPin, Phone, 
  Calendar, CheckCircle, ShieldCheck, Users, Trophy, Rocket, ArrowRight
} from 'lucide-react';

const Counter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  return <span>{count}{suffix}</span>;
};

const Home = () => {
  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    textDark: '#0f172a',
    softBlueBorder: '#dbeafe',
    border: '#e2e8f0'
  };

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif' }}>
      <Navbar />

      {/* HERO SECTION - TIGHTENED */}
      <header style={{
        height: '75vh', // Reduced from 85vh
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        textAlign: 'center', 
        backgroundColor: theme.primaryBlue, 
        color: 'white', 
        padding: '0 20px'
      }}>
        <div style={{ maxWidth: '900px' }}>
          {/* WELCOME TEXT */}
          <span style={{ 
            textTransform: 'uppercase', 
            letterSpacing: '4px', 
            fontSize: '0.85rem', 
            fontWeight: '800', 
            color: theme.gold,
            display: 'block',
            marginBottom: '8px' // Reduced from 15px
          }}>
            Welcome to
          </span>

          {/* MAIN HEADING */}
          <h1 style={{ 
            fontSize: 'clamp(2.5rem, 8vw, 4.2rem)', 
            fontWeight: '900', 
            color: theme.gold,
            lineHeight: '1.1', // Tightened from 1.3
            margin: '0 0 12px 0' // Controlled margin
          }}>
            Adit Construction <br/> & Technologies
          </h1>

          {/* MOTTO */}
          <p style={{ 
            fontSize: '1.2rem', 
            marginBottom: '35px', // Reduced from 40px
            opacity: 0.9, 
            fontWeight: '500',
            marginTop: '0' 
          }}>
            Quality at its best
          </p>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects">
              <button style={{ backgroundColor: theme.gold, color: theme.primaryBlue, padding: '14px 35px', border: 'none', fontWeight: '800', borderRadius: '4px', cursor: 'pointer', transition: '0.3s' }}>
                OUR PROJECTS
              </button>
            </Link>
            <Link to="/contact">
              <button style={{ backgroundColor: 'transparent', color: 'white', padding: '12px 33px', border: `2px solid ${theme.white}`, fontWeight: '800', borderRadius: '4px', cursor: 'pointer' }}>
                CONTACT US
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* BRIEF DESCRIPTION (ABOUT) SECTION */}
      <section style={{ padding: '80px 8%', backgroundColor: theme.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: theme.primaryBlue, marginBottom: '20px' }}>
              Building the Future of Uganda
            </h2>
            <div style={{ width: '60px', height: '4px', backgroundColor: theme.gold, marginBottom: '25px' }}></div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#475569', marginBottom: '30px' }}>
              Adit Construction & Technologies is a premier engineering firm dedicated to delivering high-quality infrastructure and technological solutions. From complex civil engineering projects to smart building technologies, we combine local expertise with international standards to ensure durability and innovation in every brick we lay.
            </p>
            <Link to="/about" style={{ color: theme.primaryBlue, fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              LEARN MORE ABOUT US <ArrowRight size={20} />
            </Link>
          </div>
          <div style={{ backgroundColor: theme.softGray, padding: '40px', borderRadius: '20px', border: `1px solid ${theme.border}` }}>
              <h4 style={{ color: theme.primaryBlue, fontWeight: '900', marginBottom: '15px' }}>Our Mission</h4>
              <p style={{ color: '#64748b', fontStyle: 'italic' }}>"To provide innovative, sustainable, and high-quality engineering solutions that empower communities and drive technological advancement in the construction industry."</p>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section style={{ padding: '60px 8%', backgroundColor: theme.softGray }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px', maxWidth: '1200px', margin: '0 auto' }}>
          {[
            { icon: <Trophy size={32} color={theme.primaryBlue} />, end: 10, suffix: "+", label: "Years Experience" },
            { icon: <CheckCircle size={32} color={theme.primaryBlue} />, end: 150, suffix: "+", label: "Projects Completed" },
            { icon: <ShieldCheck size={32} color={theme.primaryBlue} />, end: 100, suffix: "%", label: "Safety Record" }
          ].map((stat, i) => (
            <div key={i} style={{ 
              backgroundColor: theme.white, padding: '40px 20px', borderRadius: '12px', textAlign: 'center', 
              border: `1.5px solid ${theme.softBlueBorder}`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' 
            }}>
              {stat.icon}
              <h3 style={{ fontSize: '3rem', margin: 0, fontWeight: '900', color: theme.primaryBlue }}>
                <Counter end={stat.end} suffix={stat.suffix} />
              </h3>
              <p style={{ fontSize: '0.9rem', fontWeight: '800', textTransform: 'uppercase', color: '#64748b' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section style={{ padding: '80px 8%', backgroundColor: theme.white }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: theme.primaryBlue }}>Why Choose Adit?</h2>
          <p style={{ color: '#64748b', marginTop: '10px' }}>The standards that set us apart in the industry.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {[
            { 
              title: "Expert Engineering", 
              desc: "Our team consists of certified BIT and Civil Engineering professionals who bring technical precision to every site.", 
              icon: <Users size={40} color={theme.gold} /> 
            },
            { 
              title: "Timely Delivery", 
              desc: "We respect your timelines. Our project management ensures that milestones are hit without compromising quality.", 
              icon: <Calendar size={40} color={theme.gold} /> 
            },
            { 
              title: "Tech-Driven Solutions", 
              desc: "We don't just build; we integrate modern smart technologies and sustainable energy into our architectural designs.", 
              icon: <Rocket size={40} color={theme.gold} /> 
            }
          ].map((item, i) => (
            <div key={i} style={{ 
              padding: '40px', 
              backgroundColor: theme.primaryBlue, 
              color: 'white', 
              borderRadius: '15px', 
              textAlign: 'left',
              transition: '0.3s'
            }}>
              <div style={{ marginBottom: '20px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '15px' }}>{item.title}</h3>
              <p style={{ opacity: 0.8, lineHeight: '1.6' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <div style={{ padding: '80px 20px', textAlign: 'center', borderTop: `1px solid ${theme.border}`, backgroundColor: theme.softGray }}>
        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: theme.primaryBlue, marginBottom: '40px' }}>Ready to Start Your Project?</h2>
        <Link to="/get-quote">
          <button style={{ backgroundColor: theme.primaryBlue, color: 'white', padding: '16px 45px', border: 'none', fontWeight: '800', borderRadius: '4px', cursor: 'pointer' }}>
            GET A FREE QUOTE
          </button>
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default Home;