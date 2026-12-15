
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
      className="bg-[#F8FAFC] px-5 py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Technical <span className="text-[#2563EB]">Skills</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
            Technologies and tools I use to build modern,
            responsive and scalable web applications.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-[#64748B]">
            Loading skills...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-10 text-center text-red-500">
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
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-md"
                >
                  {/* Category Heading */}
                  <div className="mb-7 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <GroupIcon size={24} />
                    </div>

                    <h3 className="text-xl font-semibold text-[#0F172A]">
                      {group.title}
                    </h3>
                  </div>

                  {/* Individual Skills */}
                  <div className="flex flex-wrap gap-3">

                    {groupSkills.map((skill) => {
                      const SkillIcon =
                        skillIcons[skill.name] || FaCode;

                      return (
                        <div
                          key={skill.id}
                          className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#475569] transition duration-300 hover:border-[#60A5FA] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                        >
                          <SkillIcon size={19} />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}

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
