import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Global/Layout';
// Global Styles Import (Bootstrap and Custom Variables)
import './assets/styles/base/global.css';

// Pages Import
import Home from './pages/Home/Home';
import About from './pages/About/About';
import ProgramDetails from './pages/Programs/ProgramDetails'; 
import Collaboration from './pages/Collaboration/Collaboration';
import Media from './pages/Media/Media';
import Team from './pages/Team/Team';
import Contact from './pages/Contact/Contact';

function App() {
  return (
    <Router>
      {/* Layout wraps all routes to include persistent Header and Footer */}
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/collaboration" element={<Collaboration />} />
          <Route path="/media" element={<Media />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Dynamic route for all programs */}
          <Route path="/programs/:id" element={<ProgramDetails />} />

          {/* Fallback route for the generic /programs page which loads the ProgramDetails view */}
          <Route path="/programs" element={<ProgramDetails />} /> 
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;