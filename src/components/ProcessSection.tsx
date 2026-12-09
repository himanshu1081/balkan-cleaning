import { ArrowRight, ClipboardList, MessageSquareText, Sparkles, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

type Step = { icon: LucideIcon; time: string; title: string; body: string };

const steps: Step[] = [
  {
    icon: ClipboardList,
    time: "Takes 2 minutes",
    title: "Tell us about the space",
    body: "Fill in the quote form with the type of clean, the size of the property and when you need us.",
  },
  {
    icon: MessageSquareText,
    time: "Within 24 hours",
    title: "Get a clear, fixed quote",
    body: "We reply with a straightforward price and no obligation. Happy with it? Pick a date that suits you.",
  },
  {
    icon: Sparkles,
    time: "On your chosen day",
    title: "We clean, you relax",
    body: "Our vetted, fully insured team arrives with eco-friendly products and leaves the place spotless.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="scroll-mt-20 py-16 md:py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: heading (sticky on desktop) */}
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              How it works
            </p>
            <h2 className="text-balance font-display text-[2.75rem] leading-[0.95] text-ink md:text-6xl">
              From quote to <em>spotless</em> in three steps.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
              No call centres, no complicated booking systems. Just a quick form and a
              real reply from our team.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent"
            >
              Start with step one
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Right: timeline */}
        <ol className="relative lg:col-span-6 lg:col-start-7">
          <span
            aria-hidden="true"
            className="absolute bottom-10 left-[23px] top-10 w-px bg-gradient-to-b from-accent via-ink/20 to-ink/10 md:left-[27px]"
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const last = i === steps.length - 1;
            return (
              <Reveal
                as="li"
                key={step.title}
                delay={i * 0.1}
                className={`relative flex gap-4 md:gap-7 ${last ? "" : "pb-5 md:pb-8"}`}
              >
                <span
                  className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-xl md:h-14 md:w-14 md:text-2xl ${
                    last ? "bg-accent text-white" : "bg-ink text-paper"
                  }`}
                >
                  {i + 1}
                </span>

                <div className="min-w-0 flex-1 rounded-[24px] bg-white p-5 ring-1 ring-line md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold text-ink/70">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.75rem] leading-tight text-ink md:mt-6 md:text-[2rem]">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/65">{step.body}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
