import { GENERAL_INFO } from '../data/portfolio';

const Footer = () => {
  return (
    <footer className="text-center pb-5" id="contact">
      <div className="container">
        <p className="text-lg">Open to full-time Software Developer roles</p>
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
            Bennz Prem Kumar &middot; Bengaluru, India
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
