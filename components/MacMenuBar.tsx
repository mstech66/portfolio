import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FaApple,
  FaWifi,
  FaSearch,
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";
import { BsSliders } from "react-icons/bs";
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  FileText,
  Folder,
  Layers,
  RotateCw,
  Terminal,
} from "lucide-react";
import { portfolio } from "@/data/data";

const AppleIcon = FaApple as React.ElementType;
const WifiIcon = FaWifi as React.ElementType;
const SearchIcon = FaSearch as React.ElementType;
const GithubIcon = FaGithub as React.ElementType;
const LinkedinIcon = FaLinkedinIn as React.ElementType;
const EnvelopeIcon = FaEnvelope as React.ElementType;
const SlidersIcon = BsSliders as React.ElementType;

/** SF Symbols–style sun.min.fill / sun.max.fill */
function SfSunIcon({ size = 14, max = false }: { size?: number; max?: boolean }) {
  const r = max ? 4.2 : 3.8;
  const y1 = max ? 2.2 : 3.4;
  const y2 = max ? 5.2 : 5.8;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="cc-slider-icon"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r={r} fill="currentColor" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1="12"
          y1={y1}
          x2="12"
          y2={y2}
          stroke="currentColor"
          strokeWidth={max ? 2.2 : 2}
          strokeLinecap="round"
          transform={`rotate(${i * 45} 12 12)`}
        />
      ))}
    </svg>
  );
}

/** SF Symbols–style circle.lefthalf.filled / circle.righthalf.filled (macOS Appearance) */
function SfAppearanceIcon({
  size = 16,
  isDark = true,
}: {
  size?: number;
  isDark?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{
        display: "block",
        transform: `rotate(${isDark ? 0 : 180}deg)`,
        transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
    </svg>
  );
}

interface MacMenuBarProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function MacMenuBar({
  isDarkMode,
  onToggleDarkMode,
}: MacMenuBarProps) {
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const prefersReducedMotion = useReducedMotion();

  const appleMenuRef = useRef<HTMLDivElement>(null);
  const controlCenterRef = useRef<HTMLDivElement>(null);
  const ccPanelRef = useRef<HTMLDivElement>(null);

  // Update live clock every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const dayStr = now.toLocaleDateString("en-US", { weekday: "short" });
      const monthStr = now.toLocaleDateString("en-US", { month: "short" });
      const dateNum = now.getDate();
      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentDate(`${dayStr} ${monthStr} ${dateNum}`);
      setCurrentTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        appleMenuRef.current &&
        !appleMenuRef.current.contains(target)
      ) {
        setAppleMenuOpen(false);
      }
      if (
        controlCenterRef.current &&
        !controlCenterRef.current.contains(target) &&
        (!ccPanelRef.current || !ccPanelRef.current.contains(target))
      ) {
        setControlCenterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className="mac-menubar fixed top-0 left-0 right-0 w-full h-[28px] select-none z-[100] flex items-center justify-between px-3.5 text-[12.5px] font-medium"
      >
      {/* Left Menu Section */}
      <div className="flex items-center gap-1.5">
        {/* Apple Icon with Dropdown */}
        <div className="relative flex items-center" ref={appleMenuRef}>
          <button
            type="button"
            className="mac-menu-item mac-menu-item--icon"
            style={{
              backgroundColor: appleMenuOpen
                ? isDarkMode
                  ? "rgba(255, 255, 255, 0.16)"
                  : "rgba(0, 0, 0, 0.09)"
                : undefined,
            }}
            onClick={() => {
              setAppleMenuOpen((prev) => !prev);
              setControlCenterOpen(false);
            }}
            title="Apple Menu"
          >
            <AppleIcon size={14} style={{ display: "block", transform: "translateY(-1px)" }} />
          </button>

          {appleMenuOpen && (
            <div
              className="fixed left-2 sm:absolute sm:left-0 top-[34px] sm:top-[28px] min-w-[228px] max-w-[calc(100vw-16px)] rounded-xl p-1.5 animate-in fade-in zoom-in-95 duration-100 z-50"
              style={{
                backgroundColor: isDarkMode
                  ? "rgba(32, 34, 40, 0.88)"
                  : "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(32px) saturate(190%)",
                WebkitBackdropFilter: "blur(32px) saturate(190%)",
                border: isDarkMode
                  ? "1px solid rgba(255, 255, 255, 0.12)"
                  : "1px solid rgba(17, 24, 39, 0.1)",
                boxShadow: isDarkMode
                  ? "0 14px 36px rgba(0, 0, 0, 0.45)"
                  : "0 12px 32px rgba(17, 24, 39, 0.12)",
              }}
            >
              <button
                type="button"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => {
                  setAppleMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span>About Manthan Mevada</span>
              </button>
              <div
                className="my-1 mx-2 h-[1px]"
                style={{
                  backgroundColor: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(17, 24, 39, 0.08)",
                }}
              />
              <button
                type="button"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => {
                  onToggleDarkMode();
                  setAppleMenuOpen(false);
                }}
              >
                <span>Appearance: {isDarkMode ? "Dark Mode" : "Light Mode"}</span>
              </button>
              <button
                type="button"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => {
                  scrollTo(".skills-container");
                  setAppleMenuOpen(false);
                }}
              >
                <span>Tech Stack & Skills</span>
              </button>
              <button
                type="button"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => {
                  scrollTo(".projects-wrapper");
                  setAppleMenuOpen(false);
                }}
              >
                <span>Featured Projects</span>
              </button>
              <div
                className="my-1 mx-2 h-[1px]"
                style={{
                  backgroundColor: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(17, 24, 39, 0.08)",
                }}
              />
              <a
                href="https://github.com/mstech66"
                target="_blank"
                rel="noreferrer"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => setAppleMenuOpen(false)}
              >
                <span>GitHub Profile</span>
                <ArrowUpRight size={13} strokeWidth={2.1} className="opacity-55 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/manthanmevada"
                target="_blank"
                rel="noreferrer"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => setAppleMenuOpen(false)}
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight size={13} strokeWidth={2.1} className="opacity-55 shrink-0" aria-hidden="true" />
              </a>
              <div
                className="my-1 mx-2 h-[1px]"
                style={{
                  backgroundColor: isDarkMode
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(17, 24, 39, 0.08)",
                }}
              />
              <button
                type="button"
                className="w-full text-left px-2.5 py-1.5 rounded-[7px] flex items-center justify-between text-[13px] hover:bg-[#0062e3] hover:text-white transition-colors"
                onClick={() => {
                  window.location.reload();
                }}
              >
                <span>Restart Session...</span>
              </button>
            </div>
          )}
        </div>

        {/* App Title (Bold) */}
        <span className="inline-flex items-center h-[22px] font-bold px-2 pt-[2px] leading-none cursor-default">
          Portfolio
        </span>

        {/* macOS Menu Nav Items (Smooth responsive navigation) */}
        <div className="mac-nav-links">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mac-menu-item"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollTo(".downloads")}
            className="mac-menu-item"
          >
            Downloads
          </button>
          <button
            type="button"
            onClick={() => scrollTo(".skills-container")}
            className="mac-menu-item"
          >
            Skills
          </button>
          <button
            type="button"
            onClick={() => scrollTo(".projects-wrapper")}
            className="mac-menu-item"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => scrollTo("footer")}
            className="mac-menu-item"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Right Status / Control Center Section (matching macOS order) */}
      <div className="flex items-center gap-2.5">
        {/* Theme Toggle Button */}
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="mac-menu-item mac-menu-item--icon"
          title={`Switch to ${isDarkMode ? "Light" : "Dark"} Mode`}
          aria-label={`Switch to ${isDarkMode ? "Light" : "Dark"} Mode`}
        >
          <SfAppearanceIcon size={13} isDark={isDarkMode} />
        </button>

        <div className="mac-status-extra">
          {/* Battery Section (macOS pill battery, no %) */}
          <div
            className="inline-flex items-center h-[22px] px-1 cursor-default leading-none"
            title="Battery: 100% (Power Adapter Connected)"
          >
            <svg
              width="22"
              height="11"
              viewBox="0 0 22 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0"
              style={{ display: "block" }}
            >
              <rect
                x="0.75"
                y="0.75"
                width="18"
                height="9.5"
                rx="2.6"
                stroke="currentColor"
                strokeWidth="1.2"
                opacity="0.85"
              />
              <path
                d="M20 3.8C20.6 3.8 21 4.2 21 4.8V6.2C21 6.8 20.6 7.2 20 7.2V3.8Z"
                fill="currentColor"
                opacity="0.85"
              />
              <rect
                x="2.5"
                y="2.5"
                width="14.5"
                height="6"
                rx="1.3"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Wi-Fi Icon */}
          <div
            className="inline-flex items-center h-[22px] px-1 cursor-default leading-none"
            title="Wi-Fi: Connected"
          >
            <WifiIcon size={14} style={{ display: "block" }} />
          </div>

          {/* Spotlight Search Icon */}
          <button
            type="button"
            className="mac-menu-item mac-menu-item--icon"
            title="Spotlight Search"
            aria-label="Jump to Projects"
            onClick={() => scrollTo(".projects-wrapper")}
          >
            <SearchIcon size={12} style={{ display: "block" }} />
          </button>
        </div>

        {/* Control Center Toggle */}
        <div className="relative flex items-center" ref={controlCenterRef}>
          <button
            type="button"
            className="mac-menu-item mac-menu-item--icon"
            style={
              controlCenterOpen
                ? {
                    backgroundColor: isDarkMode
                      ? "rgba(255, 255, 255, 0.18)"
                      : "rgba(17, 24, 39, 0.1)",
                  }
                : undefined
            }
            onClick={() => {
              setControlCenterOpen((prev) => !prev);
              setAppleMenuOpen(false);
            }}
            title="Control Center"
          >
            <SlidersIcon size={13} style={{ display: "block" }} />
          </button>
        </div>

        {/* Live Clock Display */}
        <span
          className="mac-menu-item inline-flex items-center gap-2 text-[12px] font-medium px-1.5 cursor-default whitespace-nowrap"
          style={{ letterSpacing: "0.005em", fontVariantNumeric: "tabular-nums" }}
          title="Current System Time"
        >
          <span>{currentDate || "Sun Dec 27"}</span>
          <span>{currentTime || "10:52 AM"}</span>
        </span>
      </div>
    </header>

      {/* Rendered outside <header> so backdrop-filter blurs the page directly */}
      <AnimatePresence>
        {controlCenterOpen && (
          <motion.div
            key="control-center-panel"
            ref={ccPanelRef}
            className={`cc-panel${isDarkMode ? " is-dark" : ""}`}
            role="dialog"
            aria-label="Control Center"
            style={{ transformOrigin: "center center" }}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
          {/* Row 1: Connectivity + Profile card */}
          <div className="cc-row-top">
            <div className="cc-left-stack">
              <div className="cc-glass cc-wifi-pill" title="Connected">
                <span className="cc-icon-badge is-active" aria-hidden="true">
                  <WifiIcon size={15} />
                </span>
                <div className="cc-pill-text">
                  <strong>Wi-Fi</strong>
                  <span>Connected</span>
                </div>
              </div>

              <div className="cc-pair">
                <a
                  href={portfolio.links.github.href}
                  target="_blank"
                  rel="noreferrer"
                  className="cc-glass cc-circle cc-circle-active"
                  title="GitHub"
                  aria-label="GitHub"
                  onClick={() => setControlCenterOpen(false)}
                >
                  <GithubIcon size={20} />
                </a>
                <a
                  href={portfolio.links.linkedin.href}
                  target="_blank"
                  rel="noreferrer"
                  className="cc-glass cc-circle cc-circle-active"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                  onClick={() => setControlCenterOpen(false)}
                >
                  <LinkedinIcon size={20} />
                </a>
              </div>
            </div>

            {/* Profile / Quick Actions card (Music-tile layout) */}
            <div className="cc-glass cc-profile-card">
              <img
                src="/assets/previews/app_mori.png"
                alt=""
                className="cc-profile-art"
                draggable={false}
              />
              <div className="cc-profile-meta">
                <strong>Manthan</strong>
                <span>Software Engineer</span>
              </div>
              <div className="cc-profile-actions">
                <a
                  href={portfolio.links.email.href}
                  className="cc-mini-btn"
                  title="Email"
                  aria-label="Email Manthan"
                  onClick={() => setControlCenterOpen(false)}
                >
                  <EnvelopeIcon size={14} />
                </a>
                <a
                  href={portfolio.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cc-mini-btn"
                  title="Resume"
                  aria-label="Open Resume"
                  onClick={() => setControlCenterOpen(false)}
                >
                  <FileText size={16} strokeWidth={2.2} />
                </a>
                <a
                  href={portfolio.links.x.href}
                  target="_blank"
                  rel="noreferrer"
                  className="cc-mini-btn"
                  title="X / Twitter"
                  aria-label="X / Twitter"
                  onClick={() => setControlCenterOpen(false)}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Row 2: Appearance toggle pill + Downloads & Skills circles */}
          <div className="cc-row-mid">
            <button
              type="button"
              className={`cc-glass cc-focus-pill${isDarkMode ? " is-on" : ""}`}
              onClick={onToggleDarkMode}
            >
              <span className="cc-focus-icon" aria-hidden="true">
                <SfAppearanceIcon size={22} isDark={isDarkMode} />
              </span>
              <div className="cc-pill-text">
                <strong>Dark Mode</strong>
                <span>{isDarkMode ? "On" : "Off"}</span>
              </div>
            </button>

            <div className="cc-pair">
              <button
                type="button"
                className="cc-glass cc-circle cc-circle-match"
                title="Downloads"
                aria-label="Go to Downloads"
                onClick={() => {
                  scrollTo(".downloads");
                  setControlCenterOpen(false);
                }}
              >
                <Folder size={20} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="cc-glass cc-circle cc-circle-match"
                title="Skills"
                aria-label="Go to Skills"
                onClick={() => {
                  scrollTo(".skills-container");
                  setControlCenterOpen(false);
                }}
              >
                <Code2 size={20} strokeWidth={1.9} />
              </button>
            </div>
          </div>

          {/* Row 3: Interactive Display brightness slider */}
          <div className="cc-glass cc-slider-card">
            <span className="cc-slider-title">Display</span>
            <div className="cc-slider-row">
              <SfSunIcon size={13} />
              <input
                type="range"
                min={35}
                max={100}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="cc-range"
                style={{ "--cc-val": `${((brightness - 35) / 65) * 100}%` } as React.CSSProperties}
                aria-label="Display brightness"
              />
              <SfSunIcon size={18} max />
            </div>
          </div>

          {/* Row 4: Quick action circles */}
          <div className="cc-row-bottom">
            <button
              type="button"
              className="cc-glass cc-circle cc-circle-sm"
              title="Projects"
              aria-label="Go to Projects"
              onClick={() => {
                scrollTo(".projects-wrapper");
                setControlCenterOpen(false);
              }}
            >
              <Layers size={20} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="cc-glass cc-circle cc-circle-sm"
              title="Terminal"
              aria-label="Go to Terminal"
              onClick={() => {
                scrollTo("footer");
                setControlCenterOpen(false);
              }}
            >
              <Terminal size={20} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="cc-glass cc-circle cc-circle-sm"
              title="Reload page"
              aria-label="Reload page"
              onClick={() => window.location.reload()}
            >
              <RotateCw size={20} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              className="cc-glass cc-circle cc-circle-sm"
              title="Back to top"
              aria-label="Scroll to top"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setControlCenterOpen(false);
              }}
            >
              <ArrowUp size={20} strokeWidth={2.1} />
            </button>
          </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen brightness dimmer overlay controlled by Display slider */}
      {brightness < 100 && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background: `rgba(0, 0, 0, ${((100 - brightness) / 65) * 0.52})`,
            pointerEvents: "none",
            zIndex: 9999,
          }}
        />
      )}
    </>
  );
}
