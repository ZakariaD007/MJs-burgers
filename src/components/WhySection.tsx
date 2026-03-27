import { useEffect, useRef, useState } from "react";
import burgerImage from "@/components/images/burger.png";
import sauceImage from "@/components/images/sauce.png";
import foldImage from "@/components/images/fold.png";

const features = [
  {
    title: "Grilled with Passion",
    description: "Every patty is flame-grilled to perfection using only the finest ingredients.",
    image: burgerImage,
  },
  {
    title: "MJ'NEERD Quality",
    description: "Precision in every layer from the bun to the sauce, nothing is left to chance.",
    image: sauceImage,
  },
  {
    title: "Cape Town Attitude",
    description: "Born in the Mother City, made for those who demand flavour with character.",
    image: foldImage,
  },
];

const WhySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 md:py-28 checker-subtle">
      <div className="container" ref={ref}>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2
            className={`font-climate text-4xl md:text-6xl tracking-wider text-primary mb-6 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Why MJ's?
          </h2>
          <p
            className={`text-muted-foreground text-lg leading-relaxed transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Every burger is <span className="font-bold text-primary">MJ'NEERD TO PERFECTION</span>.
            Built with precision, grilled with passion, and served with Cape Town attitude.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative min-h-[340px] rounded-lg overflow-hidden border border-border shadow-sm transition-all duration-500 hover:shadow-lg hover:border-primary/30 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />

              <div className="relative z-10 flex h-full flex-col justify-end p-6 text-center">
                <h3 className="font-display text-2xl tracking-wider text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/85 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
