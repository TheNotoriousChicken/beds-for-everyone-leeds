import { Link } from 'react-router-dom';

export const CategoryNav = () => {
  const categories = [
    {
      title: "Best Sellers",
      path: "/best-sellers",
      subtitle: "Our most reliable, tried-and-tested showroom models",
      span: "md:col-span-7",
    },
    {
      title: "Mattresses",
      path: "/mattresses",
      subtitle: "Open coil, pocket sprung, memory foam & orthopaedic",
      span: "md:col-span-5",
    },
    {
      title: "Headboards",
      path: "/headboards",
      subtitle: "Deep buttoned, fluted & upholstered finishes",
      span: "md:col-span-5",
    },
    {
      title: "Special Sizes",
      path: "/special-sizes",
      subtitle: "Custom cuts, antique frames & narrow staircases",
      span: "md:col-span-7",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <div className="mb-14">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta font-semibold block mb-2">
          Explore Our Showroom
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-normal text-left">
          What We Do Best.
        </h2>
      </div>

      {/* Uneven 2-column layout (7/5 and 5/7 grid spans) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-12 md:gap-y-16">
        {categories.map((cat) => (
          <div key={cat.path} className={`${cat.span} flex flex-col justify-end items-start`}>
            <Link
              to={cat.path}
              className="group block w-full pb-6 border-b border-charcoal/20 hover:border-terracotta transition-colors duration-300"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl text-charcoal group-hover:text-terracotta transition-colors font-normal tracking-tight">
                  {cat.title}
                </h3>
                <span className="font-serif italic text-2xl text-sage group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
              </div>
              <p className="font-sans text-sm md:text-base text-charcoal/70 mt-3 font-normal">
                {cat.subtitle}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};
