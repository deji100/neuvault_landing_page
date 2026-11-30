// Shared by the animation and desktop presentation so submission, the Queue
// badge and the resulting folder count change at the same moment.
// The PDF scene (pdfDone to queueReturn) sits inside the Queue chapter. It finishes
// before Note & Voice opens, so the recording's own scenes keep their order and spacing.
const PDF_SCENE = 11500;
export const CAPTURE_TIMELINE = {
  duration: 86000 + PDF_SCENE,
  homeStart: 2000,
  autoImportOpen: 2400,
  queueStart: 8000,
  // Second queue item: a PDF that is organized, found in its folder, opened and previewed.
  pdfDone: 9800,
  pdfVault: 11200,
  policyGroupOpen: 12600,
  policySubgroupOpen: 14000,
  docDetails: 15400,
  docPreview: 18800,
  docClose: 23000,
  queueReturn: 24000,
  notesStart: 14000 + PDF_SCENE,
  titleStart: 15500 + PDF_SCENE,
  bodyStart: 17800 + PDF_SCENE,
  audioImported: 6500,
  // This is a scripted demo, not a live transcription request. Keep the full
  // visible loading sequence within two seconds of opening Note & Voice.
  transcriptReady: 15500 + PDF_SCENE,
  summaryReady: 16000 + PDF_SCENE,
  audioPlayback: 17000 + PDF_SCENE,
  noteSaved: 50000 + PDF_SCENE,
  vaultStart: 50000 + PDF_SCENE,
  noteComplete: 50000 + PDF_SCENE,
  entertainmentOpen: 54000 + PDF_SCENE,
  podcastsOpen: 58000 + PDF_SCENE,
  documentOpen: 62000 + PDF_SCENE,
} as const;

export const DEVELOPMENT_NOTE_TITLE = "Reliable API delivery";
export const DEVELOPMENT_NOTE = `Goal
Build a reliable API that keeps customer data consistent and makes failures easy to diagnose.

Architecture
Use React and TypeScript for the client, a versioned REST API, and PostgreSQL for durable records. Run slow imports in background workers so requests stay responsive.

Implementation plan
• Validate requests and return clear error messages.
• Make retries safe with idempotency keys.
• Add integration tests for timeouts and duplicate requests.
• Track request IDs, queue depth, and processing failures.

Release checklist
Review the migration, test the rollback, and deploy to staging before production.`;

export const TRANSCRIPT_TITLE = "Reality Life Interview: The Dynasty UConn Huskies";
export const RECORDING_FILE = TRANSCRIPT_TITLE + ".mp3";

export const POLICY_FILE = "Car insurance policy 2026-27.pdf";
// Where the real taxonomy files a car insurance policy (updv-server app/data/taxonomy.json).
export const POLICY_GROUP = "Insurance";
export const POLICY_SUBGROUP = "Vehicle Insurance Record";
/** Tour time runs a little faster than the clock on the wall. */
export const TOUR_RATE = 1.2;
