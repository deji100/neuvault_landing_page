import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import styles from "@/components/specific/solutions/Solution.module.css";
import { buildMetadata } from "@/lib/seo";

const SUPPORT_EMAIL = "support@neuvault.app";
const EFFECTIVE_DATE = "February 23, 2026";

export const metadata: Metadata = buildMetadata({
  title: "Account Deletion: Delete Your Account and Data",
  description:
    "Learn how to delete your NeuVault account, what data is removed, what stays on your device, and how encrypted backups are handled.",
  path: "/account-deletion",
});

export default function AccountDeletionPage() {
  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={`${styles.wrap} ${styles.narrow}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">Account deletion</span>
        </nav>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>NeuVault Account Deletion</p>
          <h1>Delete Your Account and Data</h1>
          <p className={styles.lede}>
            This page explains how to request deletion of your NeuVault account and what
            data is deleted or retained.
          </p>
          <p className={styles.metaNote}>Effective date: {EFFECTIVE_DATE}</p>
        </header>

        <div className={styles.prose}>
          <section>
            <h2>How to delete your account in the app</h2>
            <ol>
              <li>Open the NeuVault app and sign in.</li>
              <li>Go to Settings.</li>
              <li>Tap Delete Account.</li>
              <li>Confirm the deletion prompt.</li>
            </ol>
            <p>
              Before you confirm, you can tell us why you&apos;re leaving. It&apos;s optional. We use your answer
              only to improve NeuVault, and we don&apos;t save your name or email with it.
            </p>
          </section>

          <section>
            <h2>Alternative request method</h2>
            <p>
              If you cannot access the app, email{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{" "}
              from your account email with the subject line: Account Deletion Request.
            </p>
          </section>

          <section>
            <h2>What data is deleted</h2>
            <ul>
              <li>Account profile data (email, username, account identifiers).</li>
              <li>Authentication and session records (OTP and refresh token records).</li>
              <li>Server-side billing/subscription linkage records tied to your account.</li>
              <li>Server-side notification and reminder records tied to your account.</li>
            </ul>
          </section>

          <section>
            <h2>What is not deleted by server account deletion</h2>
            <ul>
              <li>
                Your vault files and notes stored locally on your device are not removed by the
                server endpoint.
              </li>
              <li>
                Any encrypted backups you exported to your own cloud storage remain in that cloud
                account until you delete them there.
              </li>
            </ul>
          </section>

          <section>
            <h2>Retention</h2>
            <p>
              Account deletion is processed as soon as the request is confirmed. NeuVault does
              not keep active account records after deletion, except where retention is required
              by law or for legitimate security/compliance obligations. A minimal record that an account was
              deleted, including its email address, is kept in our security logs for 30 days to protect against
              fraud and abuse. After that, the email address and account identifiers are removed.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
