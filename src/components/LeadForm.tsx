import { useState } from "react";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Reveal from "./Reveal";

const serviceTypes = [
  { value: "residential", label: "Home cleaning" },
  { value: "commercial", label: "Commercial cleaning" },
  { value: "end-of-tenancy", label: "End of tenancy" },
  { value: "after-builders", label: "After builders" },
  { value: "holiday-let", label: "Holiday let turnover" },
  { value: "carpet", label: "Carpet & upholstery" },
  { value: "window", label: "Window cleaning" },
  { value: "other", label: "Something else" },
];

const promises = ["Reply within 24 hours", "No obligation", "Fully insured team"];

const field =
  "h-12 w-full rounded-xl border border-line bg-paper px-4 text-[16px] text-ink md:text-[14px] placeholder:text-ink/35 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";
const label = "mb-1.5 block text-sm font-semibold text-ink";

const LeadForm = () => {
  const [service, setService] = useState("");

  return (
    <section id="contact" className="scroll-mt-20 px-2 py-2 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[24px] bg-ink md:rounded-[32px] text-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:gap-14 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
          {/* Left */}
          <Reveal className="lg:col-span-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-crimson-light">
              Free estimate
            </p>
            <h2 className="text-balance font-display text-[2.75rem] leading-[0.95] md:text-6xl">
              Let's get your place <em className="text-crimson-light">spotless.</em>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/65">
              Tell us what you need and we'll come back with a clear, fixed price.
            </p>

            <ul className="mt-8 space-y-3 md:mt-10">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-3 text-paper/85">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent">
                    <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-5 border-t md:mt-12 border-white/10 pt-8">
              <a href="mailto:info@balkancleaning.co.uk" className="group flex items-center gap-4">
                <Mail className="h-5 w-5 text-paper/50" />
                <span className="break-all font-semibold underline decoration-white/20 underline-offset-4 transition-colors group-hover:decoration-crimson-light">
                  info@balkancleaning.co.uk
                </span>
              </a>
              <p className="flex items-center gap-4">
                <MapPin className="h-5 w-5 text-paper/50" />
                <span className="font-semibold">Serving all of Greater London</span>
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form
              action="https://formspree.io/f/xnjvkeeq"
              method="POST"
              className="rounded-[20px] bg-white p-5 text-ink sm:rounded-3xl sm:p-8 lg:p-10"
            >
              <input type="hidden" name="_subject" value="New Cleaning Estimate Request" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>Your name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="John Smith" className={field} />
                </div>
                <div>
                  <label htmlFor="phone" className={label}>
                    Phone <span className="font-normal text-ink/45">(optional)</span>
                  </label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="07…" className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className={label}>Email address</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="john@example.com" className={field} />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>What do you need?</label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger className="h-12 rounded-xl border-line bg-paper px-4 text-[16px] focus:ring-2 md:text-[14px] focus:ring-ink/10 focus:ring-offset-0">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <input type="hidden" name="service" value={service} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={label}>
                    Tell us about the space <span className="font-normal text-ink/45">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="E.g. 2-bed flat in Hackney, end of tenancy on the 14th…"
                    className={`${field} h-auto resize-none py-3`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-crimson-dark"
              >
                Request my free quote
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="mt-4 text-center text-xs text-ink/50">
                No spam, ever. We'll only use your details to send your quote.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
