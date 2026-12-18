export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950"
    >
      <div className="absolute left-1/2 top-[-18rem] h-[42rem] w-[52rem] -translate-x-1/2 rounded-full bg-violet-600/[0.11] blur-[140px]" />
      <div className="animate-glow absolute -right-52 top-[30%] h-[34rem] w-[34rem] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      <div className="absolute -left-56 top-[58%] h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/[0.05] blur-[130px]" />
      <div className="grid-pattern absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
