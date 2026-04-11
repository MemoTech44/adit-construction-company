import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your page components
import Home from './pages/home';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import GetQuote from './pages/GetQuote';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        {/* Changed path to /get-quote to match the Navbar link */}
        <Route path="/get-quote" element={<GetQuote />} />
      </Routes>
    </Router>
  );
}

export default App;