import { comparisonPages } from "@/lib/comparisons";
import { guidePages } from "@/lib/guides";
import { workflows } from "@/lib/workflows";
import { SHOW_VIDEOS } from "@/lib/youtube-videos";

export type SiteLink = { href: string; label: string };
export type SiteLinkGroup = { title: string; links: SiteLink[] };

/**
 * Every page a visitor (or a search engine) should be able to reach from anywhere.
 * The footer renders these groups; anything else that needs the site's page list
 * (a site map page, a menu) should read them from here instead of keeping its own.
 * Link text names what the page is about, in the words people search for.
 */
export const featureLinks: SiteLink[] = [
  { href: "/document-expiry-reminder-app", label: "Document expiry reminder app" },
  { href: "/passport-visa-expiry-reminder", label: "Passport and visa expiry reminders" },
  { href: "/scan-and-organize-documents", label: "Scan and organize documents" },
  { href: "/document-organization", label: "Document organization app" },
  { href: "/document-storage-retrieval", label: "Document storage and search" },
  { href: "/digital-personal-document-vault", label: "Digital document vault" },
  { href: "/secure-document-backup", label: "Encrypted document backup" },
  { href: "/voice-note-transcription", label: "Voice note transcription" },
  { href: "/notes-export", label: "Export notes to PDF and Word" },
];

export const worksWithLinks: SiteLink[] = [
  { href: "/connectors", label: "ChatGPT and Claude" },
  { href: "/meeting-notes-without-a-bot", label: "Meeting notes without a bot" },
  { href: "/save-from-browser", label: "Save pages from your browser" },
  { href: "/how-to-use-extension", label: "How to use Save to NeuVault" },
];

export const useCaseLinks: SiteLink[] = workflows.map((workflow) => ({ href: `/use-cases/${workflow.id}`, label: workflow.linkLabel }));
export const guideLinks: SiteLink[] = guidePages.map((guide) => ({ href: `/guides/${guide.slug}`, label: guide.metaTitle }));
export const compareLinks: SiteLink[] = comparisonPages.map((page) => ({ href: `/compare/${page.slug}`, label: `NeuVault vs ${page.competitor}` }));

export const siteLinkGroups: SiteLinkGroup[] = [
  { title: "What it does", links: featureLinks },
  { title: "Works with", links: worksWithLinks },
  { title: "Use cases", links: useCaseLinks },
  { title: "Guides", links: guideLinks },
  { title: "Compare", links: compareLinks },
];

export const companyLinks: SiteLink[] = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/business", label: "Business" },
  { href: "/guides", label: "Help" },
  { href: "/faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
  ...(SHOW_VIDEOS ? [{ href: "/videos", label: "Videos" }] : []),
  { href: "/feedback", label: "Feedback" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks: SiteLink[] = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/terms-and-conditions", label: "Terms" },
  { href: "/refund-policy", label: "Refunds" },
  { href: "/account-deletion", label: "Delete account" },
];
