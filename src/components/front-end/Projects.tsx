import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { getProjects } from "../../services/projects.service";
import { FaGithub } from "react-icons/fa";

interface IProject {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  technologies: string[];
  featured: boolean;
  sort_order: number;
}

function ProjectCard({ project }: { project: IProject }) {
  return (
    <div
      key={project.id}
      className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#93C5FD] hover:shadow-xl hover:shadow-blue-500/10"
    >
      <div className="h-52 overflow-hidden bg-[#F1F5F9]">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={`${project.title} project preview`}
            width={600}
            height={400}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#94A3B8]">
            No Image Available
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-[#0F172A]">
          {project.title}
        </h3>

        <p className="mt-3 min-h-20 text-sm leading-7 text-[#64748B]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#2563EB]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex gap-5 border-t border-[#E2E8F0] pt-5">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-[#475569] transition hover:text-[#2563EB]"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-[#475569] transition hover:text-[#2563EB]"
            >
              <FaGithub size={17} />
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data as IProject[]);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        setError("Failed to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="bg-[#F8FAFC] px-5 py-24 text-[#0F172A]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
            My Recent Work
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            My <span className="text-[#2563EB]">Projects</span>
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#2563EB]" />

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#64748B]">
            Here are some projects that demonstrate my development
            skills and practical experience.
          </p>
        </div>

        {loading && (
          <p className="py-10 text-center text-[#64748B]">
            Loading projects...
          </p>
        )}

        {error && !loading && (
          <p className="py-10 text-center text-red-500">{error}</p>
        )}

        {!loading && !error && (
          <>
            {/* Featured Projects */}
            {featuredProjects.length > 0 && (
              <div>
                <h3 className="mb-8 text-2xl font-bold text-[#0F172A]">
                  Featured <span className="text-[#2563EB]">Projects</span>
                </h3>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {featuredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}

            {/* Other Projects */}
            {otherProjects.length > 0 && (
              <div className="mt-20">
                <h3 className="mb-8 text-2xl font-bold text-[#0F172A]">
                  More <span className="text-[#2563EB]">Projects</span>
                </h3>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {otherProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            )}

            {projects.length === 0 && (
              <p className="py-10 text-center text-[#64748B]">
                No projects available right now.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}