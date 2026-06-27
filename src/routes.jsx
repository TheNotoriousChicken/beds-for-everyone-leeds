import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import {
  Home,
  Mattresses,
  BestSellers,
  Headboards,
  SpecialSizes,
  Contact,
  NewStockists
} from './pages';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const AppRouter = () => {
  return (
    <div className="min-h-screen flex flex-col bg-offwhite text-charcoal selection:bg-terracotta selection:text-offwhite font-sans">
      <ScrollToTop />
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mattresses" element={<Mattresses />} />
          <Route path="/best-sellers" element={<BestSellers />} />
          <Route path="/headboards" element={<Headboards />} />
          <Route path="/special-sizes" element={<SpecialSizes />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/new-stockists" element={<NewStockists />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};
