import { GitFork, Star } from 'lucide-react';
import { GENERAL_INFO } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="text-center pb-5" id="contact">
      <div className="container">
        <p className="text-lg">Have a project in mind?</p>
        <a
          href={`mailto:${GENERAL_INFO.email}`}
          className="text-3xl sm:text-4xl font-anton inline-block mt-5 mb-10 hover:underline"
        >
          {GENERAL_INFO.email}
        </a>

        <div>
          <a
            href={GENERAL_INFO.githubRepo}
            target="_blank"
            rel="noreferrer"
            className="leading-none text-muted-foreground hover:underline hover:text-white"
          >
            Design &amp; built by Bennz Prem Kumar
            <div className="flex items-center justify-center gap-5 pt-1">
              <span className="flex items-center gap-2">
                <Star size={18} /> {GENERAL_INFO.stars}
              </span>
              <span className="flex items-center gap-2">
                <GitFork size={18} /> {GENERAL_INFO.forks}
              </span>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
