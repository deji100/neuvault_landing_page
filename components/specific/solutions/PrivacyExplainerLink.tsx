import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./PrivacyExplainerLink.module.css";

/** The blue button to the plain-language privacy, backups and imports page, used under page intros. */
export default function PrivacyExplainerLink() {
  return (
    <Link className={styles.link} href="/privacy-and-backups">
      Privacy, backups and imports, in plain words <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
