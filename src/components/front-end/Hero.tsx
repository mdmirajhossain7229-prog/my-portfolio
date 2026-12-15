import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { getProfile, type IProfile } from "../../services/profile.service";

export default function Hero() {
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
      id="home"
      className="relative overflow-hidden bg-[#F8FAFC] px-5 pb-20 pt-32 text-[#0F172A] md:pt-40"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        {/* Left Content */}
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            Available for Opportunities
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Hi, I'm{" "}
            <span className="text-[#2563EB]">
              {profile?.full_name || "Miraz Hossain"}
            </span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-slate-600 sm:text-3xl">
            {profile?.job_title || "Junior Full Stack Developer"}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            {profile?.bio ||
              "I build modern, responsive and user-friendly web applications."}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              View My Work <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-[#0F172A] transition hover:border-[#38BDF8] hover:text-[#2563EB]"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm text-slate-500">Follow me:</span>

            {profile?.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-600 transition hover:text-[#2563EB]"
              >
                GitHub
              </a>
            )}

            {profile?.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-600 transition hover:text-[#2563EB]"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-[#38BDF8]/20 blur-3xl" />

            <div className="relative h-72 w-72 overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl sm:h-96 sm:w-96">
              <img
                src={profile?.avatar_url || "/profile.png"}
                alt={`${profile?.full_name || "Miraz Hossain"} - ${profile?.job_title || "Developer"}`}
                width={384}
                height={384}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-xl">
              <p className="text-sm font-semibold text-[#0F172A]">
                {profile?.job_title || "Full Stack Developer"}
              </p>
              <p className="mt-1 text-xs text-[#2563EB]">
                React • Next.js • Node.js
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tech Stack */}
      <div className="mx-auto mt-24 max-w-7xl border-t border-slate-200 pt-8">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Technologies I Work With
        </p>

        <div className="flex flex-wrap justify-center gap-x-10 gap-y-5 text-sm font-medium text-slate-600">
          <span>React</span>
          <span>Next.js</span>
          <span>TypeScript</span>
          <span>Tailwind CSS</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>Supabase</span>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-400 transition hover:text-[#2563EB] md:block"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}