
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
      className="bg-white px-5 py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            My Journey
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Experience & <span className="text-[#2563EB]">Learning</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
            My practical development journey and continuous learning
            experience.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-8 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-[#BFDBFE] md:before:left-8">
          {experiences.map((item) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap] || Code2;

            return (
              <div key={item.id} className="relative pl-16 md:pl-20">
                {/* Icon */}
                <div className="absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB] md:left-2">
                  <Icon size={22} />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm transition hover:border-[#93C5FD] hover:shadow-md sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      {item.type}
                    </span>

                    <span className="text-sm text-[#64748B]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#2563EB]">
                    {item.organization}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
