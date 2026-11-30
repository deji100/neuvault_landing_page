import { ArrowRight, BellPlus, BellRing, CalendarCheck, FileText, MessageSquareText, Search, Sparkles } from "lucide-react";

import type { Workflow } from "@/lib/workflows";

import styles from "./UseCaseFlow.module.css";

const outcomeIcons = { reminder: BellRing, task: CalendarCheck, search: Search, answer: MessageSquareText } as const;

/**
 * One use case in three beats: what you save, what happens to it, what you get back.
 * A small picture of the idea, not a screenshot: the real screens are in the demos above it.
 */
export default function UseCaseFlow({ workflow }: { workflow: Workflow }) {
  const Outcome = outcomeIcons[workflow.gets.kind];

  return (
    <div className={styles.wrap}>
    <ol className={styles.flow} aria-label={`${workflow.linkLabel}: what you save and what you get`}>
      <li className={styles.tile}>
        <p className={styles.label}>You save</p>
        <ul className={styles.files}>
          {workflow.saves.map((item) => (
            <li key={item}><FileText size={14} aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </li>
      <li className={styles.arrow} aria-hidden="true"><ArrowRight size={18} /></li>
      <li className={`${styles.tile} ${styles.found}`}>
        <p className={styles.label}><Sparkles size={12} aria-hidden="true" />{workflow.finds.heading ?? "NeuVault AI finds"}</p>
        <p className={styles.value}>{workflow.finds.value}</p>
        <p className={styles.meta}>{workflow.finds.label} · {workflow.finds.source}</p>
      </li>
      <li className={styles.arrow} aria-hidden="true"><ArrowRight size={18} /></li>
      <li className={`${styles.tile} ${styles.got}`} data-kind={workflow.gets.kind}>
        <p className={styles.label}>You get</p>
        <p className={styles.outcome}><span aria-hidden="true"><Outcome size={15} /></span>{workflow.gets.title}</p>
        <p className={styles.meta}>{workflow.gets.note}</p>
      </li>
    </ol>
    {/* True of every use case: dates are caught for you, and you can always add your own. */}
    <ul className={styles.reminders} aria-label="How reminders work">
      <li><BellRing size={15} aria-hidden="true" /><span><strong>Automatic.</strong> NeuVault AI detects future dates in what you save and sets the reminders for you.</span></li>
      <li><BellPlus size={15} aria-hidden="true" /><span><strong>Yours too.</strong> Set your own reminder on anything, for any date, once or repeating.</span></li>
    </ul>
    </div>
  );
}
