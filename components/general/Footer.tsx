import Link from "next/link";
import type { IconType } from "react-icons";
import { FaInstagram, FaLinkedin, FaThreads, FaXTwitter, FaYoutube } from "react-icons/fa6";

import AppLogo from "./AppLogo";
import { AnalyticsPreferencesButton, FooterGate } from "./FooterClient";
import DownloadLink from "@/components/specific/compare/DownloadLink";
import { SOCIAL_LINKS } from "@/lib/seo";
import { companyLinks, legalLinks, siteLinkGroups, type SiteLinkGroup } from "@/lib/siteLinks";

import styles from "./Footer.module.css";

/**
 * The site footer. The root layout renders it once, so every page gets it; it needs no props.
 * Pass `groups` only to show a different set of link columns (lib/siteLinks.ts holds the default).
 */
const SOCIAL_ICONS: Record<(typeof SOCIAL_LINKS)[number]["name"], IconType> = {
  Instagram: FaInstagram,
  X: FaXTwitter,
  Threads: FaThreads,
  YouTube: FaYoutube,
  LinkedIn: FaLinkedin,
};

const PRODUCT_HUNT_URL = "https://www.producthunt.com/products/neuvault?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-neuvault";

export default function Footer({ groups = siteLinkGroups }: { groups?: SiteLinkGroup[] }) {
  const year = new Date().getFullYear();

  return (
    <FooterGate>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.top}>
            <div className={styles.brand}>
              <Link href="/" className={styles.logo}>
                <AppLogo size={30} />
                NeuVault
              </Link>
              <p>Your notes, files and recordings, organized for you. Local-first on Mac, Windows, iPhone and Android.</p>
              <DownloadLink className={styles.download} location="footer">
                Download free
              </DownloadLink>
              <ul className={styles.company}>
                {companyLinks.map((link) => (
                  <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                ))}
              </ul>
              <ul className={styles.social} aria-label="NeuVault on social media">
                {SOCIAL_LINKS.map(({ name, url }) => {
                  const Icon = SOCIAL_ICONS[name];
                  return (
                    <li key={name}>
                      <a href={url} target="_blank" rel="noopener noreferrer me" aria-label={`NeuVault on ${name}`} title={name}>
                        <Icon aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              {/* Product Hunt's own badge, at a smaller size so the column stays quiet; one picture per theme. */}
              <a className={styles.hunt} href={PRODUCT_HUNT_URL} target="_blank" rel="noopener noreferrer">
                {(["light", "dark"] as const).map((theme) => (
                  // eslint-disable-next-line @next/next/no-img-element -- a remote SVG that Product Hunt updates itself
                  <img key={theme} data-theme-art={theme} loading="lazy" width={188} height={41}
                    alt="NeuVault on Product Hunt: a smarter Finder and File Explorer that organizes itself"
                    src={`https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1329455&theme=${theme}`} />
                ))}
              </a>
            </div>

            <nav className={styles.columns} aria-label="Site">
              {groups.map((group) => (
                <div key={group.title}>
                  <p className={styles.colTitle}>{group.title}</p>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className={styles.bottom}>
            <span>© {year} NeuVault</span>
            <ul>
              {legalLinks.map((link) => (
                <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
              ))}
              <li><AnalyticsPreferencesButton /></li>
            </ul>
          </div>
        </div>
      </footer>
    </FooterGate>
  );
}
