import { useState } from 'react';
import { MoveUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GENERAL_INFO, SOCIAL_LINKS } from '../data/portfolio';

const COLORS = [
  'bg-yellow-500 text-black',
  'bg-blue-500 text-white',
  'bg-teal-500 text-black',
  'bg-primary text-black',
  'bg-rose-500 text-white',
  'bg-indigo-500 text-white',
];

const MENU_LINKS = [
  { name: 'Home', url: '/' },
  { name: 'About Me', url: '/#about-me' },
  { name: 'Experience', url: '/#my-experience' },
  { name: 'Freelance', url: '/#freelance' },
  { name: 'Personal Projects', url: '/#personal-projects' },
  { name: 'Projects', url: '/#selected-projects' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (url: string) => {
    setIsMenuOpen(false);
    if (url === '/') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const hash = url.split('#')[1];
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="sticky top-0 z-[4]">
        <button
          aria-label="Toggle navigation menu"
          className="group size-12 absolute top-5 right-5 md:right-10 z-[2]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span
            className={`inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 ${isMenuOpen
              ? 'rotate-45 -translate-y-1/2'
              : '-translate-y-[5px] md:group-hover:rotate-12'
              }`}
          />
          <span
            className={`inline-block w-3/5 h-0.5 bg-foreground rounded-full absolute left-1/2 -translate-x-1/2 top-1/2 duration-300 ${isMenuOpen
              ? '-rotate-45 -translate-y-1/2'
              : 'translate-y-[5px] md:group-hover:-rotate-12'
              }`}
          />
        </button>
      </div>

      <div
        className={`overlay fixed inset-0 z-[2] bg-black/70 transition-all duration-150 ${isMenuOpen
          ? 'opacity-100 visible pointer-events-auto'
          : 'opacity-0 invisible pointer-events-none'
          }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-[100dvh] w-[500px] max-w-[calc(100vw-3rem)] transform transition-transform duration-700 z-[3] overflow-hidden gap-y-14 flex flex-col lg:justify-center py-10 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div
          className={`fixed inset-0 scale-150 rounded-[50%] bg-background-light transition-transform duration-700 delay-150 z-[-1] ${isMenuOpen ? 'translate-x-0' : 'translate-x-1/2'
            }`}
        />

        <div className="grow flex md:items-center w-full max-w-[300px] mx-8 sm:mx-auto">
          <div className="flex gap-10 lg:justify-between max-lg:flex-col w-full">
            <div className="max-lg:order-2">
              <p className="text-muted-foreground mb-5 md:mb-8">SOCIAL</p>
              <ul className="space-y-3">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lg capitalize hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-muted-foreground mb-5 md:mb-8">MENU</p>
              <ul className="space-y-3">
                {MENU_LINKS.map((link, idx) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleNavClick(link.url)}
                      className="group text-xl flex items-center gap-3"
                    >
                      <span
                        className={`size-3.5 rounded-full flex items-center justify-center group-hover:scale-[200%] transition-all ${COLORS[idx]}`}
                      >
                        <MoveUpRight
                          size={8}
                          className="scale-0 group-hover:scale-100 transition-all"
                        />
                      </span>
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[300px] mx-8 sm:mx-auto">
          <p className="text-muted-foreground mb-4">GET IN TOUCH</p>
          <a href={`mailto:${GENERAL_INFO.email}`}>{GENERAL_INFO.email}</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
