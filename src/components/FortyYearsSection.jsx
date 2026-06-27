import { IMAGES } from '../constants/images';

export const FortyYearsSection = () => {
  return (
    <section className="bg-charcoal text-offwhite my-20 w-full overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch min-h-[500px]">
        
        {/* Left column: ~40% width (4 spans out of 10), image bleeding from left edge */}
        <div className="lg:col-span-4 relative min-h-[300px] lg:min-h-full">
          <img 
            src={IMAGES.HOME_40_YEARS} 
            alt="Warm established bedroom interior" 
            className="w-full h-full object-cover filter saturate-[0.9]"
          />
          <div className="absolute inset-0 bg-charcoal/20 lg:hidden pointer-events-none" />
        </div>

        {/* Right column: ~60% width (6 spans out of 10), lots of vertical space */}
        <div className="lg:col-span-6 py-20 md:py-32 px-8 md:px-16 lg:px-24 flex flex-col justify-center">
          <span className="font-mono text-xs uppercase tracking-widest text-sage mb-6 block font-semibold">
            Established 1980 &middot; Bramley, Leeds
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.2] text-left text-offwhite max-w-2xl">
            Since the 1980s, we&apos;ve been helping Leeds sleep better. <br className="hidden md:inline" />
            <span className="text-offwhite/80 italic">Not with algorithms or next-day delivery promises</span> — with people who actually know beds.
          </h2>
          <div className="mt-12 pt-8 border-t border-offwhite/15 max-w-lg">
            <p className="text-sm font-sans text-offwhite/70 leading-relaxed">
              When you walk into our showroom on Stanningley Road, you won&apos;t find tablet kiosks or slick sales pitches. You&apos;ll find honest advice, quality Yorkshire-built pocket springs, and sensible pricing every day of the week.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
