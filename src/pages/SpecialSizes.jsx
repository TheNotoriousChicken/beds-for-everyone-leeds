import { Link } from 'react-router-dom';
import { IMAGES } from '../constants/images';

export const SpecialSizes = () => {
  return (
    <main className="py-20 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Main Content Column (Asymmetric 8 spans) */}
        <div className="lg:col-span-8 pr-0 lg:pr-12 space-y-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-terracotta block mb-4 font-semibold">
              Bespoke Dimensions &amp; Custom Cuts
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-normal text-charcoal tracking-tight leading-[1.05] mb-8 text-left">
              Special Sizes.
            </h1>
            <p className="text-xl md:text-2xl text-charcoal/90 font-normal leading-relaxed max-w-2xl">
              Have an antique bed frame, a narrow cottage staircase, or a custom box room? We specialize in non-standard bed and mattress dimensions.
            </p>
          </div>

          <div className="space-y-6 text-base md:text-lg text-charcoal/80 leading-relaxed max-w-2xl border-t border-charcoal/15 pt-8">
            <p>
              Many modern houses and heritage properties throughout Leeds and West Yorkshire don&apos;t conform to standard metric or imperial bed sizing. Where online retailers rely on automated warehouse picking that rejects anything unusual, we take a different approach.
            </p>
            <p>
              Because of our 40-year relationships with traditional regional workshops, we can commission custom-crafted open coil and pocket sprung mattresses cut precisely to your required width and length — often with surprisingly quick turnaround times and without exorbitant surcharges.
            </p>
            <p className="font-semibold text-charcoal">
              We regularly supply:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-charcoal">
              <li>Short doubles (4ft x 6ft) for compact cottage bedrooms</li>
              <li>3ft 6in large singles for extra sleeping comfort</li>
              <li>Zipped and linked mattresses designed to navigate tight winding staircases</li>
              <li>Custom curved or corner corners for bespoke built-in timber framing</li>
            </ul>
          </div>

          <div className="pt-10 border-t border-charcoal/20">
            <p className="font-serif text-3xl md:text-4xl text-charcoal mb-6 leading-snug">
              Ready to discuss your exact measurements?
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              <a 
                href="tel:01132571385" 
                className="font-serif text-3xl font-bold text-terracotta hover:text-charcoal underline underline-offset-8 transition-colors"
              >
                Call 0113 2571385
              </a>
              <span className="text-charcoal/40 hidden sm:inline">&diams;</span>
              <Link 
                to="/contact" 
                className="font-serif italic text-xl text-charcoal hover:text-sage transition-colors underline underline-offset-4"
              >
                Or send us a showroom enquiry &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Narrow Image Column (4 spans, right aligned) */}
        <div className="lg:col-span-4 w-full max-w-xs lg:max-w-none ml-auto">
          <div className="relative aspect-[1/2] w-full overflow-hidden bg-sage/20 shadow-sm">
            <img 
              src={IMAGES.SPECIAL_SIZES_DECORATIVE} 
              alt="Close up decorative mattress corner detailing" 
              className="w-full h-full object-cover filter saturate-[0.9]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10 pointer-events-none" />
          </div>
          <p className="font-mono text-xs text-charcoal/50 mt-3 text-right">
            BESPOKE TAILORING AVAILABLE IN SHOWROOM
          </p>
        </div>

      </div>
    </main>
  );
};
