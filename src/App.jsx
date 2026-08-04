import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './Pages/LandingPage';
import DetailLayanan from './Pages/DetailLayanan';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/detail-layanan" element={<DetailLayanan />} />
      </Routes>
    </Router>
  );
}

export default App;
