import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTitle from './SectionTitle';
import { MY_STACK } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slideUpEl = containerRef.current?.querySelectorAll('.slide-up');
      if (!slideUpEl?.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 80%',
          scrub: 0.5,
        },
      });

      tl.from('.slide-up', {
        opacity: 0,
        y: 40,
        ease: 'none',
        stagger: 0.4,
      });

      const tlOut = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'bottom 50%',
          end: 'bottom 10%',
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
    <section id="my-stack" ref={containerRef}>
      <div className="container">
        <SectionTitle title="My Stack" />

        <div className="space-y-20">
          {Object.entries(MY_STACK).map(([key, value]) => (
            <div className="grid sm:grid-cols-12" key={key}>
              <div className="sm:col-span-5">
                <p className="slide-up text-5xl font-anton leading-none text-muted-foreground uppercase">
                  {key}
                </p>
              </div>

              <div className="sm:col-span-7 flex gap-x-11 gap-y-9 flex-wrap">
                {value.map((item) => (
                  <div
                    className="slide-up flex gap-3.5 items-center leading-none"
                    key={item.name}
                  >
                    <div>
                      <img
                        src={item.icon}
                        alt={item.name}
                        width={40}
                        height={40}
                        loading="lazy"
                        className="max-h-10"
                      />
                    </div>
                    <span className="text-2xl capitalize">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
