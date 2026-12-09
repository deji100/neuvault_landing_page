"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Download, Puzzle, X } from "lucide-react";
import { SiArc, SiBrave, SiFirefoxbrowser, SiGooglechrome, SiOpera, SiSafari, SiVivaldi } from "react-icons/si";
import { TbBrandEdge } from "react-icons/tb";

import { detectBrowser, extensionTargetFor, isMobileBrowser, type BrowserKind, type ExtensionTarget } from "@/lib/browserExtension";

const ICONS: Partial<Record<BrowserKind, ComponentType<{ size?: number; "aria-hidden"?: boolean }>>> = {
  chrome: SiGooglechrome,
  edge: TbBrandEdge,
  brave: SiBrave,
  opera: SiOpera,
  vivaldi: SiVivaldi,
  arc: SiArc,
  firefox: SiFirefoxbrowser,
  safari: SiSafari,
};

const HELP_PAGES = new Set(["/save-from-browser", "/how-to-use-extension"]);
/** Set once the visitor closes the panel; after that it only opens on hover or click. */
const DISMISSED_KEY = "nv-extension-panel-closed";

/**
 * A round extension button in the bottom-left corner of every page. Hover or
 * click opens it into "Download extension" (for the visitor's own browser) and
 * "Learn how to use it" (its own page). Hidden on phones (no extensions
 * there) and on the two help pages.
 */
export default function ExtensionFab() {
  const pathname = usePathname();
  const [target, setTarget] = useState<ExtensionTarget | null>(null);
  const [open, setOpen] = useState(false);
  // Open by default (after a short delay) so visitors learn the extension exists, until they close it.
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isMobileBrowser()) return;
    setTarget(extensionTargetFor(detectBrowser()));
    let dismissed = false;
    try { dismissed = localStorage.getItem(DISMISSED_KEY) === "1"; } catch {}
    if (dismissed) return;
    const timer = window.setTimeout(() => setPinned(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setPinned(false);
    setOpen(false);
    try { localStorage.setItem(DISMISSED_KEY, "1"); } catch {}
  };
  const shown = open || pinned;

  // Close on Escape or a click elsewhere, for the click-opened state. The default-open panel waits for its close button.
  useEffect(() => {
    if (!open || pinned) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, pinned]);

  useEffect(() => setOpen(false), [pathname]);

  if (!target || HELP_PAGES.has(pathname)) return null;

  const Icon = ICONS[target.browser] || Puzzle;

  return (
    <div
      ref={rootRef}
      className="extension-fab"
      data-open={shown ? "true" : "false"}
      data-pinned={pinned ? "true" : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="extension-fab-trigger"
        aria-expanded={shown}
        aria-controls="extension-fab-panel"
        aria-label={`Save to NeuVault for ${target.browserName}`}
        title="Save to NeuVault browser extension"
        onClick={() => (pinned ? dismiss() : setOpen((value) => !value))}
      >
        <Icon size={20} aria-hidden />
      </button>
      <div id="extension-fab-panel" className="extension-fab-panel" hidden={!shown} role="dialog" aria-label="Save to NeuVault extension">
        <div className="extension-fab-head">
          <p className="extension-fab-title">Save pages from {target.browserName}</p>
          <button type="button" className="extension-fab-close" onClick={dismiss} aria-label="Close">
            <X size={15} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
        <a
          className="extension-fab-action is-primary"
          href={target.href}
          {...(target.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <Download size={16} aria-hidden="true" />
          <span>
            <strong>Download extension</strong>
            <small>{target.action}</small>
          </span>
        </a>
        <Link className="extension-fab-action" href="/how-to-use-extension">
          <BookOpen size={16} aria-hidden="true" />
          <span>
            <strong>Learn how to use it</strong>
            <small>Save pages and links in one click</small>
          </span>
        </Link>
      </div>
    </div>
  );
}
