import { IMAGES } from '../constants/images';

export const BestSellers = () => {
  const bestSellers = [
    {
      number: "01",
      name: "The Leeds Visco Heritage 1500",
      description: "Our undisputed best-selling pocket sprung mattress for over a decade. Features 1500 independent pocket springs cased in high-density foam support, topped with a deep layer of natural wool and breathable organic cotton. Firm support with a plush surface feel.",
      price: "Double £349 · King £410"
    },
    {
      number: "02",
      name: "The Bramley Ortho Deluxe",
      description: "Designed for customers who need genuine back support without sacrificing comfort. Uses a 12.5 gauge open coil spring unit reinforced with butterfly edge supports and deep tufted fillings. Extremely hard-wearing and dependable.",
      price: "Double £210 · King £260"
    },
    {
      number: "03",
      name: "The Yorkshire Dream Cloud Memory",
      description: "Combines a 1000 pocket spring core with 50mm of temperature-sensitive Visco elastic foam. Gently moulds to the contours of your shoulders and hips to eliminate pressure points while keeping your spine perfectly aligned.",
      price: "Double £315 · King £380"
    },
    {
      number: "04",
      name: "The Stanningley Guest Supreme",
      description: "The ideal choice for spare rooms, rental properties, or everyday budget-conscious sleepers. A resilient open coil spring system topped with clean polyester comfort layers and a durable damask ticking.",
      price: "Single £125 · Double £169"
    },
    {
      number: "05",
      name: "The Kirkstall Cashmere 2000",
      description: "Our pinnacle luxury specification. 2000 multi-tiered pocket springs upholstered with generous layers of pure cashmere, silk, and lambswool. Hand-side stitched borders ensure the edge never sags.",
      price: "Double £495 · King £585"
    }
  ];

  return (
    <div className="pb-28">
      
      {/* Full-bleed background section header with darkened overlay */}
      <section className="relative w-full py-28 md:py-40 px-6 md:px-12 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.BEST_SELLERS_HEADER} 
            alt="Warm established bedroom showroom" 
            className="w-full h-full object-cover filter saturate-[0.8]"
          />
          <div className="absolute inset-0 bg-charcoal/75 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-left">
          <span className="font-mono text-xs uppercase tracking-widest text-terracotta mb-4 block font-semibold">
            Tried &amp; Tested In Leeds
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl text-offwhite font-normal tracking-tight max-w-4xl leading-[1.05]">
            Showroom Best Sellers.
          </h1>
          <p className="text-offwhite/80 text-lg md:text-xl mt-6 max-w-2xl font-normal leading-relaxed">
            Out of dozens of models on our showroom floor, these five consistently earn the praise of our local customers. No gimmicks, just proven sleep quality.
          </p>
        </div>
      </section>

      {/* Editorial List Layout (No images per product row) */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <div className="divide-y divide-charcoal/20">
          {bestSellers.map((item) => (
            <article 
              key={item.number} 
              className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-baseline"
            >
              {/* Large Number */}
              <div className="md:col-span-2 font-serif text-5xl md:text-6xl text-sage italic font-normal">
                {item.number}
              </div>

              {/* Product Name & Description */}
              <div className="md:col-span-7 space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-normal tracking-tight">
                  {item.name}
                </h2>
                <p className="font-sans text-base text-charcoal/80 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Price & CTA */}
              <div className="md:col-span-3 md:text-right pt-4 md:pt-0 flex flex-col items-start md:items-end justify-between self-stretch">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-charcoal/60 block mb-1">Showroom Price</span>
                  <span className="font-serif text-2xl font-bold text-terracotta">{item.price}</span>
                </div>
                
                <a 
                  href="tel:01132571385" 
                  className="mt-6 font-serif italic text-base text-charcoal hover:text-terracotta underline underline-offset-4 transition-colors"
                >
                  Enquire by phone &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom banner */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-16">
        <div className="bg-charcoal text-offwhite p-8 md:p-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl mb-2">Want to test them in person?</h3>
            <p className="text-offwhite/70 text-sm">We keep all best sellers ready for you to try on our Bramley showroom floor.</p>
          </div>
          <a 
            href="tel:01132571385" 
            className="font-serif text-2xl text-terracotta hover:text-offwhite underline underline-offset-8 transition-colors shrink-0"
          >
            Call 0113 2571385
          </a>
        </div>
      </div>

    </div>
  );
};
