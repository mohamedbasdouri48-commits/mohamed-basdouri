export default function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="orb w-[500px] h-[500px] bg-cyan-500/20 -top-32 -left-32" style={{ animationDelay: '0s' }} />
      <div className="orb w-[400px] h-[400px] bg-violet-500/15 top-1/4 -right-20" style={{ animationDelay: '-7s' }} />
      <div className="orb w-[300px] h-[300px] bg-amber-500/10 bottom-0 left-1/3" style={{ animationDelay: '-14s' }} />
    </div>
  );
}
