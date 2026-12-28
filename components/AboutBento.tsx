import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
  faGithub,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { portfolio } from "@/data/data";

const socialLinks = [
  { ...portfolio.links.email, icon: faEnvelope, external: false },
  { ...portfolio.links.github, icon: faGithub, external: true },
  { ...portfolio.links.linkedin, icon: faLinkedin, external: true },
  { ...portfolio.links.x, icon: faXTwitter, external: true },
];

export default function AboutBento() {
  return (
    <section className="bento-card about-bento" id="about" aria-label="About Manthan">
      <div className="about-bento__top">
        <span className="bento-kicker">About</span>
      </div>

      <div className="about-bento__body">
        <h1 className="about-bento__name">Hi, I&apos;m Manthan!</h1>
        <p className="about-bento__tagline">
          Software Engineer building products across Development, Testing, and AI
        </p>
        <p className="about-bento__role">{portfolio.experience.title}</p>
      </div>

      <nav className="about-bento__socials" aria-label="Social links">
        {socialLinks.map(({ label, href, icon, external }) => (
          <a
            key={label}
            className="about-bento__social"
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label === "Email" ? `Email ${portfolio.name}` : `${portfolio.name} on ${label}`}
            title={label}
          >
            <FontAwesomeIcon icon={icon as IconProp} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </section>
  );
}
