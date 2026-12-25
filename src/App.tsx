import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function NotFound() {
  return (
    <main className="py-24 lg:py-32">
      <div className="page-shell text-center">
        <p className="text-sm font-medium text-[#244634]">404</p>
        <h1 className="serif-title mt-3 text-3xl text-[#1c241e] sm:text-4xl">
          未找到您访问的页面
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#586159]">
          该页面可能已移动或不存在，您可以返回首页继续浏览茅山颐园的相关介绍。
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#244634] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1b3628]"
          >
            返回首页
          </Link>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-[#faf9f5]">
        <ScrollToTop />
        <Header />
        <div className="flex-1">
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
