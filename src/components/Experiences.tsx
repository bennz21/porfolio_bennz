import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionTitle from './SectionTitle';
import { MY_EXPERIENCE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const Experiences = () => {
  const containerRef = useRef<HTMLDivElement>(null);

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

      tl.from('.experience-item', {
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
    <section className="py-section" id="my-experience" ref={containerRef}>
      <div className="container">
        <SectionTitle title="My Experience" />

        <div className="grid gap-14">
          {MY_EXPERIENCE.map((item) => (
            <div key={item.title} className="experience-item">
              <p className="text-xl text-muted-foreground">{item.company}</p>
              <p className="text-5xl font-anton leading-none mt-3.5 mb-2.5">
                {item.title}
              </p>
              <p className="text-lg text-muted-foreground">{item.duration}</p>
              <ul className="mt-5 space-y-2.5 max-w-3xl text-base text-muted-foreground list-disc pl-5">
                {item.ownership.map((point) => (
                  <li key={point} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
