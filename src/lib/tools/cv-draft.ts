export type CvDraftInput = {
  name: string;
  targetRole: string;
  city: string;
  phone: string;
  email: string;
  profile: string;
  skills: string;
  experience: string;
  education: string;
  projects: string;
};

function lines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function section(title: string, value: string, bullets = false): string[] {
  const content = lines(value);
  if (!content.length) return [];
  return [
    title.toUpperCase(),
    ...content.map((line) => (bullets ? `• ${line.replace(/^[-•]\s*/, "")}` : line)),
    "",
  ];
}

/** Create plain text from supplied details; this helper never saves or sends input. */
export function formatCvPlainText(input: CvDraftInput): string {
  const contact = [input.city, input.phone, input.email]
    .map((value) => value.trim())
    .filter(Boolean);
  const output = [
    input.name.trim().toUpperCase(),
    input.targetRole.trim(),
    contact.join("  ·  "),
    "",
    ...section("Profile", input.profile),
    ...section("Key skills", input.skills, true),
    ...section("Experience", input.experience),
    ...section("Projects", input.projects),
    ...section("Education & training", input.education),
  ];
  return output.join("\n").trim();
}
