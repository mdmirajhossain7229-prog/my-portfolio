
import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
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
    <div className="group h-full overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
      {/* Project Image */}
      <div className="relative h-52 overflow-hidden bg-sidebar">
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={`${project.title} project preview`}
            width={600}
            height={400}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No Image Available
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
      </div>

      {/* Project Details */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-card-foreground transition-colors duration-300 group-hover:text-primary">
          {project.title}
        </h3>

        <p className="mt-3 min-h-20 text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-primary/10 bg-sidebar px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 group-hover:border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="mt-7 flex flex-wrap gap-5 border-t border-border/50 pt-5">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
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
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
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

/* Auto Playing Infinite Carousel */

function ProjectCarousel({
  projects,
}: {
  projects: IProject[];
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const [slideDistance, setSlideDistance] = useState(0);

  const gap = 32;

  // Responsive visible cards
  useEffect(() => {
    const updateVisibleCount = () => {
      const width = window.innerWidth;
      const count = width >= 1024 ? 3 : width >= 768 ? 2 : 1;

      setTransitionEnabled(false);
      setVisibleCount(count);
      setCurrentIndex(projects.length > 1 ? count : 0);
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, [projects.length]);

  // Duplicate first and last cards for seamless looping
  const carouselProjects = [
    ...projects.slice(-visibleCount),
    ...projects,
    ...projects.slice(0, visibleCount),
  ];

  // Calculate card width and slide distance
  useEffect(() => {
    const updateDistance = () => {
      if (!trackRef.current) return;

      const firstCard = trackRef.current.children[0] as HTMLElement;

      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;

      setSlideDistance(cardWidth + gap);
    };

    updateDistance();

    window.addEventListener("resize", updateDistance);

    return () => {
      window.removeEventListener("resize", updateDistance);
    };
  }, [visibleCount, projects.length]);

  // Start from original first card
  useEffect(() => {
    if (projects.length <= 1) return;

    const frame = requestAnimationFrame(() => {
      setCurrentIndex(visibleCount);
      setTransitionEnabled(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [visibleCount, projects.length]);

  // Auto play
  useEffect(() => {
    if (isPaused || projects.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((previous) => previous + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused, projects.length]);

  // Seamless reset after reaching duplicated cards
  const handleTransitionEnd = () => {
    if (currentIndex >= projects.length + visibleCount) {
      setTransitionEnabled(false);
      setCurrentIndex(visibleCount);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }

    if (currentIndex < visibleCount) {
      setTransitionEnabled(false);
      setCurrentIndex(projects.length + visibleCount - 1);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
    }
  };

  const previousSlide = () => {
    setCurrentIndex((previous) => previous - 1);
  };

  const nextSlide = () => {
    setCurrentIndex((previous) => previous + 1);
  };

  if (projects.length === 0) return null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          onTransitionEnd={handleTransitionEnd}
          className={`flex items-stretch gap-8 ${
            transitionEnabled
              ? "transition-transform duration-700 ease-in-out"
              : ""
          }`}
          style={{
            transform: `translate3d(-${currentIndex * slideDistance}px, 0, 0)`,
          }}
        >
          {carouselProjects.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className="w-full shrink-0 md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      {projects.length > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-card text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft size={20} />
          </button>

          <span className="text-sm text-muted-foreground">
            {((currentIndex - visibleCount + projects.length) % projects.length) + 1}
            {" / "}
            {projects.length}
          </span>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next projects"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-card text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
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
      className="relative isolate overflow-hidden bg-background px-5 py-20 pb-5 text-foreground sm:px-8 lg:px-12 lg:py-25"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-112.5 w-112.5 rounded-full bg-primary/6 blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-87.5 w-87.5 rounded-full bg-primary/4 blur-[120px]" />

      {/* Decorative Lines */}
      <div className="pointer-events-none absolute right-0 top-20 -z-10 h-64 w-64 opacity-[0.07]">
        <svg
          viewBox="0 0 250 250"
          fill="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {Array.from({ length: 9 }).map((_, index) => (
            <path
              key={index}
              d={`M${index * 30} 0 L250 ${index * 30}`}
              stroke="var(--primary)"
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Main Heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            <span className="h-px w-7 bg-primary" />
            My Recent Work
            <span className="h-px w-7 bg-primary" />
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            My <span className="text-primary">Projects</span>
          </h2>

          <div className="mx-auto mt-6 h-0.75 w-14 rounded-full bg-primary" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            Here are some projects that demonstrate my development
            skills and practical experience.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-muted-foreground">
            Loading projects...
          </p>
        )}

        {/* Error */}
        {error && !loading && (
          <p className="py-10 text-center text-destructive">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            {/* Featured Projects */}
            {featuredProjects.length > 0 && (
              <div>
                <div className="mb-8 flex items-center gap-4">
                  <span className="h-8 w-1 rounded-full bg-primary" />
                  <h3 className="text-2xl font-semibold text-foreground">
                    Featured{" "}
                    <span className="text-primary">Projects</span>
                  </h3>
                </div>

                <ProjectCarousel projects={featuredProjects} />
              </div>
            )}

            {/* Other Projects */}
            {otherProjects.length > 0 && (
              <div className="mt-20">
                <div className="mb-8 flex items-center gap-4">
                  <span className="h-8 w-1 rounded-full bg-primary" />
                  <h3 className="text-2xl font-semibold text-foreground">
                    More{" "}
                    <span className="text-primary">Projects</span>
                  </h3>
                </div>

                <ProjectCarousel projects={otherProjects} />
              </div>
            )}

            {/* Empty State */}
            {projects.length === 0 && (
              <p className="py-10 text-center text-muted-foreground">
                No projects available right now.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
