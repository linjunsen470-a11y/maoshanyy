import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  Home,
  About,
  ForestWellness,
  Living,
  MedicalCare,
  Amenities,
  Gallery,
  Contact,
  FAQ,
} from '@/pages';
import ImageTools from '@/pages/ImageTools';

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-transparent">
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/forest-wellness" element={<ForestWellness />} />
          <Route path="/living" element={<Living />} />
          <Route path="/medical-care" element={<MedicalCare />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/image-tools" element={<ImageTools />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
