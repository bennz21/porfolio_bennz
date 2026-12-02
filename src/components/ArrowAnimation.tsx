import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ArrowAnimation = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const arrow1Ref = useRef<SVGPathElement>(null);
  const arrow2Ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('#banner-arrow-svg', { fill: 'transparent' });
      gsap.set('.svg-arrow-1', {
        strokeDasharray: arrow1Ref.current?.getTotalLength() || 0,
        strokeDashoffset: arrow1Ref.current?.getTotalLength() || 0,
      });
      gsap.set('.svg-arrow-2', {
        strokeDasharray: arrow2Ref.current?.getTotalLength() || 0,
        strokeDashoffset: arrow2Ref.current?.getTotalLength() || 0,
      });

      const tl = gsap.timeline({ repeat: -1 });

      tl.to('.svg-arrow-1', {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power2.inOut',
      })
        .to(
          '.svg-arrow-2',
          {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: 'power2.inOut',
          },
          '<',
        )
        .to('#banner-arrow-svg', {
          fill: '#2C2C2C',
          duration: 0.5,
          ease: 'power2.inOut',
        })
        .to('#banner-arrow-svg', {
          opacity: 0,
          duration: 0.8,
          delay: 0.5,
          ease: 'power2.inOut',
        });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      id="banner-arrow-svg"
      width="376"
      height="111"
      viewBox="0 0 376 111"
      fill="transparent"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute bottom-20 left-1/2 -translate-x-1/2 z-0"
      ref={svgRef}
    >
      <path
        className="svg-arrow svg-arrow-1"
        d="M1 1V39.9286L188 110V70.6822L1 1Z"
        stroke="#2C2C2C"
        ref={arrow1Ref}
      />
      <path
        className="svg-arrow svg-arrow-2"
        d="M375 1V39.9286L188 110V70.6822L375 1Z"
        stroke="#2C2C2C"
        ref={arrow2Ref}
      />
    </svg>
  );
};

export default ArrowAnimation;
