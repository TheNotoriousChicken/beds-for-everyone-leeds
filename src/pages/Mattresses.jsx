import { IMAGES } from '../constants/images';

export const Mattresses = () => {
  const categories = [
    {
      id: "open-coil",
      title: "Open Coil Mattresses",
      subtitle: "Traditional interconnected spring system offering dependable, buoyant support.",
      specs: [
        "13.5 gauge bonnell spring unit",
        "Deep rod edge support for full edge-to-edge sleeping surface",
        "Traditional Belgian damask cover",
        "Turnable two-sided mattress"
      ],
      price: "Double from £155 · King from £195",
      image: IMAGES.MATTRESSES.OPEN_COIL,
      imageSide: "left",
      gridCols: "lg:grid-cols-12",
      imageSpan: "lg:col-span-4",
      textSpan: "lg:col-span-8 lg:pl-12",
    },
    {
      id: "pocket-sprung",
      title: "Pocket Sprung Mattresses",
      subtitle: "Individually wrapped springs that move independently to contour exactly to your body shape.",
      specs: [
        "1000 to 2000 individual pocket springs",
        "Zero partner roll-together motion transfer",
        "Natural wool, cotton & cashmere fillings available",
        "Hand-tufted felt button finish"
      ],
      price: "Double from £249 · King from £310",
      image: IMAGES.MATTRESSES.POCKET_SPRUNG,
      imageSide: "right",
      gridCols: "lg:grid-cols-12",
      imageSpan: "lg:col-span-5 lg:order-2",
      textSpan: "lg:col-span-7 lg:pr-16 lg:order-1",
    },
    {
      id: "memory-foam",
      title: "Memory Foam & Hybrid",
      subtitle: "Visco-elastic density layers paired with pocket springs for targeted pressure relief.",
      specs: [
        "50mm high-density Visco memory foam layer",
        "Responsive pocket spring base support",
        "Breathable micro-quilted stretch knit cover",
        "Hypoallergenic and dust-mite resistant"
      ],
      price: "Double from £289 · King from £360",
      image: IMAGES.MATTRESSES.MEMORY_FOAM,
      imageSide: "left",
      gridCols: "lg:grid-cols-12",
      imageSpan: "lg:col-span-5",
      textSpan: "lg:col-span-7 lg:pl-16",
    },
    {
      id: "orthopaedic",
      title: "Firm Orthopaedic",
      subtitle: "Engineered specifically for back support with reinforced gauge springing and dense fillings.",
      specs: [
        "12.5 gauge extra-firm spring wire",
        "Heavy-duty polyester and reflex foam layers",
        "Firm spinal alignment support rating",
        "Sturdy air vents for continuous airflow"
      ],
      price: "Double from £189 · King from £245",
      image: IMAGES.MATTRESSES.ORTHOPAEDIC,
      imageSide: "right",
      gridCols: "lg:grid-cols-12",
      imageSpan: "lg:col-span-4 lg:order-2",
      textSpan: "lg:col-span-8 lg:pr-12 lg:order-1",
    }
  ];

  return (
    <main className="py-16 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Page Header */}
      <div className="mb-20 md:mb-32 max-w-3xl">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta block mb-3 font-semibold">
          Showroom Collection
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-charcoal tracking-tight text-left mb-6">
          Our Mattresses.
        </h1>
        <p className="text-lg md:text-xl text-charcoal/80 leading-relaxed font-normal">
          We don&apos;t compress our mattresses into cardboard boxes or use bewildering marketing jargon. Below are the four proper construction types we stock and recommend in our Leeds showroom.
        </p>
      </div>

      {/* Product Rows */}
      <div className="space-y-28 md:space-y-40">
        {categories.map((cat) => (
          <section key={cat.id} className="border-t border-charcoal/15 pt-12 md:pt-16">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal mb-10 text-left">
              {cat.title}
            </h2>

            <div className={`grid grid-cols-1 ${cat.gridCols} gap-8 md:gap-12 items-center`}>
              
              {/* Image Column */}
              <div className={`${cat.imageSpan}`}>
                <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-sage/10">
                  <img 
                    src={cat.image} 
                    alt={`Close-up texture of ${cat.title}`} 
                    className="w-full h-full object-cover filter saturate-[0.9]"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10 pointer-events-none" />
                </div>
              </div>

              {/* Text Column */}
              <div className={`${cat.textSpan} flex flex-col justify-center`}>
                <p className="text-lg text-charcoal/90 font-medium mb-6 leading-relaxed">
                  {cat.subtitle}
                </p>

                <div className="mb-8">
                  <span className="font-mono text-xs uppercase tracking-widest text-sage block mb-3 font-semibold">
                    Key Specifications
                  </span>
                  <ul className="space-y-2.5 text-sm md:text-base text-charcoal/80">
                    {cat.specs.map((spec, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-terracotta font-bold">&middot;</span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-charcoal/10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-charcoal/60 uppercase block">Showroom Starting Price</span>
                    <span className="font-serif text-2xl md:text-3xl text-charcoal font-bold">{cat.price}</span>
                  </div>
                  <a 
                    href="tel:01132571385" 
                    className="font-serif italic text-lg text-terracotta hover:text-charcoal transition-colors underline underline-offset-4"
                  >
                    Call showroom for availability &rarr;
                  </a>
                </div>
              </div>

            </div>
          </section>
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-32 p-8 md:p-12 bg-sage/15 border-l-4 border-terracotta max-w-4xl">
        <h3 className="font-serif text-2xl md:text-3xl text-charcoal mb-3">Looking for a custom tension or size?</h3>
        <p className="text-charcoal/80 text-base leading-relaxed">
          Because we work directly with independent Yorkshire bed makers, we can often specify custom spring counts, specific firmness splits, or bespoke dimensions. Call our showroom on <a href="tel:01132571385" className="font-bold underline">0113 2571385</a> to discuss what you need.
        </p>
      </div>

    </main>
  );
};
