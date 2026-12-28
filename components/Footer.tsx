import { portfolio } from "@/data/data";

const footerLinks = [
  { label: "About", selector: "#top" },
  { label: "Downloads", selector: ".downloads" },
  { label: "Skills", selector: ".skills-container" },
  { label: "Projects", selector: ".projects-wrapper" },
];

export default function Footer() {
  const scrollTo = (selector: string) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    if (selector === "#top") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    document.querySelector(selector)?.scrollIntoView({ behavior });
  };

  return (
    <footer id="footer" className="site-footer" aria-label="Site footer">
      <div className="site-footer__inner">
        <div className="site-footer__meta">
          <span className="site-footer__copy">
            © {new Date().getFullYear()} {portfolio.name}
          </span>

          <nav className="site-footer__links" aria-label="Footer navigation">
            {footerLinks.map(({ label, selector }) => (
              <a
                key={label}
                href={selector}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(selector);
                }}
              >
                {label}
              </a>
            ))}
            <a href={portfolio.resumeUrl} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
