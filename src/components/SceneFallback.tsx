/** Lightweight CSS "core" shown while the 3D chunk loads, or if WebGL is unavailable. */
export default function SceneFallback() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center">
      <div className="relative h-44 w-44">
        <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute inset-8 rounded-full border border-cyan-400/40 shadow-[0_0_60px_rgba(6,182,212,0.45)]" />
        <div className="absolute inset-16 rounded-full bg-linear-to-br from-cyan-400/70 via-emerald-400/60 to-amber-400/70 blur-sm" />
      </div>
    </div>
  );
}
