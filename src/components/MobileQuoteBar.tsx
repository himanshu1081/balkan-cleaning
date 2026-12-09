import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/** Phone-only sticky CTA: shows after the hero, hides while the quote form is on screen. */
const MobileQuoteBar = () => {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const io = contact
      ? new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
          threshold: 0.05,
        })
      : null;
    if (contact && io) io.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-all duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!show}
    >
      <a
        href="#contact"
        tabIndex={show ? 0 : -1}
        className="flex items-center justify-between rounded-full bg-ink py-2 pl-6 pr-2 text-paper shadow-[0_12px_40px_-10px_rgba(0,0,0,0.5)]"
      >
        <span className="truncate pr-3 text-sm font-semibold">
          Free quote <span className="hidden min-[360px]:inline">in 24 hours</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white">
          Get quote
          <ArrowRight className="h-4 w-4" />
        </span>
      </a>
    </div>
  );
};

export default MobileQuoteBar;
