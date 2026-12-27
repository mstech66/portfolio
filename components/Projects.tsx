import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

/** Circular signed distance so the mobile Cover Flow fan stays balanced. */
function getRelativeOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function Projects() {
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(() => Math.floor(total / 2));
  const [dragProgress, setDragProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCarousel, setIsCarousel] = useState(false);
  const [stepUnitPx, setStepUnitPx] = useState(160);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const layoutRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const dragRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    locked: "horizontal" | "vertical" | null;
    moved: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    locked: null,
    moved: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const updateMode = () => {
      setIsCarousel(mq.matches);
      if (layoutRef.current) {
        setStepUnitPx(Math.max(110, Math.min(220, layoutRef.current.clientWidth * 0.28)));
      }
    };

    updateMode();
    if (mq.addEventListener) {
      mq.addEventListener("change", updateMode);
      return () => mq.removeEventListener("change", updateMode);
    }
    mq.addListener(updateMode);
    return () => mq.removeListener(updateMode);
  }, []);

  const updateScrollEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el || isCarousel) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, [isCarousel]);

  useEffect(() => {
    updateScrollEdges();
    window.addEventListener("resize", updateScrollEdges);
    return () => window.removeEventListener("resize", updateScrollEdges);
  }, [updateScrollEdges]);

  const scrollRow = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".rm-card");
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "22") || 22;
    const amount = (card ? card.offsetWidth : 416) + gap;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (isCarousel) step(-1);
      else scrollRow(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (isCarousel) step(1);
      else scrollRow(1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isCarousel) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button, a")) return;

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      locked: null,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isCarousel) return;
    const state = dragRef.current;
    if (state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.locked) {
      if (Math.abs(dx) < 14 && Math.abs(dy) < 14) return;
      state.locked = Math.abs(dx) >= Math.abs(dy) ? "horizontal" : "vertical";
      if (state.locked === "horizontal") {
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }

    if (state.locked === "horizontal") {
      state.moved = true;
      setDragProgress(Math.max(-1.6, Math.min(1.6, dx / stepUnitPx)));
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isCarousel) return;
    const state = dragRef.current;
    if (state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const wasHorizontal = state.locked === "horizontal";

    if (wasHorizontal) {
      const progress = dx / stepUnitPx;
      if (progress <= -0.24) step(1);
      else if (progress >= 0.24) step(-1);
    }

    setDragProgress(0);
    setIsDragging(false);
    dragRef.current.pointerId = null;
    dragRef.current.locked = null;
    if (state.moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    }
  };

  const handleLaunch = (e: React.MouseEvent, project: Project, index: number) => {
    e.stopPropagation();
    if (isCarousel && index !== activeIndex) {
      setActiveIndex(index);
      return;
    }
    if (project.url) window.open(project.url, "_blank");
  };

  const handleViewCode = (e: React.MouseEvent, project: Project, index: number) => {
    e.stopPropagation();
    if (isCarousel && index !== activeIndex) {
      setActiveIndex(index);
      return;
    }
    if (project.giturl) window.open(project.giturl, "_blank");
    else if (project.url) window.open(project.url, "_blank");
    else window.open("https://github.com/mstech66", "_blank");
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isCarousel) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rm-mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--rm-my", `${e.clientY - rect.top}px`);
  };

  const renderCard = (project: Project, index: number) => {
    const slug = slugify(project.title);
    const offset = getRelativeOffset(index, activeIndex, total);
    const isActive = !isCarousel || offset === 0;

    let style: React.CSSProperties | undefined;

    if (isCarousel) {
      const t = offset + dragProgress;
      const absT = Math.abs(t);
      const signT = t === 0 ? 0 : t > 0 ? 1 : -1;

      const lerp = (a: number, b: number, p: number) => a + (b - a) * Math.max(0, Math.min(1, p));

      let txExpr: string;
      let tz: number;
      let ry: number;
      let scale: number;
      let brightness: number;
      let opacity: number;

      if (absT <= 1) {
        txExpr = `calc(${t.toFixed(4)} * var(--rm-step-1))`;
        tz = lerp(0, -76, absT);
        ry = signT * lerp(0, -34, absT);
        scale = lerp(1, 0.87, absT);
        brightness = lerp(1, 0.8, absT);
        opacity = 1;
      } else if (absT <= 2) {
        const p = absT - 1;
        txExpr = `calc(${signT} * (var(--rm-step-1) + ${p.toFixed(4)} * (var(--rm-step-2) - var(--rm-step-1))))`;
        tz = lerp(-76, -152, p);
        ry = signT * lerp(-34, -40, p);
        scale = lerp(0.87, 0.76, p);
        brightness = lerp(0.8, 0.62, p);
        opacity = lerp(1, 0.9, p);
      } else {
        const p = Math.min(1, absT - 2);
        txExpr = `calc(${signT} * (var(--rm-step-2) + ${p.toFixed(4)} * 40px))`;
        tz = lerp(-152, -210, p);
        ry = signT * -42;
        scale = lerp(0.76, 0.68, p);
        brightness = 0.55;
        opacity = lerp(0.9, 0, p);
      }

      const zIndex = Math.round(100 - absT * 20);

      style = {
        transform: `translateX(${txExpr}) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
        opacity,
        zIndex,
        filter: `brightness(${brightness})`,
      };
    }

    return (
      <article
        key={project.title}
        className={`rm-card rm-card-${slug}${isActive ? " is-active" : ""}`}
        style={style}
        aria-hidden={isCarousel ? !isActive : undefined}
        onMouseMove={handleCardMouseMove}
        onClick={
          isCarousel && !isActive
            ? () => {
                if (dragRef.current.moved) return;
                setActiveIndex(index);
              }
            : undefined
        }
        role={isCarousel && !isActive ? "button" : undefined}
        tabIndex={isCarousel && !isActive ? 0 : undefined}
        aria-label={isCarousel && !isActive ? `Show ${project.title}` : undefined}
        onKeyDown={
          isCarousel && !isActive
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIndex(index);
                }
              }
            : undefined
        }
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
            <button
              type="button"
              className="rm-btn rm-btn-learn"
              tabIndex={isActive ? 0 : -1}
              disabled={!project.url}
              onClick={(e) => handleLaunch(e, project, index)}
            >
              Launch
            </button>
            <button
              type="button"
              className="rm-btn rm-btn-code"
              tabIndex={isActive ? 0 : -1}
              onClick={(e) => handleViewCode(e, project, index)}
            >
              View Code
              <ExternalArrowIcon size={12} />
            </button>
          </div>
        </footer>
      </article>
    );
  };

  return (
    <section
      className="projects-wrapper rm-wrapper"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="rm-section-head">
        <h2 id="projects-heading" className="rm-section-title">
          Projects
        </h2>
      </div>

      <div
        ref={layoutRef}
        className={`rm-layout${isCarousel ? " is-carousel" : " is-inline"}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-roledescription={isCarousel ? "carousel" : undefined}
        aria-label="Featured projects"
      >
        <div className="rm-row">
          {!isCarousel && (
            <div className="section-label jeans-red-tab rm-projects-tab" aria-hidden="true">
              <span className="section-title skills-title jeans-tab-text">Projects</span>
            </div>
          )}

          <div
            ref={trackRef}
            className={`rm-track${isDragging ? " is-dragging" : ""}`}
            onScroll={updateScrollEdges}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {projects.map(renderCard)}
          </div>
        </div>

        {!isCarousel && (
          <div className="rm-nav" role="group" aria-label="Scroll projects">
            <button
              type="button"
              className="rm-arrow"
              aria-label="Previous projects"
              disabled={!canScrollLeft}
              onClick={() => scrollRow(-1)}
            >
              <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="rm-arrow"
              aria-label="Next projects"
              disabled={!canScrollRight}
              onClick={() => scrollRow(1)}
            >
              <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        )}

        {isCarousel && (
          <div className="rm-dots" role="tablist" aria-label="Choose project">
            {projects.map((project, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={project.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show ${project.title}`}
                  className={`rm-dot${isSelected ? " is-active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
