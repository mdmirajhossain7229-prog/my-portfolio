import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe2,
  Terminal,
  Activity,
  FileText,
} from "lucide-react";

import { getProfile, type IProfile } from "../../services/profile.service";
import { getProjectsCount } from "../../services/projects.service";
import { getSkillsCount } from "../../services/skills.service";

const PROFILE_CACHE_KEY = "portfolio_profile_cache";

const getCachedProfile = (): IProfile | null => {
  try {
    const cachedProfile = localStorage.getItem(PROFILE_CACHE_KEY);
    return cachedProfile ? (JSON.parse(cachedProfile) as IProfile) : null;
  } catch {
    return null;
  }
};

export default function Hero() {
  const [profile, setProfile] = useState<IProfile | null>(getCachedProfile);

  const [heroStats, setHeroStats] = useState({
    projects: 0,
    skills: 0,
  });

  // Typewriter Effect
  const jobTitle = profile?.job_title || "Full Stack Developer";

  const [displayedTitle, setDisplayedTitle] = useState("");

  useEffect(() => {
    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const typeText = () => {
      if (index <= jobTitle.length) {
        setDisplayedTitle(jobTitle.slice(0, index));
        index++;

        timeout = setTimeout(typeText, 110);
      } else {
        timeout = setTimeout(eraseText, 1500);
      }
    };

    const eraseText = () => {
      if (index >= 0) {
        setDisplayedTitle(jobTitle.slice(0, index));
        index--;

        timeout = setTimeout(eraseText, 55);
      } else {
        timeout = setTimeout(() => {
          index = 0;
          typeText();
        }, 400);
      }
    };

    typeText();

    return () => clearTimeout(timeout);
  }, [jobTitle]);

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const profileData = await getProfile();
        setProfile(profileData);

        try {
          localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(profileData));
        } catch (cacheError) {
          console.error("Profile cache update failed:", cacheError);
        }
      } catch (error) {
        console.error("Profile fetch failed:", error);
      }

      try {
        const [projectsCount, skillsCount] = await Promise.all([
          getProjectsCount(),
          getSkillsCount(),
        ]);

        setHeroStats({
          projects: projectsCount,
          skills: skillsCount,
        });
      } catch (error) {
        console.error("Hero stats fetch failed:", error);
      }
    };

    fetchHeroData();
  }, []);

  const experience = profile?.years_experience?.trim() || "0";

  const experienceDisplay = /\d$/.test(experience)
    ? `${experience}+`
    : experience;

  const stats = [
    {
      value: experienceDisplay,
      label: "YRS EXP",
      sub: "Production Ready",
    },
    {
      value: `${heroStats.projects}+`,
      label: "PROJECTS",
      sub: "Scaled Systems",
    },
    {
      value: `${heroStats.skills}+`,
      label: "SKILLS",
      sub: "Core Tech Stack",
    },
  ];

  const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Supabase",
  ];

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-transparent font-sans text-foreground"
    >
      {/* Hero Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-primary/[0.025] blur-[140px] dark:bg-card/40" />

        <div className="absolute right-[5%] top-[18%] h-[520px] w-[520px] rounded-full bg-primary/[0.035] blur-[130px] dark:bg-primary/[0.06]" />

        <div className="absolute inset-0 bg-[linear-gradient(color-mix(in_srgb,var(--primary)_2%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--primary)_2%,transparent)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] dark:bg-[linear-gradient(color-mix(in_srgb,var(--primary)_3%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--primary)_3%,transparent)_1px,transparent_1px)]" />

        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/40 dark:via-transparent dark:to-background/50" />
      </div>

      {/* Main Container */}
      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 py-20 sm:px-7.5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-12 lg:py-25">
        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col justify-center">
          {/* Developer Badge */}
          <div className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-primary/20 bg-card/90 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-primary/25 dark:bg-secondary/80 dark:shadow-none">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>

            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground sm:text-[11px]">
              // {profile?.job_title || "Full Stack Developer"}
            </span>
          </div>

          {/* Main Heading */}
          <div className="space-y-1">
            <h1 className="max-w-[760px] break-words text-[clamp(2.65rem,6.2vw,5.8rem)] font-bold uppercase leading-[0.93] tracking-[-0.04em] text-foreground">
              {profile?.full_name || "Miraz Hossain"}
              <span className="text-primary">.</span>
            </h1>

            <p className="flex min-h-[2rem] items-center pt-2 text-lg font-medium tracking-tight text-primary drop-shadow-none dark:drop-shadow-[0_0_24px_color-mix(in_srgb,var(--primary)_28%,transparent)] sm:min-h-[2.25rem] sm:text-xl">
              <span>{displayedTitle}</span>
              <span className="ml-0.5 inline-block h-[1.15em] w-[2px] animate-pulse bg-primary" />
            </p>
          </div>

          {/* Description */}
          <p className="mt-6 max-w-[540px] text-sm leading-7 text-muted-foreground sm:text-[15px]">
            {profile?.bio ||
              "I design, build, and scale modern web applications and distributed architectures. Turning complex ideas into clean, high-performance digital experiences."}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md shadow-primary/10 transition-all duration-300 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg hover:shadow-primary/15 dark:shadow-[0_0_25px_color-mix(in_srgb,var(--primary)_28%,transparent)] dark:hover:shadow-[0_0_35px_color-mix(in_srgb,var(--primary)_40%,transparent)]"
            >
              Get in Touch
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {/* View CV Button */}
            {profile?.cv_url && (
              <a
                href={profile.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View CV"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-lg hover:shadow-primary/30 active:translate-y-0"
              >
                <FileText
                  size={15}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                View CV
              </a>
            )}

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 font-mono text-xs font-medium text-foreground shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-secondary hover:text-primary dark:bg-card/90 dark:shadow-none"
            >
              <Terminal size={13} className="text-primary" />
              View My Work
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-10 grid max-w-[540px] grid-cols-3 gap-2.5 sm:gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-xl border border-border bg-card px-2.5 py-4 shadow-sm transition-all duration-300 hover:border-primary/40 hover:bg-secondary hover:shadow-md dark:bg-card/65 dark:shadow-none dark:hover:bg-secondary/70 sm:px-4"
              >
                <div className="absolute left-0 top-3 h-7 w-[2px] rounded-r bg-primary opacity-80" />

                <p className="break-words pl-2 text-xl font-bold tracking-tight text-primary sm:text-[26px]">
                  {stat.value}
                </p>

                <p className="mt-1 pl-2 font-mono text-[9px] font-semibold uppercase tracking-[0.06em] text-foreground sm:text-[10px] sm:tracking-[0.08em]">
                  {stat.label}
                </p>

                <p className="mt-0.5 pl-2 text-[9px] text-muted-foreground sm:text-[10px]">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="mt-8 flex max-w-[580px] flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Stack //
            </span>

            {technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: ORBITAL VISUAL */}
        <div className="relative mx-auto mt-6 flex aspect-square w-full max-w-[500px] items-center justify-center lg:mt-0 lg:max-w-[540px]">
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-primary/[0.045] blur-[80px] dark:bg-primary/[0.1]" />

          <div className="pointer-events-none absolute inset-0 rounded-full border border-primary/[0.12] dark:border-primary/10" />
          <div className="pointer-events-none absolute inset-[8%] rounded-full border border-dashed border-primary/15 dark:border-primary/20" />
          <div className="pointer-events-none absolute inset-[17%] rounded-full border border-primary/15 dark:border-primary/25" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rotate-[-22deg] rounded-full border border-primary/15 dark:border-primary/20" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[94%] -translate-x-1/2 -translate-y-1/2 rotate-[32deg] rounded-[50%] border border-primary/15 dark:border-primary/25" />

          <span className="absolute left-1/2 top-[7.5%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_10px_color-mix(in_srgb,var(--primary)_35%,transparent)] dark:shadow-[0_0_16px_var(--primary)]" />

          <span className="absolute right-[8%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_color-mix(in_srgb,var(--primary)_35%,transparent)] dark:shadow-[0_0_14px_var(--primary)]" />

          <span className="absolute bottom-[7.5%] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_10px_color-mix(in_srgb,var(--primary)_35%,transparent)] dark:shadow-[0_0_16px_var(--primary)]" />

          <span className="absolute left-[8%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_color-mix(in_srgb,var(--primary)_35%,transparent)] dark:shadow-[0_0_14px_var(--primary)]" />

          {/* Central Profile Image */}
          <div className="relative z-10 h-[66%] w-[66%] overflow-hidden rounded-full border-2 border-primary/30 bg-card p-1.5 shadow-[0_8px_40px_color-mix(in_srgb,var(--primary)_10%,transparent)] dark:border-primary/35 dark:bg-secondary dark:shadow-[0_0_80px_color-mix(in_srgb,var(--primary)_18%,transparent)]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-secondary dark:bg-sidebar">
              <img
                src={profile?.avatar_url || "/profile.png"}
                alt={`${profile?.full_name || "Miraz Hossain"} - ${profile?.job_title || "Developer"}`}
                width={460}
                height={520}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-primary/[0.04] dark:from-background/70 dark:to-primary/10" />
            </div>
          </div>

          {/* Floating IDE Card */}
          <div className="absolute -left-2 top-[12%] z-20 hidden w-[190px] rounded-xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-xl dark:bg-sidebar/90 dark:shadow-2xl sm:block">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-destructive/70" />
              <span className="h-2 w-2 rounded-full bg-accent/70" />
              <span className="h-2 w-2 rounded-full bg-primary/80" />

              <span className="ml-auto font-mono text-[9px] text-muted-foreground">
                system.ts
              </span>
            </div>

            <div className="space-y-1 font-mono text-[9px] leading-relaxed text-muted-foreground">
              <p>
                <span className="text-primary">const</span> status ={" "}
                <span className="text-foreground">'online'</span>;
              </p>

              <p>
                <span className="text-primary">export</span> default{" "}
                <span className="text-foreground">build()</span>;
              </p>
            </div>
          </div>

          {/* Performance Card */}
          <div className="absolute -right-2 top-[18%] z-20 hidden rounded-xl border border-border bg-card/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xl dark:bg-card/85 dark:shadow-2xl sm:block">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <Activity size={12} className="text-primary" />
              <span>Performance</span>
            </div>

            <div className="mt-1 flex items-end gap-2">
              <span className="font-mono text-sm font-bold text-foreground">
                99.9%
              </span>

              <svg
                className="h-4 w-12 text-primary"
                viewBox="0 0 60 20"
                fill="none"
              >
                <path
                  d="M0 16 L12 12 L24 14 L36 6 L48 9 L60 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Clean Code Badge */}
          <div className="absolute bottom-[26%] left-0 z-20 hidden rounded-lg border border-border bg-card/95 px-3 py-2 shadow-lg backdrop-blur-xl dark:bg-sidebar/90 dark:shadow-xl sm:flex sm:items-center sm:gap-2">
            <Code2 size={13} className="text-primary" />

            <span className="font-mono text-[10px] text-foreground">
              Clean Code
            </span>
          </div>

          {/* Experience Card */}
          <div className="absolute bottom-[18%] right-[2%] z-20 hidden rounded-lg border border-border bg-card/95 px-3.5 py-2 shadow-lg backdrop-blur-xl dark:bg-card/90 dark:shadow-xl sm:block">
            <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Experience
            </p>

            <p className="font-mono text-xs font-bold text-primary">
              {experienceDisplay} Active
            </p>
          </div>

          {/* Availability Status */}
          <div className="absolute bottom-[0%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-primary/20 bg-card px-4 py-2 shadow-md backdrop-blur-xl dark:border-primary/25 dark:bg-sidebar/95 dark:shadow-2xl">
            <Globe2 size={13} className="text-primary" />

            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-foreground">
              Available For Opportunities
            </span>
          </div>

          {/* Technical Marker */}
          <div className="absolute right-[18%] top-[5%] z-20 hidden items-center gap-1.5 text-primary/70 dark:text-primary/60 sm:flex">
            <Cpu size={13} />

            <span className="font-mono text-[9px] uppercase tracking-[0.2em]">
              SYS // V2.0
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 rounded-full border border-border bg-card p-2.5 text-primary shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground dark:bg-sidebar dark:shadow-none lg:block"
      >
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
