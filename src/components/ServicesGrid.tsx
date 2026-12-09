import { ArrowUpRight, Building2, KeyRound, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type Tone = "photo" | "ink" | "accent" | "paper";

type Service = {
  title: string;
  description: string;
  tags: string[];
  tone: Tone;
  featured?: boolean;
  icon?: LucideIcon;
  image?: string;
  className: string;
};

const services: Service[] = [
  {
    title: "Home cleaning",
    description:
      "Regular or one-off cleans for houses and flats, by a consistent team that learns how you like things done.",
    tags: ["Weekly / fortnightly", "One-off", "Deep clean"],
    tone: "photo",
    featured: true,
    image: "/After/After3.png",
    className: "md:col-span-2 lg:row-span-2 min-h-[400px] lg:min-h-[500px]",
  },
  {
    title: "Holiday lets",
    description: "Fast, reliable turnovers between guests for Airbnb, Booking.com and Vrbo hosts.",
    tags: ["Guest turnovers", "Check-in ready"],
    tone: "accent",
    icon: KeyRound,
    className: "min-h-[240px]",
  },
  {
    title: "End of tenancy",
    description: "Top-to-bottom move-out cleans built around landlord and agent checklists.",
    tags: ["Move in / out", "Ovens", "Carpets"],
    tone: "ink",
    icon: Sparkles,
    className: "min-h-[240px]",
  },
  {
    title: "Commercial",
    description: "Offices, shops and clinics cleaned before or after hours.",
    tags: ["Offices", "Retail", "Healthcare"],
    tone: "paper",
    icon: Building2,
    className: "min-h-[240px]",
  },
  {
    title: "After builders",
    description: "Dust, paint and plaster residue cleared after renovation work.",
    tags: ["Dust removal", "Final detailing"],
    tone: "photo",
    image: "/After/After2.png",
    className: "min-h-[240px]",
  },
];

const trades = [
  "Handyman",
  "Electrician",
  "Plumber",
  "Painter & decorator",
  "Carpenter",
  "Appliance engineer",
  "Window cleaning",
];

const toneStyles: Record<Tone, { card: string; body: string; tag: string; icon: string; arrow: string }> = {
  photo: {
    card: "bg-ink text-white",
    body: "text-white/80",
    tag: "bg-white/15 text-white backdrop-blur",
    icon: "bg-white/15 text-white backdrop-blur",
    arrow: "bg-white text-ink",
  },
  ink: {
    card: "bg-ink text-paper",
    body: "text-paper/65",
    tag: "bg-white/10 text-paper/85",
    icon: "bg-white/10 text-crimson-light",
    arrow: "bg-paper text-ink",
  },
  accent: {
    card: "bg-accent text-white",
    body: "text-white/85",
    tag: "bg-white/15 text-white",
    icon: "bg-white/15 text-white",
    arrow: "bg-white text-accent",
  },
  paper: {
    card: "bg-white text-ink ring-1 ring-line",
    body: "text-ink/60",
    tag: "bg-paper-2 text-ink/70",
    icon: "bg-accent/10 text-accent",
    arrow: "bg-ink text-paper",
  },
};

const ServiceCard = ({ s, index }: { s: Service; index: number }) => {
  const t = toneStyles[s.tone];
  const Icon = s.icon;

  return (
    <Reveal delay={index * 0.06} className={s.className}>
      <a
        href="#contact"
        aria-label={`${s.title}: get a quote`}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7 ${t.card}`}
      >
        {s.image && (
          <>
            <img
              src={s.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
          </>
        )}

        <div className="relative flex items-start justify-between gap-4">
          {s.featured ? (
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
              Most booked
            </span>
          ) : Icon ? (
            <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${t.icon}`}>
              <Icon className="h-6 w-6" />
            </span>
          ) : (
            <span />
          )}
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${t.arrow}`}
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <div className="relative mt-10">
          <h3
            className={`font-display leading-none ${
              s.featured ? "text-[2.75rem] md:text-5xl lg:text-6xl" : "text-[2rem]"
            }`}
          >
            {s.title}
          </h3>
          <p className={`mt-3 max-w-md text-[15px] leading-relaxed ${t.body}`}>{s.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {s.tags.map((tag) => (
              <li key={tag} className={`rounded-full px-3 py-1 text-xs font-semibold ${t.tag}`}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </a>
    </Reveal>
  );
};

const ServicesGrid = () => {
  return (
    <section id="services" className="scroll-mt-20 py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent">Services</p>
            <h2 className="text-balance font-display text-[2.75rem] leading-[0.95] text-ink md:text-6xl">
              A clean for <em>every</em> kind of space.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-lg leading-relaxed text-ink/65">
              One trusted team for homes, workplaces and rentals. Every job is quoted up front.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} index={i} />
          ))}
        </div>

        <Reveal className="mt-4 lg:mt-5">
          <div className="flex flex-col gap-5 rounded-[24px] bg-paper-2 p-6 md:flex-row md:items-center md:justify-between md:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-ink">
                <Wrench className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-2xl leading-tight text-ink">Need a tradesperson too?</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">
                  We also arrange: {trades.join(" · ")}
                </p>
              </div>
            </div>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-accent"
            >
              Ask us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ServicesGrid;
