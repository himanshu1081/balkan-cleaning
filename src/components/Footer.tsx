import balkanLogo from "@/assets/balkan-logo.png";

const columns = [
  {
    title: "Services",
    links: [
      { name: "Home cleaning", href: "#services" },
      { name: "Commercial", href: "#services" },
      { name: "End of tenancy", href: "#services" },
      { name: "After builders", href: "#services" },
      { name: "Holiday lets", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Our work", href: "#results" },
      { name: "How it works", href: "#process" },
      { name: "Reviews", href: "#reviews" },
      { name: "Get a quote", href: "#contact" },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-paper pb-28 pt-14 md:pb-10 md:pt-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-12">
          <div className="col-span-2 md:col-span-5">
            <img
              src={balkanLogo}
              alt="Balkan Cleaning Ltd"
              className="h-24 w-24 rounded-2xl md:h-32 md:w-32"
              loading="lazy"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-ink/60">
              Professional, fully insured cleaning for homes, businesses and holiday
              lets across Greater London.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/45">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <a href={l.href} className="text-ink/75 transition-colors hover:text-accent">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink/45">Contact</p>
            <a
              href="mailto:info@balkancleaning.co.uk"
              className="mt-5 block font-semibold text-ink transition-colors hover:text-accent"
            >
              info@balkancleaning.co.uk
            </a>
            <p className="mt-2 text-ink/60">Greater London, UK</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t md:mt-16 border-line pt-8 text-sm text-ink/50 md:flex-row md:justify-between">
          <p>© {year} Balkan Cleaning Ltd. All rights reserved.</p>
          <a href="#top" className="transition-colors hover:text-ink">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
