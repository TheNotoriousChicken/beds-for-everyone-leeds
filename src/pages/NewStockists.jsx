import { useState } from 'react';

export const NewStockists = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: 'Boutique Hotel / B&B',
    location: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.businessName || !formData.location) {
      alert("Please enter your business name and location.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="py-20 md:py-36 px-6 md:px-12 max-w-5xl mx-auto">
      
      <div className="mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta block mb-3 font-semibold">
          Commercial &amp; Trade Supply
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-normal text-charcoal tracking-tight text-left mb-6 leading-[1.05]">
          Trade Stockists &amp; Contracts.
        </h1>
        <p className="text-xl md:text-2xl text-charcoal/80 leading-relaxed font-normal max-w-3xl">
          We supply durable, source-7 source-5 contract fire-rated mattresses to boutique guest houses, independent hotels, residential care homes, and local interior designers across West Yorkshire.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start border-t border-charcoal/15 pt-16">
        
        {/* Left copy space: 5 spans */}
        <div className="md:col-span-5 space-y-6 text-sm md:text-base text-charcoal/80 leading-relaxed pr-0 md:pr-6">
          <p>
            Unlike national commercial contract suppliers who demand massive 50-unit minimum order quantities, we work closely with local independent operators who need reliable turn-around on 2 to 10 beds.
          </p>
          <p>
            All our commercial trade mattresses meet strict UK hospitality ignition regulations and feature heavy-duty edge wire reinforcement to withstand rigorous daily guest use.
          </p>
          <div className="pt-6 border-t border-charcoal/10">
            <span className="font-mono text-xs uppercase tracking-widest text-charcoal/60 block mb-1 font-bold">Trade Phone Desk</span>
            <a href="tel:01132571385" className="font-serif text-3xl text-terracotta hover:text-charcoal transition-colors font-bold">
              0113 2571385
            </a>
          </div>
        </div>

        {/* Right form space: 7 spans */}
        <div className="md:col-span-7 bg-charcoal text-offwhite p-8 md:p-12">
          <h2 className="font-serif text-3xl mb-2 text-offwhite">
            Trade Supply Enquiry
          </h2>
          <p className="text-offwhite/70 text-sm mb-8">
            Complete the fields below and our showroom manager will contact you with contract specification pricing.
          </p>

          {submitted ? (
            <div className="py-12 text-center space-y-4 bg-offwhite/5 p-6 border border-offwhite/10">
              <h3 className="font-serif text-2xl text-terracotta">Trade Enquiry Registered</h3>
              <p className="text-offwhite/80 text-sm leading-relaxed">
                Thank you. We have registered <strong className="text-offwhite">{formData.businessName}</strong> in our trade log. We will reach out to discuss your requirements for {formData.location}.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ businessName: '', businessType: 'Boutique Hotel / B&B', location: '', message: '' }); }}
                className="mt-4 text-xs font-mono uppercase tracking-widest text-sage underline hover:text-offwhite"
              >
                Submit another trade enquiry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label htmlFor="businessName" className="block text-xs font-mono uppercase tracking-widest text-offwhite/80 mb-2 font-semibold">
                  Business / Establishment Name *
                </label>
                <input
                  id="businessName"
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="e.g. The Dales Guest House"
                  className="w-full px-4 py-3 bg-offwhite/10 border border-offwhite/20 text-offwhite text-sm focus:outline-none focus:border-terracotta transition-colors placeholder:text-offwhite/40"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="businessType" className="block text-xs font-mono uppercase tracking-widest text-offwhite/80 mb-2 font-semibold">
                    Establishment Type
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-charcoal border border-offwhite/20 text-offwhite text-sm focus:outline-none focus:border-terracotta transition-colors"
                  >
                    <option value="Boutique Hotel / B&B">Boutique Hotel / B&amp;B</option>
                    <option value="Landlord / Letting Agency">Landlord / Letting Agency</option>
                    <option value="Residential Care Home">Residential Care Home</option>
                    <option value="Interior Designer">Interior Designer</option>
                    <option value="Other Commercial">Other Commercial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-xs font-mono uppercase tracking-widest text-offwhite/80 mb-2 font-semibold">
                    Town / Postcode *
                  </label>
                  <input
                    id="location"
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Leeds LS1"
                    className="w-full px-4 py-3 bg-offwhite/10 border border-offwhite/20 text-offwhite text-sm focus:outline-none focus:border-terracotta transition-colors placeholder:text-offwhite/40"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-offwhite/80 mb-2 font-semibold">
                  Estimated Bed Quantity &amp; Requirements
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us how many rooms, size requirements, or timeframe..."
                  className="w-full px-4 py-3 bg-offwhite/10 border border-offwhite/20 text-offwhite text-sm focus:outline-none focus:border-terracotta transition-colors resize-none placeholder:text-offwhite/40"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-4 bg-terracotta text-offwhite font-serif text-lg tracking-wide hover:bg-sage transition-colors cursor-pointer font-bold"
                >
                  Submit Trade Enquiry &rarr;
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </main>
  );
};
