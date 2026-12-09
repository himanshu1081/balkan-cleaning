import { Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Homeowner, Islington",
    content:
      "Balkan Cleaning transformed my home. The attention to detail is incredible. I've tried many services over the years, but none come close to their professionalism and thoroughness.",
  },
  {
    name: "James Patterson",
    role: "Office Manager, Canary Wharf",
    content:
      "We've been using their commercial cleaning for over a year. Reliable, efficient, and they always leave our office spotless. Highly recommend for any business.",
  },
  {
    name: "Emma Thompson",
    role: "Landlord, Chelsea",
    content:
      "Their end-of-tenancy cleaning is exceptional. Every property handover has been smooth thanks to their meticulous work. Worth every penny.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="scroll-mt-20 bg-paper-2 py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Reviews
          </p>
          <h2 className="text-balance font-display text-[2.75rem] leading-[0.95] text-ink md:text-6xl">
            Kind words from <em>our clients.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:mt-16 md:gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.08}
              className="flex flex-col justify-between rounded-3xl bg-paper p-6 md:p-8 lg:p-10"
            >
              <figure className="flex h-full flex-col">
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-[1.375rem] leading-snug md:text-2xl text-ink">
                  “{t.content}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-lg text-paper">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{t.name}</span>
                    <span className="block text-xs text-ink/55">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
