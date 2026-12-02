import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import ScrollProgressIndicator from './components/ScrollProgressIndicator';
import StickyEmail from './components/StickyEmail';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';

const PageTransition = () => {
  const location = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.page-transition', { yPercent: 0 });
      gsap.set('.page-transition--inner', { yPercent: 100 });

      const tl = gsap.timeline();
      tl.to('.page-transition--inner', {
        yPercent: 0,
        duration: 0.2,
      })
        .to('.page-transition--inner', {
          yPercent: -100,
          duration: 0.2,
        })
        .to('.page-transition', {
          yPercent: -100,
          duration: 0.2,
        });
    }, overlayRef);

    return () => ctx.revert();
  }, [location.pathname]);

  return (
    <div ref={overlayRef}>
      <div className="page-transition w-screen h-screen fixed top-0 left-0 bg-background-light z-[5]">
        <div className="page-transition--inner w-screen h-screen fixed top-0 left-0 bg-primary z-[5] translate-y-full" />
      </div>
    </div>
  );
};

const AppShell = () => {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <PageTransition />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <CustomCursor />
      <Preloader />
      <ScrollProgressIndicator />
      <ParticleBackground />
      <StickyEmail />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
