import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../components/Footer';
import { Building, HardHat } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const theme = {
    primaryBlue: '#1e40af',
    gold: '#fbbf24',
    white: '#ffffff',
    softGray: '#f8fafc',
    textDark: '#0f172a',
    border: '#e2e8f0',
    lightBlueBorder: '#dbeafe'
  };

  const projectData = [
    {
      id: 1,
      title: "Adit Commercial Plaza",
      category: "Commercial",
      location: "Kampala, Central",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
      desc: "A multi-story office complex featuring smart climate control."
    },
    {
      id: 2,
      title: "Nsambya Housing Unit",
      category: "Residential",
      location: "Nsambya",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070&auto=format&fit=crop",
      desc: "Modern apartments designed for sustainability and comfort."
    },
    {
      id: 3,
      title: "Industrial Warehouse",
      category: "Infrastructure",
      location: "Namanve",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
      desc: "Heavy-duty storage facility with integrated logistics tech."
    },
    {
      id: 4,
      title: "Smart School Lab",
      category: "Technology",
      location: "Entebbe",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
      desc: "Full networking and hardware setup for a science department."
    },
    {
      id: 5,
      title: "Bridge Maintenance",
      category: "Infrastructure",
      location: "Jinja Road",
      image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=2070&auto=format&fit=crop",
      desc: "Structural reinforcement and asphalt overlay projects."
    },
    {
      id: 6,
      title: "Luxury Villa",
      category: "Residential",
      location: "Munyonyo",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070&auto=format&fit=crop",
      desc: "High-end residential build with custom architectural finishes."
    }
  ];

  const categories = ['All', 'Commercial', 'Residential', 'Infrastructure', 'Technology'];

  const filteredProjects = filter === 'All' 
    ? projectData 
    : projectData.filter(p => p.category === filter);

  return (
    <div style={{ backgroundColor: theme.white, color: theme.textDark, fontFamily: '"Inter", sans-serif' }}>
      <Navbar />

      {/* --- HEADER (Pushed Higher) --- */}
      <header style={{
        padding: '40px 20px 30px', // Reduced top padding to move heading up
        textAlign: 'center',
        backgroundColor: theme.primaryBlue,
        color: 'white'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', 
          fontWeight: '900', 
          color: theme.gold, 
          marginBottom: '20px', // More space after title
          lineHeight: '1.2'
        }}>
          Our Projects
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          opacity: 0.9, 
          maxWidth: '700px', 
          margin: '0 auto',
          lineHeight: '1.6' // Better line spacing for the description
        }}>
          Explore our portfolio of engineering excellence and technological innovation across Uganda.
        </p>
      </header>

      {/* --- FILTER BAR --- */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '15px', 
        padding: '30px 20px', 
        flexWrap: 'wrap',
        backgroundColor: theme.softGray,
        borderBottom: `1px solid ${theme.border}`
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '10px 25px',
              borderRadius: '25px',
              border: filter === cat ? 'none' : `1px solid ${theme.primaryBlue}`,
              backgroundColor: filter === cat ? theme.primaryBlue : 'transparent',
              color: filter === cat ? 'white' : theme.primaryBlue,
              fontWeight: '700',
              cursor: 'pointer',
              transition: '0.3s'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- PROJECTS GALLERY --- */}
      <section style={{ padding: '60px 8%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '40px', // Increased gap to prevent compacted cards
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {filteredProjects.map((project) => (
            <div key={project.id} style={{
              borderRadius: '15px',
              overflow: 'hidden',
              backgroundColor: theme.white,
              border: `1.5px solid ${theme.lightBlueBorder}`,
              transition: '0.3s',
              boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
            }}
            onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.08)'}
            onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.02)'}
            >
              <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <div style={{ 
                  position: 'absolute', 
                  top: '15px', 
                  left: '15px', 
                  backgroundColor: theme.gold, 
                  color: theme.primaryBlue,
                  padding: '6px 14px',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  fontWeight: '900',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}>
                  {project.category}
                </div>
              </div>
              
              <div style={{ padding: '30px' }}> {/* Increased internal padding */}
                <h3 style={{ 
                    margin: '0 0 15px 0', 
                    color: theme.primaryBlue, 
                    fontWeight: '800',
                    fontSize: '1.4rem' 
                }}>
                    {project.title}
                </h3>
                
                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    marginBottom: '20px', 
                    color: '#64748b', 
                    fontSize: '0.95rem' 
                }}>
                  <HardHat size={18} color={theme.gold} /> 
                  <span>{project.location}</span>
                </div>
                
                <p style={{ 
                    color: '#475569', 
                    fontSize: '1rem', 
                    lineHeight: '1.7', 
                    marginBottom: '10px' 
                }}>
                    {project.desc}
                </p>
                
                {/* View Details button removed as requested */}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;