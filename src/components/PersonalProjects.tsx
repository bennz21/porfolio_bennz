import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { PERSONAL_PROJECTS, type ProjectItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const PersonalProjectRow = ({
  index,
  project,
  selectedProject,
  onMouseEnter,
}: {
  index: number;
  project: ProjectItem;
  selectedProject: string | null;
  onMouseEnter: (slug: string) => void;
}) => {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="personal-project-item group leading-none py-5 md:border-b first:!pt-0 last:pb-0 last:border-none md:group-hover/personal:opacity-30 md:hover:!opacity-100 transition-all"
      onMouseEnter={() => onMouseEnter(project.slug)}
    >
      {selectedProject === null && project.thumbnail && (
        <img
          src={project.thumbnail}
          alt={project.title}
          width={300}
          height={200}
          loading="lazy"
          className="w-full object-cover mb-6 aspect-[3/2] object-top md:hidden"
        />
      )}
      <div className="flex gap-2 md:gap-5">
        <div className="font-anton text-muted-foreground">
          _{(index + 1).toString().padStart(2, '0')}.
        </div>
        <div>
          <h4 className="text-4xl xs:text-6xl flex gap-4 font-anton transition-all duration-700 bg-gradient-to-r from-primary to-foreground from-[50%] to-[50%] bg-[length:200%] bg-right bg-clip-text text-transparent group-hover:bg-left">
            {project.title}
            <span className="text-foreground opacity-0 group-hover:opacity-100 transition-all">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <path d="M10 14 21 3" />
                <path d="M15 3h6v6" />
              </svg>
            </span>
          </h4>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-muted-foreground text-xs">
            {project.category && (
              <span className="px-2 py-0.5 border border-border text-foreground uppercase tracking-wider text-[10px]">
                {project.category}
              </span>
            )}
            {project.techStack.slice(0, 3).map((tech, idx, stackArr) => (
              <div className="gap-3 flex items-center" key={tech}>
                <span>{tech}</span>
                {idx !== stackArr.length - 1 && (
                  <span className="inline-block size-2 rounded-full bg-background-light" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

const PersonalProjects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainer = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(
    PERSONAL_PROJECTS[0]?.slug ?? null,
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.innerWidth < 768) {
        setSelectedProject(null);
      } else {
        setSelectedProject(PERSONAL_PROJECTS[0]?.slug ?? null);
      }

      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current || !imageContainer.current) return;
        if (window.innerWidth < 768) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const imageRect = imageContainer.current.getBoundingClientRect();
        const offsetTop = e.clientY - containerRect.top;

        if (
          containerRect.top > e.clientY ||
          containerRect.bottom < e.clientY ||
          containerRect.left > e.clientX ||
          containerRect.right < e.clientX
        ) {
          gsap.to(imageContainer.current, {
            duration: 0.3,
            opacity: 0,
          });
          return;
        }

        gsap.to(imageContainer.current, {
          duration: 0.3,
          opacity: 1,
          y: offsetTop - imageRect.height / 2,
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'top 80%',
          toggleActions: 'restart none none reverse',
          scrub: 1,
        },
      });

      tl.from(containerRef.current, {
        y: 150,
        opacity: 0,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="pb-section"
      id="personal-projects"
      ref={containerRef}
    >
      <div className="container">
        <SectionTitle title="PERSONAL PROJECTS" />

        <div className="group/personal relative">
          {selectedProject !== null && (
            <div
              className="max-md:hidden absolute right-0 top-0 z-[1] pointer-events-none w-[200px] xl:w-[350px] aspect-[3/4] overflow-hidden opacity-0"
              ref={imageContainer}
            >
              {PERSONAL_PROJECTS.map((project) =>
                project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    width={400}
                    height={500}
                    loading="lazy"
                    className={`absolute inset-0 transition-all duration-500 w-full h-full ${
                      project.thumbnailFit === 'contain'
                        ? 'object-contain'
                        : 'object-cover'
                    } ${
                      project.slug !== selectedProject
                        ? 'opacity-0'
                        : 'opacity-100'
                    }`}
                    key={project.slug}
                  />
                ) : (
                  <div
                    key={project.slug}
                    className={`absolute inset-0 transition-all duration-500 w-full h-full bg-background-light border border-border p-6 flex flex-col justify-between ${
                      project.slug !== selectedProject
                        ? 'opacity-0'
                        : 'opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                      <span>{project.category ?? 'Personal'}</span>
                      <span>{project.year}</span>
                    </div>
                    <div>
                      <p className="font-anton text-3xl leading-tight text-foreground mb-4">
                        {project.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-1 bg-background text-muted-foreground border border-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          )}

          <div className="flex flex-col max-md:gap-10">
            {PERSONAL_PROJECTS.map((project, index) => (
              <PersonalProjectRow
                index={index}
                project={project}
                selectedProject={selectedProject}
                onMouseEnter={setSelectedProject}
                key={project.slug}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalProjects;
