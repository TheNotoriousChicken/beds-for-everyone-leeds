export const ClearanceCallout = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 my-6">
      <div className="md:ml-auto max-w-xl bg-sage/15 border-l-4 border-sage p-6 md:p-8 text-left">
        <span className="font-mono text-xs uppercase tracking-widest text-charcoal/60 block mb-2 font-bold">
          Showroom Floor Notice
        </span>
        <p className="font-serif text-2xl md:text-3xl text-charcoal leading-snug">
          Currently clearing: <br className="sm:hidden" />
          <span className="font-semibold text-terracotta">Open Coil Mattress £149</span> &middot; <span className="font-semibold">1000 Pocket Sprung £199</span> &middot; <span className="italic text-sm font-sans block mt-2 text-charcoal/70">While stocks last in showroom.</span>
        </p>
      </div>
    </div>
  );
};
