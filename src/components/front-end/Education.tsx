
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
      className="bg-secondary px-5 py-25 text-foreground sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            My Qualifications
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Education <span className="text-primary">Background</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            My academic journey, qualifications and the knowledge
            I have gained throughout my education.
          </p>
        </div>

        {/* Education Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((item) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap] || GraduationCap;

            const period = [item.start_year, item.end_year]
              .filter(Boolean)
              .join(" - ");

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-primary/15 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted"
              >
                {/* Icon and Period */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon size={25} />
                  </div>

                  <span className="rounded-full border border-primary/20 bg-sidebar/80 px-3 py-1.5 text-xs font-medium text-primary">
                    {period || "Ongoing"}
                  </span>
                </div>

                {/* Category Heading */}
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Academic Qualification
                </p>

                {/* Degree */}
                <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                  {item.degree}
                </h3>

                {/* Institution */}
                <p className="mt-3 text-sm font-medium text-card-foreground">
                  {item.institution}
                </p>

                {/* Field of Study */}
                {item.field_of_study && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.field_of_study}
                  </p>
                )}

                {/* Description */}
                {item.description && (
                  <p className="mt-4 border-t border-primary/10 pt-4 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                )}

                <div className="mt-6 h-0.5 w-12 rounded-full bg-primary/50 transition-all duration-300 group-hover:w-20 group-hover:bg-primary" />
              </div>
            );
          })}

          {education.length === 0 && (
            <p className="col-span-full py-8 text-center text-sm text-muted-foreground">
              No education information available right now.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
