import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
} from '@/pages';
import ImageTools from '@/pages/ImageTools';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-transparent">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/forest-wellness" element={<ForestWellness />} />
          <Route path="/living" element={<Living />} />
          <Route path="/medical-care" element={<MedicalCare />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/image-tools" element={<ImageTools />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
