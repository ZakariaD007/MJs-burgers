import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const OrderSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleWhatsApp = () => {
    const message = `*MJ's Burgers Order*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Notes:* ${notes || "None"}\n\n_Order for pickup_`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/27616022069?text=${encoded}`, "_blank");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all";

  return (
    <section id="order">
      <div className="checker-divider mb-16" />
      <div className="container" ref={ref}>
        <div className="max-w-lg mx-auto">
          <h2
            className={`font-climate text-4xl md:text-6xl tracking-wider text-primary text-center mb-3 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Order Now
          </h2>
          <p
            className={`text-center text-muted-foreground mb-10 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Place your order via WhatsApp for pickup at our Cape Town location.
          </p>

          <div
            className={`space-y-5 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5 font-body">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5 font-body">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="000 000 0000"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5 font-body">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any special requests..."
                rows={3}
                className={inputClass + " resize-none"}
              />
            </div>

            <Button
              variant="hero"
              size="lg"
              className="w-full gap-3"
              onClick={handleWhatsApp}
              disabled={!name || !phone}
            >
              
              Order via WhatsApp
            </Button>

            <p className="text-center text-sm text-muted-foreground mt-4">
              Orders are for <span className="font-semibold">pickup only</span>
            </p>
          </div>
        </div>
      </div>
      <div className="checker-divider mt-16" />
    </section>
  );
};

export default OrderSection;
