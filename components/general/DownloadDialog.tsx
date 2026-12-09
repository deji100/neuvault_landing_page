"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { ArrowUpRight, Puzzle, X } from "lucide-react";
import { FaAndroid, FaApple, FaWindows } from "react-icons/fa";

import { detectBrowser, extensionTargetFor, isMobileBrowser, type ExtensionTarget } from "@/lib/browserExtension";
import { pricingPlans } from "@/lib/pricing";
import {
  ANDROID_PLAY_STORE_URL,
  IOS_APP_STORE_URL,
  MACOS_APP_STORE_URL,
  WINDOWS_MICROSOFT_STORE_URL,
} from "@/lib/seo";

import styles from "./DownloadDialog.module.css";

type PlatformId = "mac" | "windows" | "iphone" | "android";

const PLATFORMS: { id: PlatformId; label: string; store: string; href: string; Icon: ComponentType<{ size?: number; "aria-hidden"?: boolean }> }[] = [
  { id: "mac", label: "Mac", store: "Mac App Store", href: MACOS_APP_STORE_URL, Icon: FaApple },
  { id: "windows", label: "Windows", store: "Microsoft Store", href: WINDOWS_MICROSOFT_STORE_URL, Icon: FaWindows },
  { id: "iphone", label: "iPhone and iPad", store: "App Store", href: IOS_APP_STORE_URL, Icon: FaApple },
  { id: "android", label: "Android", store: "Google Play", href: ANDROID_PLAY_STORE_URL, Icon: FaAndroid },
];

const FREE_CREDITS = pricingPlans.find((plan) => plan.id === "explorer")?.allowance ?? "500";

function detectPlatform(): PlatformId | null {
  const ua = navigator.userAgent;
  const touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/.test(ua) || touchMac) return "iphone";
  if (/Android/.test(ua)) return "android";
  if (/Macintosh|Mac OS X/.test(ua)) return "mac";
  if (/Windows/.test(ua)) return "windows";
  return null;
}

/** Links that used to scroll to the home page's download section. */
const isDownloadLink = (anchor: HTMLAnchorElement) => {
  const href = anchor.getAttribute("href") ?? "";
  return href === "#download" || href === "/#download";
};

/**
 * One download window for the whole site. Any link to #download (navbar, pricing, hero on an unknown device)
 * opens it instead of scrolling: the visitor's own platform first, the other three below, and on a computer
 * the Save to NeuVault extension for their browser.
 */
export default function DownloadDialog() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState<PlatformId | null>(null);
  const [extension, setExtension] = useState<ExtensionTarget | null>(null);

  useEffect(() => {
    setPlatform(detectPlatform());
    if (!isMobileBrowser()) setExtension(extensionTargetFor(detectBrowser()));

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest?.("a");
      if (!anchor || !isDownloadLink(anchor)) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    // Arriving on /#download from another site or an old link opens it too.
    if (window.location.hash === "#download") setOpen(true);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const ordered = platform ? [...PLATFORMS].sort((a, b) => Number(b.id === platform) - Number(a.id === platform)) : PLATFORMS;
  const [first, ...others] = ordered;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="download-dialog-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      {open && (
        <div className={styles.inner}>
          <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close">
            <X size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <div className={styles.logo} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="" width={56} height={56} />
          </div>
          <h2 id="download-dialog-title">Get NeuVault</h2>
          <p className={styles.sub}>Free to start, with {FREE_CREDITS} AI credits. Every feature included.</p>

          <a
            className={styles.primary}
            href={first.href}
            target="_blank"
            rel="noreferrer"
            data-download-location="download_dialog"
            data-platform-choice={first.id}
          >
            <first.Icon size={26} aria-hidden />
            <span>
              <small>{platform ? "For your device" : "Download"}</small>
              <strong>NeuVault for {first.label}</strong>
              <em>{first.store}</em>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>

          <p className={styles.alsoLabel}>Also on</p>
          <ul className={styles.others}>
            {others.map(({ id, label, store, href, Icon }, index) => (
              <li key={id} style={{ animationDelay: `${120 + index * 60}ms` }}>
                <a href={href} target="_blank" rel="noreferrer" data-download-location="download_dialog" data-platform-choice={id}>
                  <Icon size={18} aria-hidden />
                  <span>
                    <strong>{label}</strong>
                    <small>{store}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {extension && (
            <a
              className={styles.extension}
              href={extension.href}
              {...(extension.external ? { target: "_blank", rel: "noreferrer" } : {})}
              onClick={() => setOpen(false)}
            >
              <Puzzle size={17} aria-hidden="true" />
              <span>
                <strong>Save pages from {extension.browserName}</strong>
                <small>Save to NeuVault extension · {extension.action}</small>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}
