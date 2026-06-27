import { Link } from 'react-router-dom';
import { IMAGES } from '../constants/images';

export const Hero = () => {
  return (
    <section className="pt-12 pb-24 md:pt-20 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
        
        {/* Left column: 3/5 width */}
        <div className="lg:col-span-3 pr-0 lg:pr-8">
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-charcoal leading-[1.05] mb-8 text-left">
            Forty Years of <br className="hidden sm:inline" />
            <span className="italic">Better Sleep.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-charcoal/80 max-w-xl font-normal leading-relaxed mb-10 text-left">
            An independent showroom in Leeds built on honesty, proper traditional pocket springs, and sensible advice. No online shopping carts, no commissioned salespeople, and no pressure. Just honest beds that stand the test of time.
          </p>

          <div className="flex flex-col items-start gap-8">
            <Link 
              to="/mattresses" 
              className="text-lg sm:text-xl font-serif font-bold text-charcoal underline underline-offset-8 decoration-2 decoration-terracotta hover:text-terracotta transition-colors"
            >
              Explore our mattress range &rarr;
            </Link>

            <div className="pt-6 border-t border-charcoal/15 w-full max-w-md">
              <span className="text-xs font-mono uppercase tracking-widest text-sage block mb-1">Speak directly to our showroom team</span>
              <a 
                href="tel:01132571385" 
                className="font-serif text-3xl sm:text-4xl text-charcoal tracking-tight block hover:text-terracotta transition-colors"
              >
                0113 2571385
              </a>
            </div>
          </div>
        </div>

        {/* Right column: 2/5 width, tall cropped photo */}
        <div className="lg:col-span-2 mt-8 lg:mt-0">
          <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] w-full overflow-hidden bg-sage/20">
            <img 
              src={IMAGES.HOME_HERO} 
              alt="Warm natural bedroom interior showcasing a quality upholstered bed" 
              className="w-full h-full object-cover object-center filter saturate-[0.95]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10 pointer-events-none" />
          </div>
        </div>

      </div>
    </section>
  );
};
