
import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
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
    <footer className="relative isolate overflow-hidden border-t border-border bg-background px-5 pb-7 pt-16 text-foreground sm:px-8 lg:px-12">
      {/* Hero Style Background Overlay */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-primary/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-52 left-[20%] h-[400px] w-[600px] rounded-full bg-primary/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Main Footer */}
        <div className="grid gap-12 border-b border-border pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-20">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center text-3xl font-bold tracking-tight"
            >
              {firstName}
              <span className="text-primary">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-8 text-muted-foreground">
              {profile?.job_title || "Junior Full Stack Developer"}
              {" "}passionate about building modern, responsive and
              user-friendly web applications.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
              <span className="text-xs font-medium tracking-wide text-primary">
                Available for Opportunities
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Quick Links
            </h3>

            <nav className="flex flex-col items-start gap-4">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-muted-foreground transition duration-300 hover:translate-x-1 hover:text-primary"
                >
                  <span className="h-1 w-1 rounded-full bg-muted-foreground transition group-hover:bg-primary" />
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-foreground">
              Connect With Me
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-muted-foreground">
              Let's connect and discuss ideas, opportunities and
              interesting projects.
            </p>

            <div className="flex gap-3">
              {profile?.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary text-muted-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <FaGithub size={21} />
                </a>
              )}

              {profile?.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary text-muted-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <FaLinkedin size={21} />
                </a>
              )}
            </div>

            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-accent"
            >
              Let's work together
              <ArrowUpRight
                size={17}
                className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row">
          <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-card-foreground">
              {profile?.full_name || "Miraz Hossain"}
            </span>
            . All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ArrowUp
              size={20}
              className="transition group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
