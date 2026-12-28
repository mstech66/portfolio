import React from "react";
import TechCapsule from "./TechCapsule";
import ExternalArrowIcon from "./ExternalArrowIcon";
import { projects } from "../data/data";
import type { Project } from "@/data/types";

const PROJECT_ICONS: Record<string, string> = {
  parchi: "/assets/previews/app_parchi.png?v=3",
  notify: "/assets/previews/app_notify.png?v=3",
  breathe: "/assets/previews/app_breathe.png",
  "restro-app": "/assets/previews/app_restro.png?v=2",
  "mori-": "/assets/previews/app_mori.png",
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function Projects() {
  const handleLaunch = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    if (project.url) window.open(project.url, "_blank");
  };

  const handleViewCode = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    if (project.giturl) window.open(project.giturl, "_blank");
    else if (project.url) window.open(project.url, "_blank");
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rm-mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--rm-my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      className="projects-wrapper rm-wrapper bento-projects"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="rm-section-head bento-projects__head">
        <span id="projects-heading" className="bento-kicker">
          Projects
        </span>
      </div>

      <div className="rm-layout is-inline" aria-label="Featured projects">
        <div className="rm-row">
          <div className="rm-track">
            {projects.map((project) => {
              const slug = slugify(project.title);
              return (
                <article
                  key={project.title}
                  className={`rm-card rm-card-${slug}`}
                  onMouseMove={handleCardMouseMove}
                >
                  {/* Top macOS window Liquid Glass header */}
                  <header className="rm-win-head">
                    <div className="rm-win-bar">
                      <div className="rm-win-controls" aria-hidden="true">
                        <span className="rm-win-dot rm-dot-red" />
                        <span className="rm-win-dot rm-dot-yellow" />
                        <span className="rm-win-dot rm-dot-green" />
                      </div>

                      {project.categories?.length ? (
                        <span className="rm-win-cat">{project.categories.join(" · ")}</span>
                      ) : null}
                    </div>

                    <div className="rm-identity">
                      {PROJECT_ICONS[slug] ? (
                        <img
                          className="rm-logo"
                          src={PROJECT_ICONS[slug]}
                          alt=""
                          draggable={false}
                        />
                      ) : (
                        <span className="rm-logo rm-logo-mono" aria-hidden="true">
                          {project.title.charAt(0)}
                        </span>
                      )}
                      <h3 className="rm-title">{project.title}</h3>
                    </div>

                    <p className="rm-desc">{project.descr}</p>
                  </header>

                  {/* Middle frosted body */}
                  <div className="rm-win-body">
                    <p className="rm-long-desc">{project.longDescr || project.descr}</p>
                  </div>

                  {/* Bottom frosted footer */}
                  <footer className="rm-footer">
                    <div className="rm-stack" aria-label={`Built with ${project.langUsed.join(", ")}`}>
                      <TechCapsule values={project.langUsed} maxIcons={6} />
                    </div>

                    <div className="rm-actions">
                      {project.url && (
                        <button
                          type="button"
                          className="rm-btn rm-btn-learn"
                          onClick={(e) => handleLaunch(e, project)}
                        >
                          Launch
                        </button>
                      )}
                      {project.giturl && (
                        <button
                          type="button"
                          className="rm-btn rm-btn-code"
                          onClick={(e) => handleViewCode(e, project)}
                        >
                          View Code
                          <ExternalArrowIcon size={12} />
                        </button>
                      )}
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
