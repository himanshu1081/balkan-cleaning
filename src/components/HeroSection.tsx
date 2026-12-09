import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, UserCheck, Leaf, KeyRound } from "lucide-react";
import heroImage from "@/assets/Screenshot 2026-02-03 215505.avif";
import heroVideo from "@/assets/Professional_Cleaning_Video_Generation.webm";

const trust = [
  { icon: ShieldCheck, label: "Fully insured" },
  { icon: UserCheck, label: "Background-checked staff" },
  { icon: Leaf, label: "Eco-friendly products" },
];

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState >= 2) setVideoReady(true);
    const onReady = () => setVideoReady(true);
    video.addEventListener("loadeddata", onReady);
    return () => video.removeEventListener("loadeddata", onReady);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-24 md:pt-28 lg:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24">
        {/* Copy */}
        <div className="lg:col-span-6">
          <motion.h1
            {...rise(0)}
            className="text-balance font-display text-[clamp(2.75rem,8vw,6.75rem)] leading-[0.92] text-ink"
          >
            London homes, <em className="text-accent">properly</em> clean.
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ink/65"
          >
            Home, office, end-of-tenancy and holiday-let cleaning by a vetted, fully
            insured team. Tell us about the space and we'll send a free quote within
            24&nbsp;hours.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_hsl(357_74%_50%/0.7)] transition-colors hover:bg-crimson-dark"
            >
              Get a free quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#results"
              className="self-center text-base font-semibold text-ink underline sm:self-auto decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-accent"
            >
              See before &amp; after
            </a>
          </motion.div>

          <motion.ul
            {...rise(0.32)}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t md:mt-12 border-line pt-6"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink/70">
                <Icon className="h-4 w-4 text-accent" strokeWidth={2.25} />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper-2 sm:aspect-[5/4] lg:aspect-auto lg:h-[min(640px,calc(100vh-9rem))]">
            <img
              src={heroImage}
              fetchPriority="high"
              alt="Two Balkan Cleaning staff vacuuming a bright London living room"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <video
              ref={videoRef}
              src={heroVideo}
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] sm:left-auto sm:right-6 sm:w-[300px] lg:-left-8 lg:right-auto">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <KeyRound className="h-5 w-5 text-accent" />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink">Holiday lets covered</span>
              <span className="block text-xs text-ink/60">
                Airbnb, Booking.com &amp; Vrbo turnovers
              </span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
