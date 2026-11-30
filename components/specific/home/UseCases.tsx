"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import UseCaseFlow from "@/components/specific/use-cases/UseCaseFlow";
import { useCaseIcons } from "@/components/specific/use-cases/icons";
import { emitMarketingEvent, setMarketingWorkflow } from "@/lib/marketing-events";
import { workflows } from "@/lib/workflows";

import styles from "./UseCases.module.css";

/** Pick a need, see in one glance what you save and what you get back. */
export default function UseCases() {
  const [selected, setSelected] = useState(workflows[0]);

  const choose = (next: (typeof workflows)[number]) => {
    if (next.id === selected.id) return;
    setSelected(next);
    setMarketingWorkflow(next.id);
    emitMarketingEvent({ event: "workflow_selected", workflow_id: next.id, surface: "home" });
  };

  return (
    <section id="use-cases" className={styles.section} aria-labelledby="use-cases-title">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>What people use it for</p>
        <h2 id="use-cases-title">The things you can&apos;t afford <span>to lose track of.</span></h2>
      </div>

      <ul className={styles.chips} aria-label="Choose a use case">
        {workflows.map((workflow) => {
          const Icon = useCaseIcons[workflow.icon];
          return (
            <li key={workflow.id}>
              <button type="button" aria-pressed={workflow.id === selected.id} aria-controls="use-case-panel" onClick={() => choose(workflow)}>
                <Icon size={16} aria-hidden="true" />
                {workflow.label}
              </button>
            </li>
          );
        })}
      </ul>

      <div id="use-case-panel" className={styles.panel} aria-live="polite">
        <div className={styles.copy}>
          <p className={styles.audience}>{selected.audience}</p>
          <h3>{selected.headline}</h3>
          <p>{selected.description}</p>
          <Link href={`/use-cases/${selected.id}`} className={styles.more} data-workflow-id={selected.id}>
            See how it works <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <UseCaseFlow key={selected.id} workflow={selected} />
      </div>

      <p className={styles.all}><Link href="/use-cases">All use cases <ArrowRight size={14} aria-hidden="true" /></Link></p>
    </section>
  );
}
