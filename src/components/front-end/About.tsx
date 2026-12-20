
import { useEffect, useState } from "react";
import {
  Code2,
  Lightbulb,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

import {
  getProfile,
  type IProfile,
} from "../../services/profile.service";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and reusable code.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Enjoy learning and solving development challenges.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description: "Always exploring modern web technologies.",
  },
];

export default function About() {
  const [profile, setProfile] = useState<IProfile | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        console.error("Profile fetch failed:", error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-background px-5 pt-20 text-foreground sm:px-7.5 lg:px-12 lg:py-20"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[110px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-7 bg-primary" />
            Get To Know Me
            <span className="h-px w-7 bg-primary" />
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            About <span className="text-primary">Me</span>
          </h2>

          <div className="mx-auto mt-6 h-0.75 w-14 rounded-full bg-primary" />
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* About Content */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Who I Am
              </p>
            </div>

            <h3 className="max-w-xl text-2xl font-semibold leading-[1.35] tracking-tight sm:text-3xl md:text-4xl">
              Turning Ideas Into
              <span className="text-primary">
                {" "}Digital Experiences.
              </span>
            </h3>

            <p className="mt-7 text-sm leading-8 text-muted-foreground sm:text-base">
              {profile?.bio ||
                `I'm ${profile?.full_name || "Miraz Hossain"}, a ${
                  profile?.job_title || "Junior Full Stack Developer"
                } passionate about building modern and user-friendly web applications.`}
            </p>

            <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
              My technical interests include React, Next.js, TypeScript,
              Tailwind CSS, Node.js, Express.js and Supabase. I focus on
              writing clean code, improving my skills and creating
              practical solutions to real-world problems.
            </p>

            <p className="mt-5 text-sm leading-8 text-muted-foreground sm:text-base">
              I'm continuously learning and looking forward to contributing
              to a development team where I can grow and build meaningful
              software.
            </p>

            {/* Contact Button */}
            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110 hover:shadow-lg hover:shadow-primary/10"
            >
              Let's Connect
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Highlights */}
          <div className="relative grid gap-5">
            <div className="pointer-events-none absolute -inset-5 rounded-3xl bg-primary/5 blur-3xl" />

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative flex gap-5 rounded-2xl border border-border/50 bg-secondary p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card hover:shadow-xl hover:shadow-background/20 sm:p-7"
                >
                  {/* Icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={25} />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-foreground">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  {/* Number */}
                  <span className="absolute right-6 top-6 text-xs font-medium tracking-widest text-primary/40">
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Accent */}
        <div />
      </div>
    </section>
  );
}
