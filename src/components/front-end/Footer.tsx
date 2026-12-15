
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  getProfile,
  type IProfile,
} from "../../services/profile.service";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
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

  const firstName = profile?.full_name?.trim().split(" ")[0] || "Miraz";

  return (
    <footer className="border-t border-[#E2E8F0] bg-white px-5 py-12 text-[#0F172A]">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">

          {/* Brand */}
          <div>
            <a href="#home" className="text-2xl font-bold">
              {firstName}<span className="text-[#2563EB]">.</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#64748B]">
              {profile?.job_title || "Junior Full Stack Developer"}
              {" "}passionate about building modern and user-friendly web
              applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#0F172A]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-[#64748B] transition hover:text-[#2563EB]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-[#0F172A]">
              Connect With Me
            </h3>

            <div className="flex gap-4">
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[#64748B] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <FaGithub size={22} />
                </a>
              )}

              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[#64748B] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <FaLinkedin size={22} />
                </a>
              )}
            </div>

            <a
              href="#contact"
              className="mt-5 inline-block text-sm font-medium text-[#2563EB] transition hover:text-[#1D4ED8]"
            >
              Let's work together →
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-[#E2E8F0] pt-7 text-center sm:flex-row">
          <p className="text-sm text-[#64748B]">
            © {new Date().getFullYear()}{" "}
            {profile?.full_name || "Miraz Hossain"}. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB] text-white transition hover:bg-[#1D4ED8]"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
