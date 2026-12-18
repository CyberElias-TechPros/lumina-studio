export type CvssMetric = "AV" | "AC" | "PR" | "UI" | "S" | "C" | "I" | "A";
export type CvssScope = "U" | "C";
export type CvssLevel = "N" | "L" | "H";
export type CvssAttackVector = "N" | "A" | "L" | "P";
export type CvssComplexity = "L" | "H";
export type CvssPrivileges = "N" | "L" | "H";
export type CvssUserInteraction = "N" | "R";

export type Cvss31Metrics = {
  AV: CvssAttackVector;
  AC: CvssComplexity;
  PR: CvssPrivileges;
  UI: CvssUserInteraction;
  S: CvssScope;
  C: CvssLevel;
  I: CvssLevel;
  A: CvssLevel;
};

export type CvssSeverity = "None" | "Low" | "Medium" | "High" | "Critical";

const ATTACK_VECTOR: Record<CvssAttackVector, number> = {
  N: 0.85,
  A: 0.62,
  L: 0.55,
  P: 0.2,
};
const ATTACK_COMPLEXITY: Record<CvssComplexity, number> = { L: 0.77, H: 0.44 };
const PRIVILEGES_UNCHANGED: Record<CvssPrivileges, number> = { N: 0.85, L: 0.62, H: 0.27 };
const PRIVILEGES_CHANGED: Record<CvssPrivileges, number> = { N: 0.85, L: 0.68, H: 0.5 };
const USER_INTERACTION: Record<CvssUserInteraction, number> = { N: 0.85, R: 0.62 };
const IMPACT: Record<CvssLevel, number> = { N: 0, L: 0.22, H: 0.56 };

/** CVSS v3.1 Roundup: round upward to one decimal, with a precision guard. */
function roundUp(value: number): number {
  return Math.ceil((value - 1e-10) * 10) / 10;
}

export function cvssSeverity(score: number): CvssSeverity {
  if (score === 0) return "None";
  if (score < 4) return "Low";
  if (score < 7) return "Medium";
  if (score < 9) return "High";
  return "Critical";
}

export function scoreCvss31(metrics: Cvss31Metrics) {
  const privileges =
    metrics.S === "U" ? PRIVILEGES_UNCHANGED[metrics.PR] : PRIVILEGES_CHANGED[metrics.PR];
  const exploitability =
    8.22 *
    ATTACK_VECTOR[metrics.AV] *
    ATTACK_COMPLEXITY[metrics.AC] *
    privileges *
    USER_INTERACTION[metrics.UI];
  const impactSubScore =
    1 - (1 - IMPACT[metrics.C]) * (1 - IMPACT[metrics.I]) * (1 - IMPACT[metrics.A]);
  const impact =
    impactSubScore <= 0
      ? 0
      : metrics.S === "U"
        ? 6.42 * impactSubScore
        : 7.52 * (impactSubScore - 0.029) - 3.25 * (impactSubScore - 0.02) ** 15;

  let score = 0;
  if (impact > 0) {
    const combined = impact + exploitability;
    score = roundUp(Math.min(metrics.S === "U" ? combined : 1.08 * combined, 10));
  }

  const vector =
    `CVSS:3.1/AV:${metrics.AV}/AC:${metrics.AC}/PR:${metrics.PR}/UI:${metrics.UI}` +
    `/S:${metrics.S}/C:${metrics.C}/I:${metrics.I}/A:${metrics.A}`;

  return {
    score,
    severity: cvssSeverity(score),
    vector,
    exploitability: Math.round(exploitability * 100) / 100,
    impact: Math.round(impact * 100) / 100,
  } as const;
}

export const CVSS31_OPTIONS = {
  AV: [
    { value: "N", label: "Network — remotely reachable over a network" },
    { value: "A", label: "Adjacent — requires a nearby network" },
    { value: "L", label: "Local — requires local access" },
    { value: "P", label: "Physical — requires physical interaction with the device" },
  ],
  AC: [
    { value: "L", label: "Low — no special conditions are needed" },
    { value: "H", label: "High — specific conditions make exploitation harder" },
  ],
  PR: [
    { value: "N", label: "None — no account privileges are needed" },
    { value: "L", label: "Low — an ordinary account is enough" },
    { value: "H", label: "High — administrator-level privileges are needed" },
  ],
  UI: [
    { value: "N", label: "None — no other person has to act" },
    { value: "R", label: "Required — another person must take an action" },
  ],
  S: [
    { value: "U", label: "Unchanged — impact stays within the vulnerable component" },
    { value: "C", label: "Changed — impact crosses to another security authority" },
  ],
  C: [
    { value: "N", label: "None — confidentiality is not affected" },
    { value: "L", label: "Low — some information is exposed" },
    { value: "H", label: "High — confidentiality is broadly lost" },
  ],
  I: [
    { value: "N", label: "None — integrity is not affected" },
    { value: "L", label: "Low — some data or behaviour can be changed" },
    { value: "H", label: "High — data or behaviour can be broadly changed" },
  ],
  A: [
    { value: "N", label: "None — availability is not affected" },
    { value: "L", label: "Low — service is partly disrupted" },
    { value: "H", label: "High — the component can be made unavailable" },
  ],
} as const;
