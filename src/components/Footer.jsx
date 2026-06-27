import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-charcoal text-offwhite pt-16 pb-12 px-6 md:px-12 border-t border-offwhite/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 pb-16 border-b border-offwhite/15">
        
        {/* Left col — 3 spans (Unequal split) */}
        <div className="md:col-span-3 space-y-6">
          <div>
            <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-offwhite mb-2">
              Beds For Everyone Leeds
            </h3>
            <p className="text-sage font-serif italic text-lg">Also trading as Visco Mattress</p>
          </div>
          
          <div className="text-offwhite/80 space-y-2 max-w-sm text-sm leading-relaxed">
            <p className="font-medium text-offwhite">Showroom Address:</p>
            <p>123 Stanningley Road, Bramley, Leeds, LS13 3AD</p>
            <p className="text-xs text-offwhite/60 pt-1">(Independent bed showroom serving West Yorkshire for 40 years)</p>
          </div>

          <div className="pt-2">
            <p className="text-xs text-offwhite/60 font-mono uppercase tracking-widest mb-1">Direct Telephone</p>
            <a href="tel:01132571385" className="font-serif text-3xl text-terracotta hover:text-offwhite transition-colors">
              0113 2571385
            </a>
          </div>
        </div>

        {/* Right col (narrower) — 2 spans */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-sage mb-6">Navigation</h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              <li><Link to="/" className="hover:text-terracotta transition-colors">Home</Link></li>
              <li><Link to="/mattresses" className="hover:text-terracotta transition-colors">Mattresses</Link></li>
              <li><Link to="/best-sellers" className="hover:text-terracotta transition-colors">Best Sellers</Link></li>
              <li><Link to="/headboards" className="hover:text-terracotta transition-colors">Headboards</Link></li>
              <li><Link to="/special-sizes" className="hover:text-terracotta transition-colors">Special Sizes</Link></li>
              <li><Link to="/contact" className="hover:text-terracotta transition-colors">Contact</Link></li>
              <li><Link to="/new-stockists" className="hover:text-terracotta transition-colors">New Stockists</Link></li>
            </ul>
          </div>

          <div className="mt-12 md:mt-0 pt-6 border-t border-offwhite/10 md:border-t-0 md:pt-0">
            <p className="text-xs text-offwhite/60 leading-relaxed">
              Showroom Open: Mon – Sat 9:30am to 5:00pm. Call ahead for bespoke orders.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom strip */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-offwhite/50">
        <p className="font-medium text-terracotta/90 tracking-wide">
          WE DO NOT SELL ONLINE, ON FACEBOOK, OR VIA WHATSAPP. CALL OR VISIT US IN LEEDS.
        </p>
        <p>© {new Date().getFullYear()} Beds For Everyone Leeds. All rights reserved.</p>
      </div>
    </footer>
  );
};
