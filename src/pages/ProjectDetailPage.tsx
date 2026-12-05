import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ArrowAnimation from '../components/ArrowAnimation';
import {
  FREELANCE_PROJECTS,
  PERSONAL_PROJECTS,
  PROJECTS,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const ProjectDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = [
    ...PROJECTS,
    ...PERSONAL_PROJECTS,
    ...FREELANCE_PROJECTS,
  ].find((p) => p.slug === slug);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} - ${project.techStack.slice(0, 3).join(', ')}`;

    const ctx = gsap.context(() => {
      gsap.set('.fade-in-later', {
        autoAlpha: 0,
        y: 30,
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to('.fade-in-later', {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
      });

      const infoEl = document.getElementById('info');
      if (infoEl && window.innerWidth >= 768) {
        gsap.to('#info', {
          opacity: 0,
          scrollTrigger: {
            trigger: '#info',
            start: 'bottom 50%',
            end: 'bottom 10%',
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => {
      ctx.revert();
      document.title = 'Portfolio - Bennz Prem Kumar';
    };
  }, [project]);

  if (!project) {
    return (
      <section className="pt-5 pb-14">
        <div className="container min-h-[70svh] flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-6xl font-anton mb-6">
            Project Not Found
          </h1>
          <Link
            to="/"
            className="inline-flex gap-2 items-center group h-12 hover:text-primary"
          >
            <ArrowLeft className="group-hover:-translate-x-1 transition-all duration-300" />
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-5 pb-14" ref={containerRef}>
      <div className="container">
        <Link className="mb-16 inline-flex gap-2 items-center group h-12" to="/">
          <ArrowLeft className="group-hover:-translate-x-1 group-hover:text-primary transition-all duration-300" />
          Back
        </Link>

        <div className="top-0 min-h-[calc(100svh-100px)] flex" id="info">
          <div className="relative w-full">
            <div className="flex items-start gap-6 mx-auto mb-10 max-w-[635px]">
              <h1 className="fade-in-later opacity-0 text-4xl md:text-[60px] leading-none font-anton overflow-hidden">
                <span className="inline-block">{project.title}</span>
              </h1>

              <div className="fade-in-later opacity-0 flex gap-2">
                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-primary"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="hover:text-primary"
                  >
                    <ExternalLink size={30} />
                  </a>
                )}
              </div>
            </div>

            <div className="max-w-[635px] space-y-7 pb-20 mx-auto">
              <div className="fade-in-later">
                <p className="text-muted-foreground font-anton mb-3">Year</p>
                <div className="text-lg">{project.year}</div>
              </div>

              <div className="fade-in-later">
                <p className="text-muted-foreground font-anton mb-3">
                  Tech &amp; Technique
                </p>
                <div className="text-lg">{project.techStack.join(', ')}</div>
              </div>

              <div className="fade-in-later">
                <p className="text-muted-foreground font-anton mb-3">
                  Description
                </p>
                <div
                  className="text-lg prose-xl markdown-text"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
              </div>

              {project.role && (
                <div className="fade-in-later">
                  <p className="text-muted-foreground font-anton mb-3">
                    My Role
                  </p>
                  <div
                    className="text-lg markdown-text"
                    dangerouslySetInnerHTML={{ __html: project.role }}
                  />
                </div>
              )}
            </div>

            <ArrowAnimation />
          </div>
        </div>

        {project.images.length > 0 && (
          <div
            className="fade-in-later relative flex flex-col gap-2 max-w-[800px] mx-auto"
            id="images"
          >
            {project.images.map((image) => (
              <div
                key={image}
                className="group relative w-full aspect-[750/400] bg-background-light"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center 50%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                <a
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-4 right-4 bg-background/70 text-foreground size-12 inline-flex justify-center items-center transition-all opacity-0 hover:bg-primary hover:text-primary-foreground group-hover:opacity-100"
                >
                  <ExternalLink />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectDetailPage;
