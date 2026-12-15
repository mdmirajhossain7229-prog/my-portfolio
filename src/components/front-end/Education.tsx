
import { useEffect, useState } from "react";
import { GraduationCap, BookOpen } from "lucide-react";
import {
  getEducation,
  type IEducation,
} from "../../services/education.service";

const iconMap = {
  GraduationCap,
  BookOpen,
};

export default function Education() {
  const [education, setEducation] = useState<IEducation[]>([]);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const data = await getEducation();
        setEducation(data);
      } catch (error) {
        console.error("Education fetch failed:", error);
      }
    };

    fetchEducation();
  }, []);

  return (
    <section
      id="education"
      className="bg-[#F8FAFC] px-5 py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            Academic Background
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            My <span className="text-[#2563EB]">Education</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
            My educational background and continuous learning journey.
          </p>
        </div>

        {/* Education Cards */}
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {education.map((item) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap] || GraduationCap;

            const period = [item.start_year, item.end_year]
              .filter(Boolean)
              .join(" - ");

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-md"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Icon size={28} />
                </div>

                <span className="text-sm font-medium text-[#2563EB]">
                  {period || "Ongoing"}
                </span>

                <h3 className="mt-3 text-xl font-semibold text-[#0F172A]">
                  {item.degree}
                </h3>

                <p className="mt-2 text-sm text-[#475569]">
                  {item.institution}
                </p>

                <p className="mt-2 text-sm text-[#0369A1]">
                  {item.field_of_study}
                </p>

                <p className="mt-5 text-sm leading-7 text-[#64748B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
