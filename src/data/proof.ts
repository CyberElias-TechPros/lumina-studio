/**
 * Verifiable proof — the "why trust this" band on the homepage.
 *
 * ## Why this file is not full of quotes
 *
 * The usual conversion pattern is five short testimonials with a face and a
 * company. This site has none, and inventing them would be the single most
 * damaging thing a page like this could do: a fabricated graduate outcome is a
 * lie in the reader's own language, it is illegal advertising in most of the
 * markets this school serves, and it poisons every other claim on the site for
 * anyone who checks.
 *
 * So the proof here is the kind the reader *can* check while reading it:
 *
 *   - a link they can click and see the thing described
 *   - a number they can count themselves by scrolling
 *   - a fee, a date or a rule they can compare against the page that states it
 *
 * If real graduate outcomes become available — a name, a role, an employer, a
 * date, with written consent on file — they belong at the *top* of this list,
 * because a real one outranks every item here. Add them to `graduateOutcomes`
 * and the component renders them in their own row above these.
 */

import { blogIndex } from "@/data/blog-index.generated";
import { allCourses } from "@/data/academy/catalog";
import { CEA_BUILT_IN_LABS } from "@/data/cea-lab-registry";

export type ProofItem = {
  /** Short label above the claim. */
  kicker: string;
  /** The claim itself, in one sentence a reader could disprove. */
  claim: string;
  /** What the reader can do to check it, and where it goes. */
  verify: { label: string; to: string };
  /** One supporting number, when the claim has one. */
  figure?: { value: string; label: string };
};

/** Spelled counts so the heading stays right when an item is added or removed. */
const COUNT_WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
] as const;

/**
 * Evidence a visitor can check in under a minute, in reading order.
 *
 * Order matters: the first item has to be the least arguable thing on the page,
 * because a sceptical reader stops after one.
 */
export const VERIFIABLE_PROOF: ProofItem[] = [
  {
    kicker: "Published prices",
    claim:
      "Every course page states its fee, its duration and what you leave holding. Start with one course, start today.",
    verify: { label: "Every fee on one page", to: "/classes" },
    figure: { value: String(allCourses.length), label: "short courses, all priced" },
  },
  {
    kicker: "The free library",
    claim:
      "The whole beginner curriculum is written out in public: the same lessons taught in the room, free to read end to end before you pay anyone.",
    verify: { label: "Read a lesson", to: "/blog" },
    figure: { value: String(blogIndex.length), label: "free, complete lessons" },
  },
  {
    kicker: "Practice, not videos",
    claim:
      "Typing, spreadsheets, SQL, colour contrast and file sizes run in the browser — the lesson and the practice sit on the same page, with nothing to install.",
    verify: { label: "Browse the labs", to: "/tools" },
    figure: { value: String(CEA_BUILT_IN_LABS.length), label: "browser labs" },
  },
  {
    kicker: "The refund rule, in writing",
    claim:
      "Withdraw at least seven calendar days before the first session for a full refund. Any later deduction is itemised and capped at 10% of tuition or what you paid, whichever is lower.",
    verify: { label: "Read the tuition terms", to: "/terms#tuition" },
  },
  {
    kicker: "A room you can visit",
    claim:
      "Classes run at 24 Ebony Road, Port Harcourt. Come and see the machines, the class size and the teaching before you pay anything.",
    verify: { label: "Plan a visit", to: "/visit" },
  },
  {
    kicker: "Corrections, logged",
    claim:
      "When a lesson is wrong it is fixed and the fix is recorded — with dates, not a promise of accuracy.",
    verify: { label: "Read the corrections log", to: "/editorial/corrections" },
  },
];

/**
 * Real graduate outcomes. Deliberately empty.
 *
 * Each entry needs: the graduate's name as they agree to be published, the role
 * and employer (or "self-employed in …"), the month and year, the course that
 * took them there, and a quote they have approved in writing. A row without all
 * of that is not proof, it is decoration — and it is the decoration that gets a
 * site like this distrusted.
 */
export const graduateOutcomes: {
  name: string;
  role: string;
  date: string;
  course: string;
  quote: string;
}[] = [];

/**
 * The heading, derived from the list rather than typed. A hardcoded "six claims"
 * is the kind of copy that silently becomes a lie the first time someone adds a
 * seventh card — and this page is explicitly about not doing that.
 */
export const proofHeading = `${COUNT_WORDS[VERIFIABLE_PROOF.length] ?? VERIFIABLE_PROOF.length} claims you can verify`;
