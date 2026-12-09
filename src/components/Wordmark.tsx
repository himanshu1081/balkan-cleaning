type WordmarkProps = { tone?: "ink" | "paper" };

const Wordmark = ({ tone = "ink" }: WordmarkProps) => {
  const main = tone === "ink" ? "text-ink" : "text-paper";
  const sub = tone === "ink" ? "text-ink/55" : "text-paper/60";
  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-display text-[1.75rem] tracking-tight ${main}`}>
        Balkan<span className="text-accent">.</span>
      </span>
      <span className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.28em] ${sub}`}>
        Cleaning Ltd
      </span>
    </span>
  );
};

export default Wordmark;
