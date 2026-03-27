import { useEffect, useRef, useState } from "react";

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="relative w-full py-20 md:py-28 checker-subtle overflow-hidden">
      <div className="container" ref={ref}>
        <h2
          className={`font-climate text-4xl md:text-6xl tracking-wider text-primary text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          Find Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Info */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-2 mb-6">
              <h3 className="font-display text-xl tracking-wider">Address</h3>
              <p className="text-muted-foreground">59 Campground Rd, Rondebosch, Cape Town, 7700<br />Western Cape, South Africa</p>
            </div>

            <div className="space-y-2 mb-6">
              <h3 className="font-display text-xl tracking-wider">Trading Hours</h3>
              <p className="text-muted-foreground">
                Mon – Fri: 11:00 – 21:00<br />
                Sat – Sun: 10:00 – 22:00
              </p>
            </div>

            <div className="space-y-2 mb-6">
              <h3 className="font-display text-xl tracking-wider">Phone</h3>
              <p className="text-muted-foreground">061 602 2069</p>
            </div>

          </div>

          {/* Map */}
          <div
            className={`rounded-lg overflow-hidden shadow-md border border-border h-[300px] md:h-full min-h-[300px] transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <iframe
              src="https://www.google.com/maps?q=MJ%27s%20Burgers%2C%2059%20Campground%20Rd%2C%20Rondebosch%2C%20Cape%20Town%2C%207700&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MJ's Burgers Location"
            />
          </div>
        </div>
        <div className="mt-6 text-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=MJ%27s+Burgers%2C+59+Campground+Rd%2C+Rondebosch%2C+Cape+Town%2C+7700"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
