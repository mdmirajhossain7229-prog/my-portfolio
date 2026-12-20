
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
  Code2,
} from "lucide-react";

import {
  getExperiences,
  type IExperience,
} from "../../services/experiences.service";

const iconMap = {
  Code2,
  GraduationCap,
  BriefcaseBusiness,
};

export default function Experience() {
  const [experiences, setExperiences] = useState<IExperience[]>([]);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const data = await getExperiences();
        setExperiences(data);
      } catch (error) {
        console.error("Experience fetch failed:", error);
      }
    };

    fetchExperiences();
  }, []);

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-background px-5 py-25 text-foreground sm:px-8 lg:px-12"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/[0.05] blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-primary/[0.04] blur-[110px]" />

      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-7 bg-primary" />
            My Journey
            <span className="h-px w-7 bg-primary" />
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Experience &{" "}
            <span className="text-primary">Learning</span>
          </h2>

          <div className="mx-auto mt-6 h-0.75 w-14 rounded-full bg-primary" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            My practical development journey and continuous learning
            experience.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-gradient-to-b before:from-primary/70 before:via-primary/25 before:to-transparent md:before:left-8">
          {experiences.map((item) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap] || Code2;

            return (
              <div
                key={item.id}
                className="group relative pl-16 md:pl-20"
              >
                {/* Timeline Icon */}
                <div className="absolute left-0 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-card text-primary shadow-[0_0_18px_color-mix(in_srgb,var(--primary)_8%,transparent)] transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground md:left-2">
                  <Icon size={22} />
                </div>

                {/* Experience Card */}
                <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-black/20 sm:p-8">
                  {/* Card Glow */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/[0.04] blur-3xl transition-all duration-500 group-hover:bg-primary/[0.09]" />

                  <div className="relative">
                    {/* Type & Period */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-primary/15 bg-sidebar px-3 py-1.5 text-xs font-semibold text-primary">
                        {item.type}
                      </span>

                      <span className="text-sm text-muted-foreground">
                        {item.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-5 text-xl font-semibold text-card-foreground transition-colors duration-300 group-hover:text-primary">
                      {item.title}
                    </h3>

                    {/* Organization */}
                    <p className="mt-2 text-sm font-medium text-primary">
                      {item.organization}
                    </p>

                    {/* Description */}
                    {item.description && (
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    )}

                    {/* Bottom Accent */}
                    <div className="mt-7 h-px w-full bg-border/50">
                      <div className="h-px w-12 bg-primary transition-all duration-500 group-hover:w-24" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Empty State */}
          {experiences.length === 0 && (
            <p className="relative z-10 rounded-xl border border-border/50 bg-card py-10 text-center text-sm text-muted-foreground">
              No experience information available right now.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
