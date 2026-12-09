import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import Reveal from "./Reveal";

const comparisons = [
  { id: "kitchen", label: "Kitchen", before: "/Before/Before1.png", after: "/After/After1.png" },
  { id: "bathroom", label: "Bathroom", before: "/Before/Before2.png", after: "/After/After2.png" },
  { id: "living", label: "Living room", before: "/Before/Before3.png", after: "/After/After3.png" },
];

const BeforeAfterSection = () => {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const item = comparisons[active];

  return (
    <section id="results" className="scroll-mt-20 bg-ink-soft py-16 text-paper md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-crimson-light">
              Our work
            </p>
            <h2 className="text-balance font-display text-[2.75rem] leading-[0.95] md:text-6xl">
              Same room. <em className="text-paper/60">Different day.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="w-full md:w-auto">
            <div role="tablist" aria-label="Choose a room" className="flex w-full rounded-full bg-white/[0.07] p-1 md:inline-flex md:w-auto">
              {comparisons.map((c, i) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => {
                    setActive(i);
                    setPos(50);
                  }}
                  className={`flex-1 whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold transition-colors sm:px-5 md:flex-none ${
                    i === active ? "bg-paper text-ink" : "text-paper/70 hover:text-paper"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8 md:mt-12">
          <div className="relative aspect-[4/5] select-none overflow-hidden touch-pan-y rounded-[20px] bg-black md:rounded-[28px] sm:aspect-auto sm:h-[min(580px,68vh)]">
            <img
              src={item.before}
              alt={`${item.label} before cleaning`}
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <img
              src={item.after}
              alt={`${item.label} after cleaning`}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
              draggable={false}
            />

            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 md:left-5 md:top-5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur">
              Before
            </span>
            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-accent md:right-5 md:top-5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              After
            </span>

            {/* Divider + handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </div>

            {/* Accessible control covering the whole image */}
            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={`Drag to compare the ${item.label.toLowerCase()} before and after`}
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-4 text-center text-sm text-paper/50">Drag the handle to compare</p>
        </Reveal>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
