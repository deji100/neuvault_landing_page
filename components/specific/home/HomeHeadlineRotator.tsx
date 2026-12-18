"use client";

import { useEffect, useState } from "react";

import styles from "./HomeHeadlineRotator.module.css";

/**
 * The desktop app's Home headline, word for word and in the same order
 * (updv-desktop src/lib/homeHeadlines.ts), so a visitor who installs is greeted
 * by the lines they read here. Keep the two in step.
 * Line 6 promises no automatic links; line 7 says "handing your files to",
 * not "stop paying for".
 */
const ENTRIES: ReadonlyArray<{ text: string; detail?: string }> = [
  { text: "Stop sorting files by hand." },
  { text: "Stop getting frustrated finding documents." },
  { text: "Stop losing your best research from ChatGPT and Claude." },
  { text: "Stop losing reminders in your documents." },
  { text: "Stop hunting for the file you need to share." },
  { text: "Stop losing track of how your ideas connect." },
  { text: "Stop handing your files to cloud storage.", detail: "Keep your own backup, locked with a Recovery Key only you hold." },
];

/** One stable sentence for screen readers instead of a changing line. */
const LABEL = ENTRIES.map((e) => (e.detail ? `${e.text} ${e.detail}` : e.text)).join(" ");

/**
 * One line at a time, the app's timing: 450ms in, 2.6s hold, 450ms out.
 * Every line shares one grid cell, so the height never jumps. It only moves
 * while the tab is visible; reduced motion fades instead of sliding.
 */
export default function HomeHeadlineRotator() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <div className={styles.headline} data-running={visible ? "true" : "false"}>
      <p className={styles.srOnly}>{LABEL}</p>
      <div className={styles.window} aria-hidden="true">
        {ENTRIES.map(({ text, detail }, i) => (
          <div
            key={visible && i === index ? `${text}-${index}-run` : text}
            className={`${styles.line}${i === index ? ` ${styles.current}` : ""}`}
            onAnimationEnd={(event) => {
              if (i === index && event.target === event.currentTarget && visible) {
                setIndex((n) => (n + 1) % ENTRIES.length);
              }
            }}
          >
            <p className={styles.text}>
              <span className={styles.stop}>Stop</span>
              {text.slice("Stop".length)}
            </p>
            {detail ? <p className={styles.detail}>{detail}</p> : null}
          </div>
        ))}
      </div>
      <div className={styles.dots} aria-hidden="true">
        {ENTRIES.map(({ text }, i) => <i key={text} className={i === index ? styles.dotOn : undefined} />)}
      </div>
    </div>
  );
}
