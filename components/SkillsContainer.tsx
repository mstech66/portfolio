import React from "react";
import type { IconType } from "react-icons";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaJava,
  FaAws,
  FaGitAlt,
} from "react-icons/fa";
import { LiaNode } from "react-icons/lia";
import {
  SiNextdotjs,
  SiExpress,
  SiFirebase,
  SiJquery,
  SiBootstrap,
  SiMongodb,
  SiMysql,
  SiFlutter,
} from "react-icons/si";

function FigmaColorIcon() {
  return (
    <svg viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

function JsMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        transform="translate(4.04, 3.36) scale(0.78)"
        d="M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"
      />
    </svg>
  );
}

function TsMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        transform="translate(4.56, 3.96) scale(0.76)"
        d="M18.488 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"
      />
    </svg>
  );
}

interface SkillItem {
  name: string;
  bg: string;
  fg: string;
  Icon: IconType;
  /** Optical glyph size ratio inside the 60×60 squircle (HIG safe zone). */
  scale?: number;
  /** Optical nudge (px, measured from rendered bbox + centroid blend). */
  offset?: [number, number];
  /** Subtle foreground elevation shadow over colored layers. */
  depth?: boolean;
  /** Fill the entire squircle (for native badge marks like JS / TS). */
  fullBleed?: boolean;
}

const skills: SkillItem[] = [
  { name: "HTML5", bg: "linear-gradient(180deg, #f37039 0%, #d4421a 100%)", fg: "#ffffff", Icon: FaHtml5, scale: 0.96, offset: [0, 0.6], depth: true },
  { name: "CSS3", bg: "linear-gradient(180deg, #329be8 0%, #1562ab 100%)", fg: "#ffffff", Icon: FaCss3Alt, scale: 0.96, offset: [0, 0.6], depth: true },
  { name: "Sass", bg: "linear-gradient(180deg, #df81b2 0%, #b34d81 100%)", fg: "#ffffff", Icon: FaSass, scale: 1.06, offset: [1.4, -0.3], depth: true },
  { name: "Bootstrap", bg: "linear-gradient(180deg, #916ce8 0%, #6339ab 100%)", fg: "#ffffff", Icon: SiBootstrap, scale: 1.0, depth: true },
  { name: "jQuery", bg: "linear-gradient(180deg, #2592da 0%, #09568d 100%)", fg: "#ffffff", Icon: SiJquery, scale: 1.0, offset: [1.0, -1.6], depth: true },
  { name: "JavaScript", bg: "linear-gradient(180deg, #f7df3e 0%, #ebd026 100%)", fg: "#2a2a28", Icon: JsMark, fullBleed: true },
  { name: "TypeScript", bg: "linear-gradient(180deg, #3b82d6 0%, #2a6db8 100%)", fg: "#ffffff", Icon: TsMark, fullBleed: true },
  { name: "Node.js", bg: "linear-gradient(180deg, #62ba56 0%, #31802f 100%)", fg: "#ffffff", Icon: LiaNode, scale: 1.18, offset: [0.35, 0.5], depth: true },
  { name: "React", bg: "linear-gradient(180deg, #233a49 0%, #101f2b 100%)", fg: "#61dafb", Icon: FaReact, scale: 1.06, depth: false },
  { name: "Next.js", bg: "linear-gradient(180deg, #2c3037 0%, #101215 100%)", fg: "#ffffff", Icon: SiNextdotjs, scale: 0.96, depth: false },
  { name: "Express", bg: "linear-gradient(180deg, #464c56 0%, #20242b 100%)", fg: "#ffffff", Icon: SiExpress, scale: 1.06, offset: [0.6, 0], depth: false },
  { name: "Java", bg: "linear-gradient(180deg, #f39a2b 0%, #c95f00 100%)", fg: "#ffffff", Icon: FaJava, scale: 1.02, offset: [0, -2.0], depth: true },
  { name: "AWS", bg: "linear-gradient(180deg, #313c4d 0%, #181f29 100%)", fg: "#ff9900", Icon: FaAws, scale: 1.16, offset: [-0.2, 0.5], depth: false },
  { name: "Firebase", bg: "linear-gradient(180deg, #ffd84a 0%, #f09e08 100%)", fg: "#2d1e00", Icon: SiFirebase, scale: 0.96, offset: [0.15, -1.2], depth: false },
  { name: "Figma", bg: "linear-gradient(180deg, #313339 0%, #1a1b20 100%)", fg: "#ffffff", Icon: FigmaColorIcon, scale: 0.94, offset: [0.5, 1.0], depth: false },
  { name: "Git", bg: "linear-gradient(180deg, #ff7054 0%, #d13a20 100%)", fg: "#ffffff", Icon: FaGitAlt, scale: 0.98, depth: true },
  { name: "MongoDB", bg: "linear-gradient(180deg, #5ec45f 0%, #308034 100%)", fg: "#ffffff", Icon: SiMongodb, scale: 1.02, offset: [0, 0.5], depth: true },
  { name: "MySQL", bg: "linear-gradient(180deg, #1ea1bc 0%, #055f75 100%)", fg: "#ffffff", Icon: SiMysql, scale: 1.12, offset: [0.2, -2.0], depth: true },
  { name: "Flutter", bg: "linear-gradient(180deg, #4ec4fb 0%, #045ea4 100%)", fg: "#ffffff", Icon: SiFlutter, scale: 0.94, offset: [-0.6, 0], depth: true },
];

function SkillList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="sk-set" aria-hidden={hidden || undefined}>
      {skills.map(({ name, bg, fg, Icon, scale = 1, offset = [0, 0], depth = false, fullBleed = false }) => {
        const IconComp = Icon as React.ElementType;
        const [ox, oy] = offset;
        return (
          <li key={name} className="sk-item" aria-label={name}>
            <div className="sk-icon-shell" aria-hidden="true">
              <div
                className="sk-icon"
                style={{ "--tile-bg": bg, "--tile-fg": fg } as React.CSSProperties}
              >
                <span
                  className={`sk-glyph${depth ? " has-depth" : ""}${fullBleed ? " is-fullbleed" : ""}`}
                  style={
                    fullBleed
                      ? undefined
                      : { transform: `translate(${ox}px, ${oy}px) scale(${scale})` }
                  }
                >
                  <IconComp />
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function SkillsContainer() {
  return (
    <section
      className="skills-container sk-wrapper"
      id="skills"
      aria-label="Skills"
    >
      {/* Authentic Red Jeans Cloth Tab */}
      <div className="section-label jeans-red-tab" title="Skills">
        <span className="section-title skills-title jeans-tab-text">Skills</span>
      </div>

      <div className="sk-marquee-viewport">
        <div className="sk-marquee-track">
          <SkillList />
          <SkillList hidden />
          <SkillList hidden />
          <SkillList hidden />
        </div>
      </div>
    </section>
  );
}
