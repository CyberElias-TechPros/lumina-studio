import type { CourseToolkitDefinition } from "@/data/course-toolkits";

export function buildCoursePracticeArtifact(input: {
  toolkit: CourseToolkitDefinition;
  values: Record<string, string>;
  completedChecks: string[];
}) {
  const { toolkit, values, completedChecks } = input;
  const sections = toolkit.fields.map((field) => {
    const value = values[field.id]?.trim() || "[not supplied]";
    return `${field.label}\n${value}`;
  });
  const checks = toolkit.qualityChecks.map((check) => {
    const marker = completedChecks.includes(check) ? "[x]" : "[ ]";
    return `${marker} ${check}`;
  });
  const gates = toolkit.safetyGates?.length
    ? [
        "Safety and permission gates",
        ...toolkit.safetyGates.map((gate, index) => {
          const marker = completedChecks.includes(`gate:${index}`) ? "[x]" : "[ ]";
          return `${marker} ${gate.label}`;
        }),
      ]
    : [];
  return [
    "CYBER ELIAS ACADEMY · COURSE PRACTICE WORKSHEET",
    toolkit.courseTitle,
    toolkit.activityTitle,
    "",
    ...sections.flatMap((section) => [section, ""]),
    ...(gates.length ? [...gates, ""] : []),
    "Review before hand-off",
    ...checks,
    "",
    "Practice copy only. Verify with your instructor. This worksheet is not an invoice, diagnosis, security assessment, professional advice or certificate.",
  ].join("\n");
}

export function missingRequiredToolkitFields(
  toolkit: CourseToolkitDefinition,
  values: Record<string, string>,
): string[] {
  return toolkit.fields
    .filter((field) => field.required !== false && !values[field.id]?.trim())
    .map((field) => field.label);
}

export function areToolkitSafetyGatesComplete(
  toolkit: CourseToolkitDefinition,
  completedChecks: string[],
): boolean {
  return (toolkit.safetyGates ?? []).every((_, index) => completedChecks.includes(`gate:${index}`));
}
