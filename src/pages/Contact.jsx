import { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.phone) {
      alert("Please provide at least your name and telephone number so our showroom team can call you back.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="py-16 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
      
      <div className="mb-16">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta block mb-3 font-semibold">
          Get In Touch
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-normal text-charcoal tracking-tight text-left">
          Visit or Call Us.
        </h1>
      </div>

      {/* Two-column unequal split (65/35 -> 8 spans vs 4 spans in 12-grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start border-t border-charcoal/15 pt-16">
        
        {/* Left Column (65% width approx -> 7 or 8 spans) */}
        <div className="lg:col-span-7 space-y-12 pr-0 lg:pr-8">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-4">
              Showroom Location
            </h2>
            <p className="text-lg text-charcoal/80 leading-relaxed font-normal">
              123 Stanningley Road, Bramley, Leeds, LS13 3AD
            </p>
            <p className="text-sm text-charcoal/60 mt-1">
              Convenient road parking available directly outside the showroom.
            </p>
          </div>

          <div className="pt-8 border-t border-charcoal/10">
            <h3 className="font-serif text-2xl text-charcoal mb-3">
              Direct Telephone
            </h3>
            <a 
              href="tel:01132571385" 
              className="font-serif text-4xl sm:text-5xl text-terracotta hover:text-charcoal transition-colors tracking-tight font-bold block"
            >
              0113 2571385
            </a>
            <p className="text-xs text-charcoal/60 font-mono mt-2">
              NO AUTOMATED CALL TREES &middot; SPEAKS DIRECTLY TO OUR LEEDS STAFF
            </p>
          </div>

          <div className="pt-8 border-t border-charcoal/10">
            <h3 className="font-serif text-2xl text-charcoal mb-4">
              Opening Hours
            </h3>
            <div className="space-y-2 text-charcoal/80 max-w-sm text-sm md:text-base font-sans">
              <div className="flex justify-between py-1 border-b border-charcoal/5">
                <span className="font-medium">Monday &ndash; Friday</span>
                <span>9:30 AM &ndash; 5:00 PM</span>
              </div>
              <div className="flex justify-between py-1 border-b border-charcoal/5">
                <span className="font-medium">Saturday</span>
                <span>9:30 AM &ndash; 5:00 PM</span>
              </div>
              <div className="flex justify-between py-1 text-charcoal/50">
                <span>Sunday</span>
                <span>Closed for family rest</span>
              </div>
            </div>
          </div>

          {/* Fraud Reminder Box */}
          <div className="p-6 md:p-8 bg-terracotta text-offwhite space-y-2 mt-8">
            <span className="font-mono text-xs uppercase tracking-widest font-bold block text-offwhite/90">
              Important Customer Notice
            </span>
            <p className="font-serif text-xl sm:text-2xl leading-snug">
              We do not sell online, on Facebook Marketplace, or via WhatsApp.
            </p>
            <p className="text-xs sm:text-sm text-offwhite/85 pt-1">
              If someone claims to represent Beds For Everyone Leeds or Visco Mattress online asking for digital payments, it is a fraudulent scam. Always call our landline 0113 2571385 or visit our physical showroom.
            </p>
          </div>
        </div>

        {/* Right Column (35% width approx -> 5 spans): Controlled React Form WITHOUT form tags */}
        <div className="lg:col-span-5 bg-sage/15 p-8 md:p-10 border-t-4 border-sage">
          <div className="mb-8 border-b border-charcoal/15 pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-charcoal font-bold block mb-2">
              Send A Message
            </span>
            <p className="font-serif text-2xl text-charcoal italic">
              For enquiries only. We do not take orders online.
            </p>
          </div>

          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <h3 className="font-serif text-3xl text-charcoal">Enquiry Received</h3>
              <p className="text-charcoal/80 text-sm leading-relaxed">
                Thank you, {formData.name}. One of our showroom staff will call you back on <strong className="text-charcoal">{formData.phone}</strong> during normal working hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ name: '', phone: '', message: '' }); }}
                className="mt-6 text-xs font-mono uppercase tracking-widest text-terracotta underline hover:text-charcoal"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-charcoal mb-2 font-semibold">
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. David & Sarah"
                  className="w-full px-4 py-3 bg-offwhite border border-charcoal/20 text-charcoal text-sm focus:outline-none focus:border-terracotta transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-widest text-charcoal mb-2 font-semibold">
                  Telephone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. 07700 900077 or 0113..."
                  className="w-full px-4 py-3 bg-offwhite border border-charcoal/20 text-charcoal text-sm focus:outline-none focus:border-terracotta transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-charcoal mb-2 font-semibold">
                  What are you looking for?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your bed frame size, mattress preferences, or headboard dimensions..."
                  className="w-full px-4 py-3 bg-offwhite border border-charcoal/20 text-charcoal text-sm focus:outline-none focus:border-terracotta transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full py-4 bg-charcoal text-offwhite font-serif text-lg tracking-wide hover:bg-terracotta transition-colors cursor-pointer"
                >
                  Request Showroom Callback &rarr;
                </button>
              </div>
              
              <p className="text-[11px] text-charcoal/60 text-center font-sans">
                We respect your privacy. We never share your telephone number or send promotional spam.
              </p>
            </div>
          )}
        </div>

      </div>

    </main>
  );
};
