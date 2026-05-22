export default function Marquee({ items, speed = 40 }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[var(--border)] py-4 bg-[var(--bg-elevated)]/50">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="mx-8 text-sm font-medium text-[var(--text-subtle)] whitespace-nowrap flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
