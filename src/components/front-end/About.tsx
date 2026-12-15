
import { useEffect, useState } from "react";
import { Code2, Lightbulb, Rocket } from "lucide-react";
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
    <section id="about" className="bg-[#FFFFFF] px-5 py-24 text-[#0F172A]">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            Get To Know Me
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            About <span className="text-[#2563EB]">Me</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* About Content */}
          <div>
            <h3 className="text-2xl font-semibold leading-relaxed sm:text-3xl">
              Turning Ideas Into
              <span className="text-[#2563EB]">
                {" "}Digital Experiences.
              </span>
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              {profile?.bio ||
                `I'm ${profile?.full_name || "Miraz Hossain"}, a ${
                  profile?.job_title || "Junior Full Stack Developer"
                } passionate about building modern and user-friendly web applications.`}
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              My technical interests include React, Next.js, TypeScript,
              Tailwind CSS, Node.js, Express.js and Supabase. I focus on
              writing clean code, improving my skills and creating
              practical solutions to real-world problems.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              I'm continuously learning and looking forward to contributing
              to a development team where I can grow and build meaningful
              software.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Let's Connect
            </a>
          </div>

          {/* Highlights */}
          <div className="grid gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:-translate-y-1 hover:border-[#38BDF8] hover:shadow-lg hover:shadow-blue-100/50"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#2563EB]">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-[#0F172A]">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
