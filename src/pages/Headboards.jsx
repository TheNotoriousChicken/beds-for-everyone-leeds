import { IMAGES } from '../constants/images';

export const Headboards = () => {
  return (
    <main className="py-16 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="mb-16 md:mb-24 max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta block mb-3 font-semibold">
          Handmade Upholstery
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-charcoal tracking-tight text-left mb-6">
          Our Headboards.
        </h1>
        <p className="text-lg md:text-xl text-charcoal/80 leading-relaxed font-normal">
          Every headboard we supply is upholstered in Yorkshire using solid timber struts and deep layers of padding. From classic buttoned wingbacks to sleek fluted profiles, available in over 50 fabric choices.
        </p>
      </div>

      {/* Mosaic-style photo grid with uneven tile sizes */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-10 auto-rows-[auto]">
        {IMAGES.HEADBOARDS.map((item) => (
          <div key={item.id} className={`${item.span} flex flex-col group`}>
            <div className="relative w-full aspect-[4/3] md:h-full min-h-[280px] overflow-hidden bg-sage/15 mb-4">
              <img 
                src={item.url} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter saturate-[0.95]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10 pointer-events-none" />
            </div>
            
            <div className="pt-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-charcoal/15 pb-4">
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-normal group-hover:text-terracotta transition-colors">
                  {item.name}
                </h3>
                <p className="font-sans text-sm text-charcoal/70 mt-1">
                  {item.material}
                </p>
              </div>
              
              <span className="font-mono text-xs uppercase tracking-widest text-sage shrink-0 font-semibold">
                Call for availability
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Fabric swatch note */}
      <div className="mt-24 p-8 bg-charcoal text-offwhite flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h4 className="font-serif text-3xl mb-2">Want to match your bedroom curtains or carpet?</h4>
          <p className="text-offwhite/80 text-sm max-w-xl">
            We hold physical fabric swatch books in our Leeds showroom covering chenilles, velvets, linens, and natural wool weaves. Feel free to borrow swatches to check the lighting in your bedroom.
          </p>
        </div>
        <a 
          href="tel:01132571385" 
          className="font-serif italic text-xl text-terracotta hover:text-offwhite underline underline-offset-8 transition-colors shrink-0"
        >
          Speak to our staff &rarr;
        </a>
      </div>

    </main>
  );
};
