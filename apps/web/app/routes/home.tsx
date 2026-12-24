import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { MetaFunction } from "react-router";
import ArrowDown from "@sketchicon/lucide/icons/arrow-down";
import Check from "@sketchicon/lucide/icons/check";
import Copy from "@sketchicon/lucide/icons/copy";
import Search from "@sketchicon/lucide/icons/search";
import SunMedium from "@sketchicon/lucide/icons/sun-medium";
import { SketchIcon } from "sketchicon/runtime";

import type { FrameworkSelection } from "../icon-library/IconLibrary";
import { GithubMark, NpmMark } from "../components/BrandMarks";
import { RoughBox, RoughTag } from "../components/RoughBox";
import { FrameworkPicker } from "../install/FrameworkPicker";
import {
  initializeCommand,
  packageManagers,
  type InstallTarget,
  type PackageManagerId,
} from "../install/frameworks";
import { palette } from "../theme";
import { formattedIconCount } from "../generated/stats";

const IconLibrary = lazy(() => import("../icon-library/IconLibrary"));

export const meta: MetaFunction = () => [
  { title: "SketchIcon · Hand-drawn icons for web and native apps" },
  {
    name: "description",
    content: `${formattedIconCount} hand-drawn SVG icons for React, Next.js, Vue, Nuxt, Preact, vanilla JavaScript, React Native and Expo.`,
  },
];

function IconLibraryBoundary(props: FrameworkSelection) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const boundaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = boundaryRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="library-boundary" ref={boundaryRef}>
      {shouldLoad ? (
        <Suspense fallback={<LibraryFallback />}>
          <IconLibrary {...props} />
        </Suspense>
      ) : (
        <LibraryFallback />
      )}
    </div>
  );
}

function LibraryFallback() {
  return <div className="library-fallback" aria-label="Loading icon library">Preparing the icon library...</div>;
}

export default function Home() {
  const [installCopyState, setInstallCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [packageManager, setPackageManager] = useState<PackageManagerId>("pnpm");
  const [framework, setFramework] = useState<InstallTarget>("auto");
  const activeCommand = initializeCommand(packageManager, framework);

  function selectPackageManager(id: PackageManagerId) {
    setPackageManager(id);
    setInstallCopyState("idle");
  }

  function selectFramework(choice: InstallTarget) {
    setFramework(choice);
    setInstallCopyState("idle");
  }

  async function copyInstall() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(activeCommand);
      setInstallCopyState("copied");
    } catch {
      setInstallCopyState("failed");
    }
    window.setTimeout(() => setInstallCopyState("idle"), 1600);
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="sketchicon home">
          <img src="/logo.svg" alt="" />
          sketchicon
        </a>
        <nav className="social-links" aria-label="Project links">
          <a href="https://github.com/MayankBansal12/sketchicon" target="_blank" rel="noreferrer" aria-label="View GitHub repo" data-tooltip="View GitHub repo">
            <GithubMark />
          </a>
          <a href="https://www.npmjs.com/package/sketchicon" target="_blank" rel="noreferrer" aria-label="Visit npm package" data-tooltip="Visit npm package">
            <NpmMark />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="floating-card floating-card-left" aria-hidden="true">
            <RoughBox seed={7} fill={palette.highlight} />
            <SketchIcon icon={Search} size={64} roughness={1.4} />
          </div>
          <div className="floating-card floating-card-right" aria-hidden="true">
            <RoughBox seed={13} fill={palette.lilac} />
            <SketchIcon icon={SunMedium} size={64} roughness={1.4} />
          </div>

          <p className="hero-note">{formattedIconCount} icons · Lucide + Hugeicons</p>
          <h1 id="hero-heading">Icons that feel<br />drawn, not generated.</h1>
          <p className="hero-copy">
            Slide from crisp lines to a loose sketch. Copy the code for your framework.
          </p>
          <div className="install-block">
            <div className="install-controls">
              <div className="install-tabs" role="group" aria-label="Package manager">
                {packageManagers.map((manager, index) => {
                  const active = manager.id === packageManager;
                  return (
                    <button
                      key={manager.id}
                      className={`install-tab${active ? " active" : ""}`}
                      type="button"
                      onClick={() => selectPackageManager(manager.id)}
                      aria-pressed={active}
                    >
                      <RoughTag
                        seed={11 + index * 9}
                        fill={active ? palette.accentWash : palette.surface}
                        stroke={active ? palette.accent : palette.line}
                      />
                      <span>{manager.label}</span>
                    </button>
                  );
                })}
              </div>
              <span className="control-divider" aria-hidden="true" />
              <FrameworkPicker context="install" value={framework} onChange={selectFramework} />
            </div>
            <button
              className="install-command"
              type="button"
              onClick={copyInstall}
              aria-label={`Copy install command: ${activeCommand}`}
            >
              <RoughBox seed={19} fill={palette.accent} stroke={palette.accentStrong} />
              <span className="prompt">$</span>
              <code>{activeCommand}</code>
              <span className="install-copy-state" aria-live="polite">
                <SketchIcon icon={installCopyState === "copied" ? Check : Copy} size={18} roughness={0.8} />
                <span>{installCopyState === "copied" ? "Copied" : installCopyState === "failed" ? "Try again" : "Copy"}</span>
              </span>
            </button>
          </div>
          <div className="hero-links">
            <p className="agent-note">
              For coding agents, see <a href="/llms.txt">llms.txt</a>
            </p>
            <div className="hero-jumps">
              <a
                className="browse-link"
                href="https://github.com/MayankBansal12/sketchicon#installation"
                target="_blank"
                rel="noreferrer"
              >
                Installation guide
              </a>
              <a className="browse-link" href="#icons">
                Browse icons
                <SketchIcon icon={ArrowDown} size={16} roughness={1} />
              </a>
            </div>
          </div>
        </section>

        <section className="icon-library" id="icons" aria-labelledby="icons-heading">
          <div className="section-heading">
            <p className="section-number">01 / The library</p>
            <h2 id="icons-heading">Pick one. Make it yours.</h2>
            <p>Search both icon packs and preview your changes as you go.</p>
          </div>
          <IconLibraryBoundary framework={framework === "auto" ? "react" : framework} onFrameworkChange={selectFramework} />
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <img src="/logo.svg" alt="" />
          <span>sketchicon</span>
        </div>
        <p>
            built by <a className="footer-link" href="https://mayank.fyi" target="_blank" rel="noreferrer">mayank</a>
        </p>
        <p className="attribution">
          credit to <a className="footer-link" href="https://lucide.dev" target="_blank" rel="noreferrer">Lucide</a>, <a className="footer-link" href="https://hugeicons.com" target="_blank" rel="noreferrer">Hugeicons</a>, and <a className="footer-link" href="https://feathericons.com" target="_blank" rel="noreferrer">Feather</a> · inspired by <a className="footer-link" href="https://excalidraw.com/" target="_blank" rel="noreferrer">Excalidraw</a>
        </p>
      </footer>
    </div>
  );
}
