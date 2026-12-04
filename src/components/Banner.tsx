import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ArrowAnimation from './ArrowAnimation';
import { GENERAL_INFO } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Banner = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 70%',
          end: 'bottom 10%',
          scrub: 1,
        },
      });

      tl.fromTo(
        '.slide-up-and-fade',
        { y: 0 },
        { y: -150, opacity: 0, stagger: 0.02 },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative overflow-hidden" id="banner" ref={containerRef}>
      <ArrowAnimation />
      <div className="container h-[100svh] min-h-[530px] max-md:pb-10 flex justify-between items-center max-md:flex-col">
        <div className="max-md:grow max-md:flex flex-col justify-center items-start max-w-[544px]">
          <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
            <span className="text-primary">FULL-STACK</span>
            <br />
            <span className="ml-4">DEVELOPER</span>
          </h1>
          <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
            Hi, I&apos;m{' '}
            <span className="font-medium text-foreground">Bennz</span>. For 1+
            years, I&apos;ve been bridging sharp frontend craft with scalable
            backend systems to build web products users love.
          </p>
          <a
            className="group h-12 px-8 inline-flex justify-center items-center gap-2 text-lg uppercase font-anton tracking-widest outline-none transition-colors relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary-hover mt-9 banner-button slide-up-and-fade"
            href={`mailto:${GENERAL_INFO.email}?subject=${encodeURIComponent(GENERAL_INFO.emailSubject)}&body=${encodeURIComponent(GENERAL_INFO.emailBody)}`}
          >
            <span className="absolute top-[200%] left-0 right-0 h-full bg-white rounded-[50%] group-hover:top-0 transition-all duration-500 scale-150" />
            <span className="z-[1]">Let&apos;s Talk</span>
          </a>
          <div className="flex items-center gap-2 mt-3 slide-up-and-fade">
            <span className="size-3 rounded-full bg-white" />
            <span className="text-sm text-muted-foreground">
              Available for full-time opportunities
            </span>
          </div>
        </div>

        <div className="md:absolute bottom-[10%] right-[4%] flex md:flex-col gap-4 md:gap-8 text-center md:text-right">
          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              1+
            </h5>
            <p className="text-muted-foreground">Years of Experience</p>
          </div>
          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              9+
            </h5>
            <p className="text-muted-foreground">Projects Shipped</p>
          </div>
          <div className="slide-up-and-fade">
            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
              6+
            </h5>
            <p className="text-muted-foreground">Production Systems</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
