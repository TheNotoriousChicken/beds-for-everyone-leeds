import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mattresses', path: '/mattresses' },
    { name: 'Best Sellers', path: '/best-sellers' },
    { name: 'Headboards', path: '/headboards' },
    { name: 'Special Sizes', path: '/special-sizes' },
    { name: 'Contact', path: '/contact' },
    { name: 'New Stockists', path: '/new-stockists' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-offwhite/95 backdrop-blur-sm border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl md:text-3xl tracking-tight text-charcoal font-bold">
          Beds For Everyone <span className="font-normal italic text-sage">Leeds</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`transition-colors py-1 ${
                location.pathname === link.path
                  ? 'text-terracotta border-b border-terracotta font-semibold'
                  : 'text-charcoal hover:text-sage'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pl-4 border-l border-charcoal/20">
            <span className="text-xs text-charcoal/60 block font-mono">SHOWROOM TELEPHONE</span>
            <a href="tel:01132571385" className="font-serif font-bold text-lg text-charcoal hover:text-terracotta transition-colors">
              0113 2571385
            </a>
          </div>
        </nav>

        {/* Mobile Toggle Button controlled via useState */}
        <div className="lg:hidden flex items-center gap-4">
          <a href="tel:01132571385" className="font-serif font-bold text-sm text-charcoal">
            0113 2571385
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-charcoal p-2 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <div className="w-6 flex flex-col gap-1.5 items-end">
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`} />
              <span className={`block h-0.5 bg-charcoal transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-5'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-offwhite border-b border-charcoal/10 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-serif ${
                  location.pathname === link.path ? 'text-terracotta font-bold' : 'text-charcoal'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-charcoal/10">
            <p className="text-xs text-charcoal/60 font-mono">TRADING AS VISCO MATTRESS</p>
            <p className="text-sm mt-1">Open Monday – Saturday in Leeds</p>
          </div>
        </div>
      )}
    </header>
  );
};
