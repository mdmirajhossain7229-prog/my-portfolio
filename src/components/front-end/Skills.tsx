
import { getSkills, type ISkill } from "@/services/skills.service";
import { useEffect, useState } from "react";

import { BiLogoMongodb } from "react-icons/bi";

import {
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
} from "react-icons/fa";

import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiSupabase,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiVite,
} from "react-icons/si";

// Category configuration
const skillGroups = [
  {
    title: "Frontend Development",
    category: "Frontend",
    icon: FaCode,
  },
  {
    title: "Backend Development",
    category: "Backend",
    icon: FaServer,
  },
  {
    title: "Database",
    category: "Database",
    icon: FaDatabase,
  },
  {
    title: "Tools & Technologies",
    category: "Tools",
    icon: FaTools,
  },
];

// Skill icon mapping
const skillIcons: Record<string, React.ElementType> = {
  HTML5: SiHtml5,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Supabase: SiSupabase,
  PostgreSQL: SiPostgresql,
  "Mongo-Db": BiLogoMongodb,
  Git: SiGit,
  GitHub: SiGithub,
  Vite: SiVite,
};

export default function Skills() {
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await getSkills();
        setSkills(data);
      } catch (error) {
        console.error("Skills Fetch Error:", error);
        setError("Unable to load skills.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-secondary px-5 pt-5 pb-25 text-foreground sm:px-8 lg:px-12"
    >
      {/* Top Wave Decoration */}
      <div className="pointer-events-none absolute top-0 left-0 z-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block h-10 w-full sm:h-14"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0H1440V35C1200 95 1040 15 800 45C560 75 320 105 0 40V0Z"
            fill="var(--sidebar)"
          />
        </svg>
      </div>

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl pt-14 sm:pt-16">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-7 bg-primary" />
            My Expertise
            <span className="h-px w-7 bg-primary" />
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Technical <span className="text-primary">Skills</span>
          </h2>

          <div className="mx-auto mt-6 h-0.75 w-14 rounded-full bg-primary" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            Technologies and tools I use to build modern,
            responsive and scalable web applications.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-muted-foreground">
            Loading skills...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-10 text-center text-destructive">
            {error}
          </p>
        )}

        {/* Skills Grid */}
        {!loading && !error && (
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon;

              const groupSkills = skills.filter(
                (skill) => skill.category === group.category
              );

              return (
                <div
                  key={group.title}
                  className="group rounded-2xl border border-border/50 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-muted hover:shadow-xl hover:shadow-background/20 sm:p-8"
                >
                  {/* Category Heading */}
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <GroupIcon size={23} />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                        {group.title}
                      </h3>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {groupSkills.length} technologies
                      </p>
                    </div>
                  </div>

                  {/* Individual Skills */}
                  <div className="flex flex-wrap gap-3">
                    {groupSkills.map((skill) => {
                      const SkillIcon =
                        skillIcons[skill.name] || FaCode;

                      return (
                        <div
                          key={skill.id}
                          className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-background px-4 py-3 text-sm text-secondary-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        >
                          <SkillIcon size={19} />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}

                    {groupSkills.length === 0 && (
                      <p className="text-sm text-muted-foreground">
                        No skills added yet.
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
