import {
  BookOpen,
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Snowflake,
  Sparkles,
  Target,
  TriangleAlert,
  Wallet,
} from "lucide-react";

const themes = {
  career: {
    background:
      "from-violet-600/[0.24] via-ink-900 to-blue-600/[0.18]",
    orbA: "bg-violet-500/25",
    orbB: "bg-blue-500/20",
  },
  weather: {
    background:
      "from-cyan-500/[0.18] via-ink-900 to-blue-600/[0.2]",
    orbA: "bg-cyan-400/20",
    orbB: "bg-blue-500/20",
  },
  campus: {
    background:
      "from-fuchsia-600/[0.18] via-ink-900 to-violet-600/[0.22]",
    orbA: "bg-fuchsia-500/20",
    orbB: "bg-violet-500/25",
  },
};

function MiniWindow({ title, icon: Icon, children }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#0a0f1d]/90 shadow-2xl shadow-black/50 backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3 py-2">
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
        </div>
        <span className="ml-1 inline-flex items-center gap-1.5 font-mono text-[8px] text-slate-500 sm:text-[9px]">
          <Icon size={10} />
          {title}
        </span>
      </div>
      <div className="p-3.5 sm:p-4">{children}</div>
    </div>
  );
}

const careerSteps = [
  { label: "Discover", icon: Compass },
  { label: "Build skills", icon: BookOpenCheck },
  { label: "Get hired", icon: BriefcaseBusiness },
];

function CareerMockup() {
  return (
    <MiniWindow title="yourcareersathi.app" icon={Compass}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-violet-300/80">
            AI Career Guidance
          </p>
          <p className="mt-1 font-display text-sm font-semibold tracking-tight text-white sm:text-[15px]">
            Your next step, mapped.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-400/20 bg-violet-500/10 px-2 py-1 text-[8px] font-medium text-violet-100">
          <Sparkles size={9} />
          AI
        </span>
      </div>

      <div className="relative mt-5 flex items-start justify-between gap-1">
        <div className="absolute left-5 right-5 top-3.5 h-px bg-gradient-to-r from-violet-400/50 via-blue-400/40 to-emerald-400/30" />
        {careerSteps.map((step, index) => {
          const StepIcon = step.icon;

          return (
            <div
              key={step.label}
              className="relative flex flex-1 flex-col items-center gap-1.5 text-center"
            >
              <span
                className={[
                  "grid h-7 w-7 place-items-center rounded-full border",
                  index === careerSteps.length - 1
                    ? "border-blue-400/30 bg-blue-500/15 text-blue-200"
                    : "border-violet-400/25 bg-violet-500/15 text-violet-200",
                ].join(" ")}
              >
                <StepIcon size={12} />
              </span>
              <span className="text-[9px] font-medium leading-3 text-slate-300">
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
          <p className="flex items-center gap-1.5 text-[9px] font-medium text-slate-200">
            <Target size={10} className="text-violet-300" />
            Skill gap analysis
          </p>
          <p className="mt-1 text-[8px] leading-3.5 text-slate-500">
            Personalized growth roadmap
          </p>
        </div>
        <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
          <p className="flex items-center gap-1.5 text-[9px] font-medium text-slate-200">
            <FileText size={10} className="text-blue-300" />
            Resume insights
          </p>
          <p className="mt-1 text-[8px] leading-3.5 text-slate-500">
            Smarter placement prep
          </p>
        </div>
      </div>
    </MiniWindow>
  );
}

const safetyFeatures = ["SMS Alerts", "Night Shelters", "AI Assistant"];

function WeatherMockup() {
  return (
    <MiniWindow title="thandalert · cold wave response" icon={Snowflake}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-cyan-300/80">
            Cold Wave Emergency Assistance
          </p>
          <p className="mt-1 font-display text-sm font-semibold tracking-tight text-white sm:text-[15px]">
            Alerts that protect people.
          </p>
        </div>
        <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-200">
          <Snowflake size={15} />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-400 ring-2 ring-[#0a0f1d]" />
        </span>
      </div>

      <div className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] p-2.5">
        <p className="flex items-center gap-1.5 text-[9px] font-medium text-amber-200">
          <TriangleAlert size={11} />
          Cold wave alert · Demo preview
        </p>
        <p className="mt-1 text-[8px] leading-3.5 text-slate-400">
          Weather warnings, safety guidance, and nearby shelters in one place.
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {safetyFeatures.map((feature) => (
          <div
            key={feature}
            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-1.5 py-2 text-center text-[8px] font-medium leading-3 text-slate-300"
          >
            {feature}
          </div>
        ))}
      </div>
    </MiniWindow>
  );
}

const campusStats = [
  { label: "Attendance", icon: ClipboardCheck, tone: "text-emerald-300" },
  { label: "Results", icon: BookOpen, tone: "text-blue-300" },
  { label: "Fees", icon: Wallet, tone: "text-amber-300" },
];

function CampusMockup() {
  return (
    <MiniWindow title="campusflow · student dashboard" icon={LayoutDashboard}>
      <div className="flex gap-3">
        <div className="hidden w-7 shrink-0 flex-col items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] py-2 sm:flex">
          <GraduationCap size={12} className="text-violet-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-violet-300/80">
            Student workspace
          </p>
          <p className="mt-1 font-display text-sm font-semibold tracking-tight text-white sm:text-[15px]">
            Everything academic, in one place.
          </p>

          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {campusStats.map((stat) => {
              const StatIcon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-2"
                >
                  <StatIcon size={12} className={stat.tone} />
                  <p className="mt-1 text-[8px] font-medium leading-3 text-slate-300">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between gap-2 text-[9px] text-slate-400">
              <span>Assignments</span>
              <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-1.5 py-0.5 text-[8px] text-violet-200">
                Up to date
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-white/[0.07]" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/[0.05]" />
              <div className="h-1.5 w-2/3 rounded-full bg-white/[0.05]" />
            </div>
          </div>
        </div>
      </div>
    </MiniWindow>
  );
}

const mockups = {
  career: CareerMockup,
  weather: WeatherMockup,
  campus: CampusMockup,
};

export default function ProjectVisual({ variant }) {
  const theme = themes[variant] ?? themes.career;
  const Mockup = mockups[variant] ?? CareerMockup;

  return (
    <div
      aria-hidden="true"
      className={[
        "absolute inset-0 overflow-hidden bg-gradient-to-br",
        theme.background,
      ].join(" ")}
    >
      <div className="grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div
        className={[
          "absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl",
          theme.orbA,
        ].join(" ")}
      />
      <div
        className={[
          "absolute -bottom-24 -left-16 h-56 w-56 rounded-full blur-3xl",
          theme.orbB,
        ].join(" ")}
      />

      <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-7">
        <div className="w-full max-w-[25rem] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <Mockup />
        </div>
      </div>
    </div>
  );
}
