import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import SectionTitle from './SectionTitle';
import { FREELANCE_WORK } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Freelance = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainer = useRef<HTMLDivElement>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    FREELANCE_WORK[0]?.slug ?? null,
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.innerWidth < 768) {
        setSelectedSlug(null);
      } else {
        setSelectedSlug(FREELANCE_WORK[0]?.slug ?? null);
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
          start: 'top 60%',
          end: 'bottom 50%',
          scrub: 1,
        },
      });

      tl.from('.freelance-item', {
        y: 50,
        opacity: 0,
        stagger: 0.3,
      });

      const tlOut = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 50%',
          end: 'bottom 20%',
          scrub: 1,
        },
      });

      tlOut.to(containerRef.current, {
        y: -150,
        opacity: 0,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="pb-section" id="freelance" ref={containerRef}>
      <div className="container">
        <SectionTitle title="Freelance" />

        <div className="group/freelance relative">
          {selectedSlug !== null && (
            <div
              className="max-md:hidden absolute right-0 top-0 z-[1] pointer-events-none w-[220px] xl:w-[360px] aspect-[4/3] overflow-hidden opacity-0"
              ref={imageContainer}
            >
              {FREELANCE_WORK.map((item) =>
                item.thumbnail ? (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    width={400}
                    height={300}
                    loading="lazy"
                    className={`absolute inset-0 transition-all duration-500 w-full h-full object-cover ${
                      item.slug !== selectedSlug ? 'opacity-0' : 'opacity-100'
                    }`}
                    key={item.title}
                  />
                ) : (
                  <div
                    key={item.title}
                    className={`absolute inset-0 transition-all duration-500 w-full h-full bg-background-light border border-border p-6 flex flex-col justify-between ${
                      item.slug !== selectedSlug ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                      <span>Freelance</span>
                      <span>{item.duration}</span>
                    </div>
                    <div>
                      <p className="font-anton text-3xl leading-tight text-foreground mb-4">
                        {item.title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.techStack.slice(0, 5).map((tech) => (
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

          <div className="grid gap-14">
            {FREELANCE_WORK.map((item) => {
              const content = (
                <>
                  {selectedSlug === null && item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      width={300}
                      height={200}
                      loading="lazy"
                      className="w-full object-cover mb-6 aspect-[4/3] object-top md:hidden"
                    />
                  )}
                  <p className="text-xl text-muted-foreground">{item.client}</p>
                  <h4 className="text-4xl sm:text-5xl font-anton leading-none mt-3.5 mb-2.5 flex items-center gap-4 transition-all duration-700 bg-gradient-to-r from-primary to-foreground from-[50%] to-[50%] bg-[length:200%] bg-right bg-clip-text text-transparent group-hover:bg-left">
                    {item.title}
                    {item.slug && (
                      <span className="text-foreground opacity-0 group-hover:opacity-100 transition-all">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="32"
                          height="32"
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
                    )}
                  </h4>
                  <p className="text-lg text-muted-foreground">
                    {item.duration}
                  </p>
                  <p className="mt-3 text-muted-foreground max-w-[650px]">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3 text-muted-foreground text-xs">
                    {item.techStack.map((tech, idx, arr) => (
                      <div className="gap-3 flex items-center" key={tech}>
                        <span>{tech}</span>
                        {idx !== arr.length - 1 && (
                          <span className="inline-block size-2 rounded-full bg-background-light" />
                        )}
                      </div>
                    ))}
                  </div>
                </>
              );

              return item.slug ? (
                <Link
                  key={item.title}
                  to={`/projects/${item.slug}`}
                  onMouseEnter={() => setSelectedSlug(item.slug ?? null)}
                  className="freelance-item group block"
                >
                  {content}
                </Link>
              ) : (
                <div key={item.title} className="freelance-item group">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Freelance;
