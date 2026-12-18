import type { CourseCategory } from "@/data/academy/types";

export type CourseToolSpecialty =
  | "campaign-funnel"
  | "social-engagement"
  | "csv-quality"
  | "teaching-run-sheet"
  | "photo-exposure"
  | "video-export"
  | "ipv4-subnet"
  | "support-triage";

export interface CourseToolkitField {
  id: string;
  label: string;
  type: "text" | "textarea";
  hint: string;
  placeholder: string;
  required?: boolean;
  maxLength?: number;
}

export interface CourseToolkitGate {
  label: string;
  detail: string;
}

export interface RelatedCourseTool {
  label: string;
  href: string;
  description: string;
}

export interface CourseToolkitDefinition {
  courseSlug: string;
  courseTitle: string;
  category: CourseCategory;
  headline: string;
  description: string;
  activityTitle: string;
  activityBrief: string;
  learnerSteps: string[];
  fields: CourseToolkitField[];
  qualityChecks: string[];
  /** Must be checked before a practice artefact can be copied or downloaded. */
  safetyGates?: CourseToolkitGate[];
  /** A deterministic, browser-only specialist tool for this discipline. */
  specialty?: CourseToolSpecialty;
  relatedTools: RelatedCourseTool[];
  privacyNote: string;
}

const lab = (label: string, href: string, description: string): RelatedCourseTool => ({
  label,
  href,
  description,
});

/**
 * One course-specific practice workbench per short course in the current
 * catalogue. These are study activities, not new offers or extra qualifications.
 * All writing and calculations stay in the visitor's browser.
 */
export const COURSE_TOOLKITS: CourseToolkitDefinition[] = [
  {
    courseSlug: "computer-basics-typing",
    courseTitle: "Typing & Computer Basics",
    category: "Office & Data",
    headline: "Practise one small computer task, one safe step at a time.",
    description:
      "Turn a fictional digital task into a repeatable checklist: name the goal, plan the steps, check the result and practise again without rushing. Do not enter private information or credentials.",
    activityTitle: "Digital independence practice card",
    activityBrief:
      "Choose a routine task you want to practise on a computer. Use a fictional example; your instructor can watch you perform the steps on a practice machine. Email practice uses a local simulation and does not send a message.",
    learnerSteps: [
      "Pick one task, such as creating a folder, saving a file or rehearsing an attachment in the local email simulation.",
      "Write the steps in order, including how you will check that each step worked.",
      "Practise slowly, then repeat without looking at the notes. Speed comes after accuracy.",
    ],
    fields: [
      {
        id: "task",
        label: "Task to practise",
        type: "text",
        hint: "Keep the task small enough to finish in five to ten minutes.",
        placeholder: "Create a folder and save a document inside it",
      },
      {
        id: "starting-point",
        label: "What should already be open or ready?",
        type: "textarea",
        hint: "Name the app, file or local practice page. Do not include a personal password or account detail.",
        placeholder: "I am at the academy practice computer with the fictional file…",
      },
      {
        id: "steps",
        label: "My steps, in order",
        type: "textarea",
        hint: "Use one action per line. Include a check after important actions.",
        placeholder: "1. Open File Explorer\n2. Choose Documents\n3. Create a folder…",
      },
      {
        id: "recovery",
        label: "If it goes wrong, I will…",
        type: "textarea",
        hint: "A calm recovery step is better than clicking repeatedly.",
        placeholder: "Pause, read the message, and ask the instructor before deleting anything…",
      },
      {
        id: "practice-plan",
        label: "My short practice plan",
        type: "text",
        hint: "A realistic routine beats a long session you cannot repeat.",
        placeholder: "Five minutes after class, four days this week",
      },
    ],
    qualityChecks: [
      "I can name the file or screen I expect to see at the end.",
      "I know which information or download I should not trust yet.",
      "I can repeat the task without rushing or skipping the safety check.",
    ],
    relatedTools: [
      lab(
        "Typing speed practice",
        "/tools/typing-test",
        "Measure speed and accuracy; practise home-row control.",
      ),
      lab(
        "File-size converter",
        "/tools/data-size-converter",
        "Compare KB, MB, GB and TB without sending data.",
      ),
      lab(
        "Naira keyboard helper",
        "/tools/naira-keyboard",
        "Practise typing ₦ and writing amounts in words.",
      ),
    ],
    privacyNote:
      "Use a made-up name and sample file. Never include your password, recovery code or private account details.",
  },
  {
    courseSlug: "microsoft-office",
    courseTitle: "Microsoft Office",
    category: "Office & Data",
    headline: "Plan a document, spreadsheet and presentation that can be checked.",
    description:
      "Build a small Office assignment brief before opening Word, Excel or PowerPoint. The checklist helps you test formulas, readability and file hand-off—not just appearance.",
    activityTitle: "Office deliverable planner",
    activityBrief:
      "Choose a fictional office task and decide what the document, workbook and presentation each need to communicate.",
    learnerSteps: [
      "Use fictional names, prices and records; never paste a customer's real information.",
      "State the audience and purpose before choosing formatting or chart types.",
      "Build the files in Office and use the related Spreadsheet Lab to practise formulas.",
    ],
    fields: [
      {
        id: "scenario",
        label: "Fictional office scenario",
        type: "text",
        hint: "For example, a small shop's weekly sales summary.",
        placeholder: "Grace Stores weekly sales summary",
      },
      {
        id: "document",
        label: "Document: reader, purpose and required sections",
        type: "textarea",
        hint: "Name the reader and what they need to do after reading.",
        placeholder: "One-page report for the owner; heading, date, summary, action…",
      },
      {
        id: "workbook",
        label: "Workbook: columns, formulas and checks",
        type: "textarea",
        hint: "List each input, formula and a quick way to verify the result.",
        placeholder: "Item, quantity, unit price, line total = quantity × unit price…",
      },
      {
        id: "presentation",
        label: "Slides: one point per slide",
        type: "textarea",
        hint: "Write the slide message before adding decoration.",
        placeholder: "1. Question\n2. What changed\n3. Evidence\n4. Recommended action",
      },
      {
        id: "handoff",
        label: "File names and hand-off format",
        type: "text",
        hint: "Use clear names, a version/date and the expected file types.",
        placeholder: "2026-12-16_weekly-sales_v1.xlsx and PDF summary",
      },
    ],
    qualityChecks: [
      "The workbook totals were recalculated or checked against a known example.",
      "The document has consistent headings, spacing and page setup.",
      "The slides remain readable on a phone or projected screen.",
      "The final file opens correctly and contains no real learner or client data.",
    ],
    relatedTools: [
      lab(
        "Spreadsheet Formula Studio",
        "/tools/excel-formula-lab",
        "Practise SUM, IF, SUMIF, COUNTIF and lookups with sample business data.",
      ),
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Check length and reading time for documents, emails and speaker notes.",
      ),
      lab(
        "Naira keyboard helper",
        "/tools/naira-keyboard",
        "Type and format Naira amounts for local examples.",
      ),
    ],
    privacyNote:
      "Use synthetic office data. Do not upload or type client, payroll, bank or student records.",
  },
  {
    courseSlug: "graphic-design",
    courseTitle: "Graphic Design",
    category: "Creative & Media",
    headline: "Turn a design brief into a clear, production-ready hand-off.",
    description:
      "Practise the thinking behind a flyer, social post or mini brand package: message hierarchy, audience, accessibility, asset rights and export checks.",
    activityTitle: "Design brief and hand-off builder",
    activityBrief:
      "Plan a fictional local campaign before you open Canva or another design app. A strong design solves a communication problem; it is not only decoration.",
    learnerSteps: [
      "Write the one action the viewer should take, then decide what they must notice first.",
      "Choose a canvas for the real placement and design for small-screen readability.",
      "Check contrast and permissions, then export a review copy and a production copy.",
    ],
    fields: [
      {
        id: "client",
        label: "Fictional client and design goal",
        type: "text",
        hint: "Use a made-up organisation or public brief.",
        placeholder: "Rumuola community book fair — invite families to attend",
      },
      {
        id: "audience",
        label: "Audience and their context",
        type: "textarea",
        hint: "What do they know, need and notice first?",
        placeholder: "Parents checking a WhatsApp flyer on a small phone screen…",
      },
      {
        id: "message",
        label: "Main message and call to action",
        type: "textarea",
        hint: "Keep the headline and next action specific.",
        placeholder: "Saturday reading fair · Bring a book to swap · 10:00–15:00",
      },
      {
        id: "layout",
        label: "Canvas, hierarchy and layout plan",
        type: "textarea",
        hint: "Describe the largest element, supporting information and reading order.",
        placeholder: "1080 × 1350 px; title first, date next, location and CTA last…",
      },
      {
        id: "assets",
        label: "Colour, type, assets and export notes",
        type: "textarea",
        hint: "Include contrast, font choices, image permissions and file formats.",
        placeholder: "Two typefaces; check text contrast; use an owned or licensed photo…",
      },
    ],
    qualityChecks: [
      "The main message is understood in a quick glance.",
      "Text contrast and type size are readable on a phone.",
      "Images, fonts and logos are owned, licensed or approved for this use.",
      "The exported file has the correct dimensions and a clear filename.",
    ],
    relatedTools: [
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Test WCAG contrast and create a documented palette.",
      ),
      lab(
        "Project Quote Builder",
        "/tools/project-quote-builder",
        "Practise pricing a fictional design project and defining revision scope.",
      ),
    ],
    privacyNote:
      "Use fictional client details and only assets you are allowed to use. Do not paste private brand files into public tools.",
  },
  {
    courseSlug: "web-design",
    courseTitle: "Web Design",
    category: "Web & Code",
    headline: "Map a useful website before building its pages.",
    description:
      "Translate a user need into a small site map, content hierarchy, responsive layout and a test plan that works for keyboard and phone users.",
    activityTitle: "Website brief and page-structure planner",
    activityBrief:
      "Design a small fictional business website. Start with a visitor's task, then map the pages and information needed to complete it.",
    learnerSteps: [
      "Write the most important visitor task in plain language.",
      "Group pages and sections so a first-time visitor can find the right action.",
      "Test the layout at narrow and wide widths, with keyboard focus and readable contrast.",
    ],
    fields: [
      {
        id: "site-purpose",
        label: "Site owner, audience and primary task",
        type: "textarea",
        hint: "Describe the visitor, not only the business.",
        placeholder: "A local clinic visitor needs to find services and verified contact details…",
      },
      {
        id: "pages",
        label: "Page list and navigation labels",
        type: "textarea",
        hint: "Keep the first release small; label links with their destination.",
        placeholder: "Home · Services · About · Contact · Privacy",
      },
      {
        id: "home-sections",
        label: "Homepage content order",
        type: "textarea",
        hint: "Put the most useful information near the top.",
        placeholder: "Clear heading → service summary → evidence → hours/location → contact action",
      },
      {
        id: "responsive",
        label: "Phone, tablet and desktop decisions",
        type: "textarea",
        hint: "Note what stacks, hides, expands or remains reachable.",
        placeholder: "One column on phones; navigation menu has a keyboard-operable button…",
      },
      {
        id: "acceptance",
        label: "Acceptance checks",
        type: "textarea",
        hint: "Write checks someone else can actually perform.",
        placeholder: "All links work; form errors are clear; images have useful alt text…",
      },
    ],
    qualityChecks: [
      "A first-time visitor can identify the primary task and next step.",
      "The layout works without horizontal scrolling at a narrow width.",
      "Keyboard focus is visible and all controls have understandable names.",
      "No success claim, price or contact detail is invented for the fictional brief.",
    ],
    relatedTools: [
      lab(
        "Flexbox & Grid Trainer",
        "/tools/css-layout-lab",
        "Practise responsive layout patterns in the browser.",
      ),
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Check text and interface contrast before hand-off.",
      ),
      lab(
        "HTML, CSS & JS Sandbox",
        "/tools/code-studio",
        "Try small front-end ideas without installing software.",
      ),
    ],
    privacyNote:
      "Use a fictional business brief. Do not place real passwords, private analytics or unapproved client information in a public prototype.",
  },
  {
    courseSlug: "digital-marketing",
    courseTitle: "Digital Marketing",
    category: "Business & Teaching",
    headline: "Plan a campaign around a measurable customer action.",
    description:
      "Draft a campaign brief, estimate funnel metrics and make assumptions visible before any money is spent. The calculations are descriptive—not a promise of leads or sales.",
    activityTitle: "Digital campaign planning sheet",
    activityBrief:
      "Create a fictional campaign with a clear audience, offer, call to action and measurement plan. Live advertising spend is optional and never required by this tool.",
    learnerSteps: [
      "Define the business objective and one action you can measure.",
      "Choose a channel because the audience uses it—not because a platform is trending.",
      "Set a small test, a stop condition and a plan for checking results before scaling.",
    ],
    fields: [
      {
        id: "goal",
        label: "Business goal and campaign objective",
        type: "textarea",
        hint: "Separate the business goal from the platform metric.",
        placeholder: "Help a fictional bakery receive more pre-orders for a weekend box…",
      },
      {
        id: "audience",
        label: "Audience and need",
        type: "textarea",
        hint: "Describe location, context, needs and exclusions.",
        placeholder: "Nearby households who want a ready-to-share breakfast box…",
      },
      {
        id: "offer",
        label: "Offer, message and call to action",
        type: "textarea",
        hint: "Do not promise a discount, delivery or result you cannot provide.",
        placeholder: "See the menu and message the shop to confirm availability…",
      },
      {
        id: "channel",
        label: "Channel, landing destination and budget cap",
        type: "textarea",
        hint: "Use ₦ only for a hypothetical budget; confirm platform costs separately.",
        placeholder: "Organic Instagram + WhatsApp catalogue; hypothetical test cap ₦5,000…",
      },
      {
        id: "measurement",
        label: "Tracking, test window and stop/continue rule",
        type: "textarea",
        hint: "Name the denominator and what evidence would change your decision.",
        placeholder: "Track link clicks and confirmed orders for seven days; stop if…",
      },
    ],
    qualityChecks: [
      "The objective is measurable and the metric matches it.",
      "The call to action has a working destination and an owner who can respond.",
      "The budget cap and end date are written before launching any paid test.",
      "Results will be reported as observed data, not attributed without evidence.",
    ],
    specialty: "campaign-funnel",
    relatedTools: [
      lab(
        "Project Quote Builder",
        "/tools/project-quote-builder",
        "Price a fictional campaign service with line items and clear exclusions.",
      ),
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Check the length of ad copy, captions and landing-page text.",
      ),
    ],
    privacyNote:
      "Use synthetic campaign data. This planner does not connect to ad accounts, place ads or predict outcomes.",
  },
  {
    courseSlug: "social-media-management",
    courseTitle: "Social Media Management",
    category: "Business & Teaching",
    headline: "Build a week of useful content and a responsible response plan.",
    description:
      "Plan content pillars, moderation rules, response boundaries and simple account metrics. Use a mock account until the owner has explicitly approved real access.",
    activityTitle: "Seven-day account management plan",
    activityBrief:
      "Use a fictional small business account. Plan content that helps a real audience and protects the business from accidental promises or unsafe account sharing.",
    learnerSteps: [
      "Choose one audience need and two or three content pillars.",
      "Vary formats and make the call to action match the post's purpose.",
      "Prepare a moderation/escalation rule and report metrics with their denominators.",
    ],
    fields: [
      {
        id: "account",
        label: "Fictional account and audience",
        type: "textarea",
        hint: "Do not enter a real social-media username or private client details.",
        placeholder: "Mock account: Harbour Street Books · students and families nearby",
      },
      {
        id: "pillars",
        label: "Content pillars and audience value",
        type: "textarea",
        hint: "What recurring questions or needs will each pillar serve?",
        placeholder: "New arrivals · reading tips · community events",
      },
      {
        id: "calendar",
        label: "Seven-day calendar (day, format, message, CTA)",
        type: "textarea",
        hint: "A sustainable rhythm is better than posting every day without purpose.",
        placeholder: "Mon — carousel — how to choose a school reader — ask for age range…",
      },
      {
        id: "community",
        label: "Response and escalation rules",
        type: "textarea",
        hint: "Define what can be answered, hidden, escalated or left unanswered.",
        placeholder:
          "Reply to stock questions during working hours; never request payment details in comments…",
      },
      {
        id: "report",
        label: "Weekly report: metric, period and next decision",
        type: "textarea",
        hint: "Record the time window and denominator for every rate.",
        placeholder: "7-day reach, profile visits, link clicks, saves; next test…",
      },
    ],
    qualityChecks: [
      "Posts have a clear purpose and do not rely on misleading engagement bait.",
      "The account owner approved access and recovery methods before work begins.",
      "Private messages and complaints have an escalation path.",
      "Metrics include a time period and a clearly named denominator.",
    ],
    specialty: "social-engagement",
    relatedTools: [
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Check caption, bio and response-template length.",
      ),
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Review legibility in graphics before publishing.",
      ),
      lab(
        "Project Quote Builder",
        "/tools/project-quote-builder",
        "Define deliverables, revisions and management scope.",
      ),
    ],
    privacyNote:
      "Do not enter real login details, private messages, customer names or account recovery information.",
  },
  {
    courseSlug: "data-entry",
    courseTitle: "Data Entry",
    category: "Office & Data",
    headline: "Clean a sample CSV without hiding the changes you make.",
    description:
      "Inspect rows and columns, trim accidental spaces, identify missing required values and exact duplicate rows, then export a reviewable copy. No dates or numbers are silently converted.",
    activityTitle: "Data-entry validation and CSV cleaning lab",
    activityBrief:
      "Paste a small synthetic CSV or open a sample file. Compare the original with the cleaned preview before downloading; data-cleaning rules must be agreed, not guessed.",
    learnerSteps: [
      "Start with fictional, non-sensitive data and confirm which row contains the headers.",
      "Choose which transformations are allowed and which columns are required.",
      "Review the preview and counts before exporting; keep the original unchanged.",
    ],
    fields: [
      {
        id: "record-purpose",
        label: "What does one row represent?",
        type: "text",
        hint: "Define the unit before checking a table.",
        placeholder: "One row represents one fictional registration",
      },
      {
        id: "required-fields",
        label: "Required columns and allowed blanks",
        type: "textarea",
        hint: "Explain which fields may be blank and why.",
        placeholder: "Record ID and date are required; optional middle name may be blank…",
      },
      {
        id: "validation-rules",
        label: "Format, range and consistency rules",
        type: "textarea",
        hint: "Make rules precise enough for another person to apply.",
        placeholder: "Email contains one @; quantity is a non-negative whole number…",
      },
      {
        id: "exception-workflow",
        label: "How to handle exceptions",
        type: "textarea",
        hint: "Do not guess a value when evidence is missing.",
        placeholder: "Flag for review; preserve source value; record who approved a correction…",
      },
      {
        id: "quality-report",
        label: "Final quality summary",
        type: "textarea",
        hint: "Record counts, not personal records.",
        placeholder: "Rows checked, missing values, duplicates reviewed, corrections approved…",
      },
    ],
    qualityChecks: [
      "The original file is kept unchanged for comparison.",
      "Required columns and allowed formats were agreed before cleaning.",
      "Ambiguous values are flagged rather than invented.",
      "Spreadsheet-formula-like cells are reviewed before opening an untrusted CSV.",
    ],
    specialty: "csv-quality",
    relatedTools: [
      lab(
        "Spreadsheet Formula Studio",
        "/tools/excel-formula-lab",
        "Practise formulas against small sample workbooks.",
      ),
      lab(
        "SQL & CSV Analytics Sandbox",
        "/tools/sql-datalab",
        "Explore a synthetic table with guided SQL queries.",
      ),
    ],
    privacyNote:
      "The CSV is processed locally in your browser and is not uploaded. Use synthetic data; never load payroll, health, identity or customer records.",
  },
  {
    courseSlug: "computer-repairs",
    courseTitle: "Computer Repairs",
    category: "Hardware & Security",
    headline: "Practise a safe, evidence-led service job card.",
    description:
      "Record the reported symptom, permission, checks, findings and verification. The worksheet is not a diagnosis engine; stop and escalate whenever power, battery or liquid damage is unsafe.",
    activityTitle: "Computer service job card",
    activityBrief:
      "Use a fictional or academy practice machine. Diagnose from observable symptoms, change one thing at a time and record what happened before recommending a repair.",
    learnerSteps: [
      "Confirm ownership, permission, warranty status and data-handling expectations first.",
      "Make the machine safe and record the symptoms before opening or changing anything.",
      "Test the reported fault after the work and write what remains unresolved.",
    ],
    fields: [
      {
        id: "machine",
        label: "Practice machine and reported symptom",
        type: "textarea",
        hint: "Use a lab asset label, not a customer's serial number or personal files.",
        placeholder: "Academy desktop A — powers on, no display observed…",
      },
      {
        id: "authorization",
        label: "Permission, warranty and data-handling check",
        type: "textarea",
        hint: "Record the permission state, not a signature or private identity data.",
        placeholder: "Instructor-authorized practice unit; no user data present…",
      },
      {
        id: "observations",
        label: "Observations and checks (one at a time)",
        type: "textarea",
        hint: "Write the test, result and what it rules in or out.",
        placeholder: "Check monitor power → on; select correct input → still no picture…",
      },
      {
        id: "finding",
        label: "Evidence-based finding or uncertainty",
        type: "textarea",
        hint: "Separate a confirmed fault from a possible cause.",
        placeholder: "Display cable was loose; cause not yet confirmed on another monitor…",
      },
      {
        id: "verification",
        label: "Work performed and post-repair verification",
        type: "textarea",
        hint: "Include the test that proves the original symptom changed.",
        placeholder: "Reconnect cable; cold-start twice; confirm display and record temperature…",
      },
      {
        id: "handoff",
        label: "Customer-facing hand-off and next step",
        type: "textarea",
        hint: "State what was done, what was not done, and any follow-up.",
        placeholder: "No parts replaced; recommend a supervised second display test…",
      },
    ],
    qualityChecks: [
      "The machine is disconnected and made safe before service work.",
      "The fault was reproduced before a repair was attempted.",
      "Only one change was made before retesting.",
      "The result and remaining uncertainty are documented honestly.",
    ],
    safetyGates: [
      {
        label:
          "I have permission to inspect this practice machine and no private data is being accessed.",
        detail: "Do not inspect or copy another person's files.",
      },
      {
        label: "Power is isolated; I will not open a power supply or handle a swollen battery.",
        detail:
          "Stop and ask a qualified instructor if there is heat, swelling, liquid or a burning smell.",
      },
      {
        label: "I understand ESD precautions and will use the academy's supervised procedure.",
        detail: "This worksheet does not replace practical safety instruction.",
      },
    ],
    relatedTools: [
      lab(
        "File-size converter",
        "/tools/data-size-converter",
        "Review storage sizes and capacity labels.",
      ),
      lab(
        "Project Quote Builder",
        "/tools/project-quote-builder",
        "Practise a transparent estimate for labour, parts and exclusions using fictional repair details.",
      ),
    ],
    privacyNote:
      "Use academy practice assets or explicitly authorized equipment. Never record passwords, personal files, full serial numbers or customer identity details.",
  },
  {
    courseSlug: "web-development",
    courseTitle: "Web Development",
    category: "Web & Code",
    headline: "Turn a small user problem into a testable web project brief.",
    description:
      "Plan the user, pages, data, states, acceptance checks and deployment boundary before writing code. Then use the safe browser sandbox for small front-end experiments.",
    activityTitle: "Web development project specification",
    activityBrief:
      "Choose a small fictional Port Harcourt service or business problem. The best first project has one user, one primary task and a clear definition of done.",
    learnerSteps: [
      "Describe the problem from the user's point of view.",
      "Break the work into a page/component list and observable acceptance criteria.",
      "Test keyboard, phone layout, error states and deployment assumptions before presenting.",
    ],
    fields: [
      {
        id: "problem",
        label: "User and problem statement",
        type: "textarea",
        hint: "Use: [user] needs [task] because [reason].",
        placeholder: "A parent needs to check a school's fictional term dates without calling…",
      },
      {
        id: "scope",
        label: "First-release scope and exclusions",
        type: "textarea",
        hint: "Keep the first version deliverable in the available class time.",
        placeholder:
          "In: three static pages and a contact link. Out: accounts, payment and admin dashboard…",
      },
      {
        id: "structure",
        label: "Pages, components and data",
        type: "textarea",
        hint: "Write what each screen needs to show and where the data comes from.",
        placeholder: "Home, Services, Contact; static sample data; no real customer data…",
      },
      {
        id: "acceptance",
        label: "Acceptance criteria and test cases",
        type: "textarea",
        hint: "Use observable pass/fail statements.",
        placeholder: "At 360px there is no horizontal scroll; links work; errors are announced…",
      },
      {
        id: "release",
        label: "Version control, deployment and rollback plan",
        type: "textarea",
        hint: "Name who can publish and how to recover a broken release.",
        placeholder:
          "Preview URL first; instructor reviews; tag a known-good version before publish…",
      },
    ],
    qualityChecks: [
      "The scope fits the course and excludes features that need a backend or real secrets.",
      "Each requirement can be tested by a person other than the author.",
      "The project includes responsive and keyboard checks.",
      "The deployed demo contains no private keys or personal information.",
    ],
    relatedTools: [
      lab(
        "HTML, CSS & JS Sandbox",
        "/tools/code-studio",
        "Try front-end code in an isolated browser preview.",
      ),
      lab(
        "Flexbox & Grid Trainer",
        "/tools/css-layout-lab",
        "Practise responsive layout with guided challenges.",
      ),
    ],
    privacyNote:
      "Use fictional data in public prototypes. Never put API keys, access tokens, passwords or private user data in browser code.",
  },
  {
    courseSlug: "cybersecurity",
    courseTitle: "Cybersecurity",
    category: "Hardware & Security",
    headline: "Create a defensive assessment plan with explicit permission and boundaries.",
    description:
      "Practise scoping, risk recording and remediation planning. This workbench does not scan, probe, exploit or contact any network or device.",
    activityTitle: "Authorized defensive review plan",
    activityBrief:
      "Use a fictional organization or an instructor-provided lab. Treat written permission, exact scope and stop conditions as the first technical controls.",
    learnerSteps: [
      "Name the owner and the written authorization that permits this specific exercise.",
      "List assets included and excluded, the approved time window and a named stop contact.",
      "Record observations, impact, evidence and safe remediation—never test a real target without permission.",
    ],
    fields: [
      {
        id: "objective",
        label: "Defensive objective and fictional asset owner",
        type: "textarea",
        hint: "Use a lab label or fictional organization. Do not identify a real target.",
        placeholder: "Review account recovery controls for the fictional training tenant…",
      },
      {
        id: "scope",
        label: "In-scope assets and explicit exclusions",
        type: "textarea",
        hint: "Be exact. Third-party services and public IPs are out unless explicitly authorized.",
        placeholder:
          "In: academy-provided isolated VM. Out: public websites, staff devices and production data…",
      },
      {
        id: "authorization",
        label: "Written authorization reference and time window",
        type: "textarea",
        hint: "Record a training reference only; do not upload private legal documents.",
        placeholder: "Instructor-issued lab ticket LAB-01; approved class window…",
      },
      {
        id: "observations",
        label: "Observation, evidence and business impact",
        type: "textarea",
        hint: "Describe what was observed without collecting credentials or personal records.",
        placeholder:
          "MFA is not enabled in the fictional test account; impact is unauthorized access risk…",
      },
      {
        id: "remediation",
        label: "Prioritized defensive recommendations and owner",
        type: "textarea",
        hint: "Prefer safe mitigation and verification over exploit detail.",
        placeholder: "Enable MFA; test recovery; owner: fictional IT lead; recheck next session…",
      },
      {
        id: "stop",
        label: "Stop conditions, contact and evidence handling",
        type: "textarea",
        hint: "State when work pauses and how approved evidence is protected.",
        placeholder:
          "Stop if a real account/data appears; notify instructor; retain only synthetic evidence…",
      },
    ],
    qualityChecks: [
      "Permission is written, current and limited to the exact lab assets.",
      "No real third-party service, public IP or personal account is in scope.",
      "The report distinguishes observation from inference and rates risk with evidence.",
      "Recommendations are defensive, proportionate and assigned an owner.",
    ],
    safetyGates: [
      {
        label: "This exercise is fictional or explicitly assigned in an isolated CEA lab.",
        detail: "No live target is contacted by this page.",
      },
      {
        label: "I have specific written authorization for the exact assets and time window.",
        detail: "If authorization is unclear, stop. Do not test.",
      },
      {
        label:
          "I will stop if real personal data, a third-party service or production system appears.",
        detail: "Report unexpected exposure to the instructor; do not copy or publish it.",
      },
    ],
    relatedTools: [
      lab(
        "Security Assessment Checklist",
        "/tools/security-assessment",
        "Review defensive controls and produce a non-invasive checklist.",
      ),
      lab(
        "CVSS v3.1 Calculator",
        "/tools/cvss-calculator",
        "Learn severity scoring; a score is not a complete risk decision.",
      ),
      lab(
        "Password Strength",
        "/tools/password-strength",
        "Test a sample phrase locally; never type a real password.",
      ),
    ],
    privacyNote:
      "No scan is run by this tool. Never enter real passwords, secrets, personal data or a target address. Use an isolated, authorized lab only.",
  },
  {
    courseSlug: "business-freelancing",
    courseTitle: "Business & Freelancing",
    category: "Business & Teaching",
    headline: "Scope a small service so both sides know what done means.",
    description:
      "Draft a clear client brief, deliverables, exclusions, review rounds and hand-off. Pair it with the quote builder; neither tool creates a legal contract or guarantees income.",
    activityTitle: "Client discovery and project scope sheet",
    activityBrief:
      "Use a fictional client request and practise asking questions before quoting. Separate the client's requested outcome from the tasks you will actually perform.",
    learnerSteps: [
      "Clarify the audience, problem, constraints and evidence of success.",
      "Write deliverables, exclusions, schedule, dependencies and revision limits in plain language.",
      "Review the quote with the client and confirm payment and acceptance terms before starting.",
    ],
    fields: [
      {
        id: "client",
        label: "Fictional client and business problem",
        type: "textarea",
        hint: "Use a made-up business; do not enter private contact details.",
        placeholder: "A local tailoring studio needs a one-page service brochure…",
      },
      {
        id: "discovery",
        label: "Questions to ask before proposing work",
        type: "textarea",
        hint: "Ask about audience, deadline, existing assets, approval and constraints.",
        placeholder: "Who approves? Where will this be used? What files already exist?…",
      },
      {
        id: "deliverables",
        label: "Deliverables and acceptance criteria",
        type: "textarea",
        hint: "Name quantity, file formats and how the client accepts work.",
        placeholder:
          "One A4 flyer and one social crop; editable source plus PDF; written approval…",
      },
      {
        id: "exclusions",
        label: "Exclusions, assumptions and client dependencies",
        type: "textarea",
        hint: "A clear exclusion prevents accidental scope growth.",
        placeholder:
          "Printing, paid stock images and ad spend excluded; client supplies approved logo…",
      },
      {
        id: "schedule",
        label: "Milestones, revision rounds and payment plan",
        type: "textarea",
        hint: "Use written milestones and agreed change control.",
        placeholder: "Brief → first draft → one consolidated revision → final files…",
      },
    ],
    qualityChecks: [
      "The proposed deliverable can be checked against written acceptance criteria.",
      "Scope exclusions and client dependencies are explicit.",
      "Payment milestones and revision limits are agreed before work begins.",
      "No promise of income, client acquisition or legal protection is made.",
    ],
    relatedTools: [
      lab(
        "Project Quote Builder",
        "/tools/project-quote-builder",
        "Calculate an itemized estimate with reserve and deposit options.",
      ),
      lab(
        "CV & Job Application Builder",
        "/tools/cv-builder",
        "Present real training and project evidence honestly.",
      ),
    ],
    privacyNote:
      "Use a fictional client brief and indicative prices. Confirm scope, tax and legal obligations with an appropriate professional.",
  },
  {
    courseSlug: "content-creation",
    courseTitle: "Content Creation",
    category: "Creative & Media",
    headline: "Prepare a short piece of content before you record.",
    description:
      "Turn an idea into a hook, beat sheet, shot list, audio plan and rights check. No AI or external media service is called from this worksheet.",
    activityTitle: "Short-form production brief and shot list",
    activityBrief:
      "Plan a short video for a fictional audience. The goal is clear communication, not a high number of cuts or effects.",
    learnerSteps: [
      "Write the viewer's question and the one idea they should remember.",
      "Plan visuals and sound before recording; capture a clean voice track and room tone.",
      "Check consent, licences, captions and platform export settings before publishing.",
    ],
    fields: [
      {
        id: "audience",
        label: "Audience, purpose and one takeaway",
        type: "textarea",
        hint: "One audience and one main idea keeps a short piece focused.",
        placeholder: "A first-time phone photographer should learn to face a window…",
      },
      {
        id: "hook",
        label: "Opening hook and script beats",
        type: "textarea",
        hint: "Avoid unsupported claims and bait-and-switch headlines.",
        placeholder: "Hook → show the problem → three steps → recap → next action",
      },
      {
        id: "shotlist",
        label: "Shot list: framing, movement and subject",
        type: "textarea",
        hint: "Add a purpose to every shot; keep a simple backup shot.",
        placeholder: "Wide establishing shot, close-up of the control, presenter explanation…",
      },
      {
        id: "audio",
        label: "Audio, captions and accessibility plan",
        type: "textarea",
        hint: "Plan for clear speech and viewers who cannot hear the audio.",
        placeholder: "Quiet location, mic check, accurate captions, no text-only instruction…",
      },
      {
        id: "rights",
        label: "Consent, music/image rights and disclosure",
        type: "textarea",
        hint: "Record permissions and label sponsored or synthetic material honestly.",
        placeholder:
          "Written consent from participants; original music; label any paid partnership…",
      },
    ],
    qualityChecks: [
      "The first seconds tell the right viewer what the piece is about.",
      "Audio is intelligible and captions have been proofread.",
      "Every recognisable person, song and third-party asset has appropriate permission.",
      "The final edit keeps the factual meaning of the recording intact.",
    ],
    relatedTools: [
      lab("Word Counter", "/tools/word-counter", "Estimate script length and speaking time."),
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Check text overlays against their background.",
      ),
    ],
    privacyNote:
      "Do not enter private interview material or upload footage here. Obtain consent and verify rights before publishing.",
  },
  {
    courseSlug: "online-teaching",
    courseTitle: "Online Teaching",
    category: "Business & Teaching",
    headline: "Plan a short online lesson learners can actually complete.",
    description:
      "Align the learning outcome, explanation, instructor demonstration, guided practice and assessment. The run-sheet calculator keeps the plan inside the available class time.",
    activityTitle: "Online lesson plan and learner check",
    activityBrief:
      "Plan one practical lesson for a specific learner group. The lesson is complete only when learners get a chance to perform and receive feedback.",
    learnerSteps: [
      "Write an observable objective using an action learners can demonstrate.",
      "Choose a short demonstration and a guided task that directly practises that outcome.",
      "Add an exit check, access alternative and next step; keep a backup for low bandwidth.",
    ],
    fields: [
      {
        id: "learners",
        label: "Learner group and starting knowledge",
        type: "textarea",
        hint: "Name what learners can already do and what devices/connectivity they have.",
        placeholder: "Adult beginners on phones; no previous spreadsheet experience…",
      },
      {
        id: "objective",
        label: "Observable learning objective",
        type: "textarea",
        hint: "Use a verb such as create, sort, explain, test or compare.",
        placeholder: "By the end, learners can sort a five-row table and explain the sort key…",
      },
      {
        id: "explanation-demo",
        label: "Short explanation and demonstration",
        type: "textarea",
        hint: "Show only the steps needed for the objective; narrate what to notice.",
        placeholder: "Explain rows/columns; demo selecting the full table before sorting…",
      },
      {
        id: "practice",
        label: "Guided practice and feedback prompt",
        type: "textarea",
        hint: "Let each learner perform; do not turn the whole lesson into a lecture.",
        placeholder:
          "Learners sort their sample; teacher checks row integrity and asks what changed…",
      },
      {
        id: "assessment",
        label: "Exit check, access plan and next step",
        type: "textarea",
        hint: "Use a low-bandwidth alternative and say what happens next.",
        placeholder: "One-minute screen-free explanation; downloadable sample; retry path…",
      },
    ],
    qualityChecks: [
      "The objective is observable and matches the assessment.",
      "Learners perform the target skill during the lesson.",
      "Instructions have a low-bandwidth or device-access alternative.",
      "Feedback explains the next practice step rather than only giving a score.",
    ],
    specialty: "teaching-run-sheet",
    relatedTools: [
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Keep instructor scripts and lesson instructions concise.",
      ),
      lab(
        "Multi-Track Skill Diagnostic",
        "/tools/assess",
        "Use the study mode to model hints and immediate feedback.",
      ),
    ],
    privacyNote:
      "Use synthetic learner examples. Do not enter student marks, disability information or private contact details.",
  },
  {
    courseSlug: "digital-productivity",
    courseTitle: "Digital Productivity",
    category: "Office & Data",
    headline: "Build a weekly work system that survives interruptions.",
    description:
      "Plan a small set of outcomes, time blocks, file names, follow-ups and backups. The goal is a repeatable routine—not a perfect calendar full of tasks.",
    activityTitle: "Weekly digital work plan",
    activityBrief:
      "Use a fictional school, shop or personal project. Keep private appointments and sensitive records out of this public browser worksheet.",
    learnerSteps: [
      "Choose the few outcomes that matter this week and give each a next action.",
      "Place focused work and follow-up time on a calendar with realistic buffers.",
      "Name where files live, who can access them and how you will recover a lost copy.",
    ],
    fields: [
      {
        id: "outcomes",
        label: "Three important weekly outcomes",
        type: "textarea",
        hint: "Write completed results, not a long list of vague activities.",
        placeholder: "Submit the report; confirm the supplier; finish one class assignment…",
      },
      {
        id: "calendar",
        label: "Time blocks, deadlines and buffers",
        type: "textarea",
        hint: "Include breaks, transport or connectivity delays where relevant.",
        placeholder: "Tue 10:00–11:00 report draft; Wed 30-minute review buffer…",
      },
      {
        id: "follow-up",
        label: "Email, forms and follow-up routine",
        type: "textarea",
        hint: "Batch routine checks instead of switching tasks constantly.",
        placeholder: "Check class inbox at 09:00 and 15:00; record a next action for each message…",
      },
      {
        id: "files",
        label: "Folder and file-naming plan",
        type: "textarea",
        hint: "Use a consistent date-topic-version pattern.",
        placeholder: "2026-12-16_project-topic_v01.ext; store working and final copies separately…",
      },
      {
        id: "backup",
        label: "Backup, access and privacy check",
        type: "textarea",
        hint: "Name one recovery route and who should not have access.",
        placeholder: "Daily copy to approved cloud drive; MFA on account; no public sharing link…",
      },
    ],
    qualityChecks: [
      "Every outcome has a next action and a realistic deadline.",
      "The plan includes a buffer and a way to handle a missed task.",
      "Cloud links and shared folders use the minimum access needed.",
      "A second copy exists for important work, with the restore path understood.",
    ],
    relatedTools: [
      lab(
        "What Is the Cloud?",
        "/tools/cloud-explainer",
        "Understand online storage, sharing and data use.",
      ),
      lab(
        "Naira keyboard helper",
        "/tools/naira-keyboard",
        "Practise common Nigerian workplace writing conventions.",
      ),
      lab(
        "File-size converter",
        "/tools/data-size-converter",
        "Estimate how files fit within a storage or data plan.",
      ),
    ],
    privacyNote:
      "Do not enter private appointment details, account names, passwords or real shared-drive URLs.",
  },
  {
    courseSlug: "ai-productivity",
    courseTitle: "AI Productivity",
    category: "Office & Data",
    headline: "Write a prompt that is safe, testable and easy to verify.",
    description:
      "Structure a task for an AI assistant without sending confidential data. Add an output format, verification plan and human decision point. This builder does not call an AI model.",
    activityTitle: "Responsible AI workflow worksheet",
    activityBrief:
      "Use a low-risk, fictional task. Compare your draft prompt and the returned output in the AI tool allowed by your instructor, then record what you corrected.",
    learnerSteps: [
      "Choose a reversible task where a wrong answer can be caught before it causes harm.",
      "Supply only public or fictional context and ask for a defined output format.",
      "Verify important claims against appropriate sources and take responsibility for the final work.",
    ],
    fields: [
      {
        id: "task",
        label: "Task and intended user",
        type: "textarea",
        hint: "State the job to be done, not a vague request to be creative.",
        placeholder: "Draft three practice quiz questions about fictional spreadsheet formulas…",
      },
      {
        id: "context",
        label: "Safe context (public or synthetic only)",
        type: "textarea",
        hint: "Do not include names, credentials, student marks or confidential documents.",
        placeholder: "The learner is a beginner; use invented product prices and plain English…",
      },
      {
        id: "constraints",
        label: "Instructions, constraints and boundaries",
        type: "textarea",
        hint: "Say what the model should not invent or assume.",
        placeholder: "Do not invent sources; flag uncertainty; avoid personal data…",
      },
      {
        id: "format",
        label: "Required output format",
        type: "textarea",
        hint: "Specify structure, length, tone and fields.",
        placeholder: "A table with question, choices, correct answer and explanation…",
      },
      {
        id: "verification",
        label: "Verification, disclosure and human decision",
        type: "textarea",
        hint: "Record how you will check the result before using it.",
        placeholder:
          "Check formula behaviour in Excel; disclose assistance; teacher approves final…",
      },
    ],
    qualityChecks: [
      "The task is appropriate to delegate and a human remains accountable.",
      "No personal, confidential or security-sensitive information is included.",
      "At least one important claim can be checked against an independent source or test.",
      "AI assistance is disclosed when required by the course, client or employer.",
    ],
    safetyGates: [
      {
        label: "I will use only public, synthetic or explicitly approved information.",
        detail: "Do not paste private data, source code secrets or student records.",
      },
      {
        label: "I will check the output before relying on it or submitting it.",
        detail: "Fluency is not evidence of correctness.",
      },
      {
        label: "I can explain the final work and disclose assistance honestly.",
        detail: "AI output is not a substitute for learner understanding.",
      },
    ],
    relatedTools: [
      lab(
        "Multi-Track Skill Diagnostic",
        "/tools/assess",
        "Practise with study hints, then switch to a self-check.",
      ),
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Review length and repeated terms in your final draft.",
      ),
    ],
    privacyNote:
      "No model is called here. If you use a separate AI service, review its terms and data controls and never submit confidential or sensitive information.",
  },
  {
    courseSlug: "mobile-app-development",
    courseTitle: "Mobile App Development",
    category: "Web & Code",
    headline: "Map a mobile user's journey before designing screens.",
    description:
      "Define a single user task, screen sequence, states, accessible controls and offline/error behaviour. Keep the first prototype small enough to test with real learners.",
    activityTitle: "Mobile app flow and screen specification",
    activityBrief:
      "Design a fictional app flow with a clear beginning and end. A screen map is a planning aid; it does not build or publish an app for you.",
    learnerSteps: [
      "Describe the user and the task they are trying to complete.",
      "List each screen, the action available and what changes after that action.",
      "Include loading, empty, error, offline and accessibility states—not only the happy path.",
    ],
    fields: [
      {
        id: "user-task",
        label: "User, need and task",
        type: "textarea",
        hint: "Choose one primary task for the first version.",
        placeholder: "A learner wants to resume the last lesson while offline…",
      },
      {
        id: "flow",
        label: "Screen flow and navigation",
        type: "textarea",
        hint: "Use arrows or one screen per line; show a way back.",
        placeholder: "Home → Course list → Lesson → Practice → Completion summary",
      },
      {
        id: "screen-details",
        label: "Screen content, actions and data",
        type: "textarea",
        hint: "Name the control and the result of activating it.",
        placeholder: "Lesson screen: title, text, download button; download stores a lesson copy…",
      },
      {
        id: "states",
        label: "Loading, empty, error, offline and recovery states",
        type: "textarea",
        hint: "Show what the learner sees when a request or action fails.",
        placeholder: "Offline: show saved lessons; unavailable: offer retry and preserve notes…",
      },
      {
        id: "accessibility",
        label: "Accessibility, privacy and device tests",
        type: "textarea",
        hint: "Include text scaling, touch target, screen reader and data minimisation.",
        placeholder:
          "Test large text; visible focus; clear labels; no unnecessary location access…",
      },
    ],
    qualityChecks: [
      "Each screen supports the primary user task and has a clear next action.",
      "Back, cancel and error recovery are included.",
      "The flow works with assistive technology and a narrow viewport.",
      "The app asks for only the data and permissions it needs.",
    ],
    relatedTools: [
      lab(
        "HTML, CSS & JS Sandbox",
        "/tools/code-studio",
        "Prototype small interactive interface ideas in a browser sandbox.",
      ),
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Check contrast for mobile controls and text.",
      ),
    ],
    privacyNote:
      "Use fictional screens and sample data. Do not include API keys, user records or private device identifiers.",
  },
  {
    courseSlug: "photography",
    courseTitle: "Photography",
    category: "Creative & Media",
    headline: "Plan a photograph with light, intent and consent in mind.",
    description:
      "Record the subject, available light, composition and use before shooting. The exposure helper explains settings; it cannot see the scene or replace a light meter.",
    activityTitle: "Photo shoot and image-use plan",
    activityBrief:
      "Plan a small practice shoot using a phone or camera. Choose a safe location and ask permission before photographing identifiable people or private spaces.",
    learnerSteps: [
      "Decide what the image should communicate and where it may be used.",
      "Observe the light and choose a composition before changing settings.",
      "Review focus, exposure, consent, file backup and image rights after capture.",
    ],
    fields: [
      {
        id: "subject",
        label: "Subject, purpose and intended use",
        type: "textarea",
        hint: "Name the audience and whether the image is editorial, commercial or personal.",
        placeholder: "Product photo for a fictional local craft catalogue…",
      },
      {
        id: "light",
        label: "Light source, direction and time",
        type: "textarea",
        hint: "Describe what you can observe; avoid assuming a setting fixes all light.",
        placeholder: "Window light from camera-left, late morning, no direct sun…",
      },
      {
        id: "composition",
        label: "Framing, viewpoint and background",
        type: "textarea",
        hint: "Write what stays in the frame and what must be removed.",
        placeholder: "Eye-level; clean background; leave negative space on right for copy…",
      },
      {
        id: "settings",
        label: "Exposure and focus experiment",
        type: "textarea",
        hint: "Record the settings and compare the result, not only the number.",
        placeholder: "Try f/4, 1/125 s, ISO 200; check highlight detail and subject motion…",
      },
      {
        id: "consent",
        label: "Consent, permissions and backup",
        type: "textarea",
        hint: "Record the permission plan without entering private contact details.",
        placeholder: "Use a product only; written permission for the location; save two copies…",
      },
    ],
    qualityChecks: [
      "Focus is on the intended subject and motion blur is intentional or corrected.",
      "Highlights and shadows keep detail needed for the image's purpose.",
      "People and private locations have appropriate consent and permissions.",
      "The selected crop and export suit the final destination.",
    ],
    specialty: "photo-exposure",
    relatedTools: [
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Check a photo background before adding text or overlays.",
      ),
      lab(
        "Word Counter",
        "/tools/word-counter",
        "Plan concise alt text, captions or a photo brief.",
      ),
    ],
    privacyNote:
      "Do not upload images here. Ask consent before photographing people, and check location, copyright and intended-use permissions.",
  },
  {
    courseSlug: "video-editing",
    courseTitle: "Video Editing",
    category: "Creative & Media",
    headline: "Plan the story, edit decisions and delivery settings together.",
    description:
      "Create a simple edit decision list, caption/audio checks and an estimated file size. The size estimate is approximate; final exports depend on codec, scene complexity and app settings.",
    activityTitle: "Edit decision list and delivery brief",
    activityBrief:
      "Use fictional footage notes. Keep a clean copy of the original media and make editorial decisions that preserve what the speaker actually meant.",
    learnerSteps: [
      "Identify the audience, platform, message and target duration.",
      "Choose only cuts, titles and transitions that make the story clearer.",
      "Review sound, captions, colour and export on a second device before delivery.",
    ],
    fields: [
      {
        id: "story",
        label: "Audience, purpose and story beats",
        type: "textarea",
        hint: "State the key idea and the order the viewer needs.",
        placeholder: "Hook → explain the issue → show three steps → recap",
      },
      {
        id: "timeline",
        label: "Timeline: source, in/out and edit decision",
        type: "textarea",
        hint: "Use one row per important edit; keep source timecodes clear.",
        placeholder: "A-roll 00:00–00:08: keep opening; B-roll 00:08–00:12: show the product…",
      },
      {
        id: "audio",
        label: "Audio, captions and colour checks",
        type: "textarea",
        hint: "Check speech clarity, caption accuracy and consistent levels.",
        placeholder:
          "Remove room noise carefully; proof captions; compare shots on a neutral display…",
      },
      {
        id: "export",
        label: "Platform, resolution, frame rate and bitrate",
        type: "textarea",
        hint: "Use the destination's current requirements; platform specifications change.",
        placeholder:
          "Vertical 1080 × 1920; use source frame rate; confirm current upload guidance…",
      },
      {
        id: "rights",
        label: "Consent, releases, music and file hand-off",
        type: "textarea",
        hint: "Record the rights and a clear folder/file naming plan.",
        placeholder: "Consent confirmed; licensed music; export plus project file; dated version…",
      },
    ],
    qualityChecks: [
      "The edit has a clear beginning, middle and end at the intended pace.",
      "Speech is understandable and captions match the final cut.",
      "The video retains the speaker's meaning and required disclosures.",
      "The final export plays from start to end on a second device.",
    ],
    specialty: "video-export",
    relatedTools: [
      lab("Word Counter", "/tools/word-counter", "Estimate voice-over length and caption density."),
      lab(
        "Colour Contrast & Palettes",
        "/tools/color-contrast",
        "Check text overlays on representative frames.",
      ),
    ],
    privacyNote:
      "Do not upload footage to this page. Obtain consent and rights for footage, music, images and identifiable people.",
  },
  {
    courseSlug: "wordpress",
    courseTitle: "WordPress",
    category: "Web & Code",
    headline: "Plan a WordPress site that can be updated and recovered safely.",
    description:
      "Map a small site, content owner, update plan, backup/restore test and launch checks. Avoid installing a plugin just because it is popular.",
    activityTitle: "WordPress site map and launch checklist",
    activityBrief:
      "Design a simple, fictional small-business or community site. Decide who will maintain it after launch before choosing themes or plugins.",
    learnerSteps: [
      "Choose the smallest useful set of pages and assign an owner for each.",
      "Limit themes and plugins to those with a clear need and a maintained source.",
      "Back up, test restore and check security, accessibility and forms before launch.",
    ],
    fields: [
      {
        id: "site",
        label: "Site purpose, audience and owner",
        type: "textarea",
        hint: "Name who approves updates and who can publish.",
        placeholder: "A fictional tailoring studio; owner reviews enquiries and prices…",
      },
      {
        id: "pages",
        label: "Page map and calls to action",
        type: "textarea",
        hint: "Each page should answer a visitor question.",
        placeholder: "Home · Services · Portfolio · About · Contact · Privacy",
      },
      {
        id: "content",
        label: "Content owner, update frequency and media rights",
        type: "textarea",
        hint: "Plan ongoing content ownership, not just launch day.",
        placeholder: "Owner reviews service details quarterly; use only approved project images…",
      },
      {
        id: "extensions",
        label: "Theme/plugin need and alternatives",
        type: "textarea",
        hint: "Record why an extension is needed and how it will be maintained.",
        placeholder:
          "Use core blocks first; add a form plugin only if native forms are insufficient…",
      },
      {
        id: "operations",
        label: "Backup, update, restore and launch checks",
        type: "textarea",
        hint: "A backup is useful only if restoration is understood and tested.",
        placeholder:
          "Off-site backup; update staging first; test restore; check SSL, forms and mobile…",
      },
    ],
    qualityChecks: [
      "Only required accounts have administrator privileges and MFA where available.",
      "A recent backup was restored in a safe test environment.",
      "Forms, navigation, accessibility and mobile layout were checked before launch.",
      "Plugin/theme owners and update responsibilities are documented.",
    ],
    relatedTools: [
      lab(
        "Flexbox & Grid Trainer",
        "/tools/css-layout-lab",
        "Understand the responsive layout patterns behind themes.",
      ),
      lab(
        "Security Assessment Checklist",
        "/tools/security-assessment",
        "Review basic security controls without scanning a site.",
      ),
      lab(
        "Password Strength",
        "/tools/password-strength",
        "Generate or test sample passwords locally; never use real secrets.",
      ),
    ],
    privacyNote:
      "Use a practice site. Never share WordPress admin credentials, database passwords, private backup links or client records.",
  },
  {
    courseSlug: "data-analytics",
    courseTitle: "Data Analytics",
    category: "Office & Data",
    headline: "Translate a business question into a defensible analysis plan.",
    description:
      "Define the decision, unit of analysis, metric, data-quality checks, chart and caveat before querying. Pair the brief with the SQL and spreadsheet sandboxes.",
    activityTitle: "Data question and evidence planner",
    activityBrief:
      "Use a synthetic Port Harcourt business dataset. Do not treat a chart as proof until the source, denominator and missing values are understood.",
    learnerSteps: [
      "Write the decision-maker's question and the action the answer may support.",
      "Define each metric, unit, time period, exclusions and quality check.",
      "Choose a chart that answers the question and state uncertainty or missing data.",
    ],
    fields: [
      {
        id: "question",
        label: "Decision question and intended audience",
        type: "textarea",
        hint: "Make the question answerable from available evidence.",
        placeholder: "Which fictional product categories need stock review this week?",
      },
      {
        id: "dataset",
        label: "Dataset, unit of analysis and time period",
        type: "textarea",
        hint: "One row must mean one thing; define date range and source.",
        placeholder: "One row per paid order; 1–30 November; synthetic POS export…",
      },
      {
        id: "quality",
        label: "Missing, duplicate and outlier checks",
        type: "textarea",
        hint: "Record how each issue will be detected and handled.",
        placeholder:
          "Check unique order ID; compare totals; flag null category; do not impute without approval…",
      },
      {
        id: "metrics",
        label: "Metric definitions and denominator",
        type: "textarea",
        hint: "Write the numerator, denominator and time window.",
        placeholder: "Average order value = paid revenue ÷ count of paid orders…",
      },
      {
        id: "story",
        label: "Chart choice, insight, caveat and next action",
        type: "textarea",
        hint: "Separate observation, interpretation and recommendation.",
        placeholder: "Line chart by week; stock-outs are not captured; confirm with store records…",
      },
    ],
    qualityChecks: [
      "The source, timeframe and row meaning are documented.",
      "Every percentage or average has a clear denominator and unit.",
      "Missing data and limits are stated rather than hidden.",
      "A decision-maker can identify the next action without overreading the chart.",
    ],
    relatedTools: [
      lab(
        "SQL & CSV Analytics Sandbox",
        "/tools/sql-datalab",
        "Practise SELECT, JOIN, GROUP BY and CSV exploration on synthetic data.",
      ),
      lab(
        "Spreadsheet Formula Studio",
        "/tools/excel-formula-lab",
        "Build and check spreadsheet calculations.",
      ),
    ],
    privacyNote:
      "Use synthetic or explicitly approved, de-identified data. Never upload customer, payroll, health or student records.",
  },
  {
    courseSlug: "computer-networking",
    courseTitle: "Computer Networking",
    category: "Hardware & Security",
    headline: "Plan a small network and calculate an IPv4 subnet safely.",
    description:
      "Work through addressing, device roles, Wi-Fi coverage and verification. The subnet calculator is a classroom aid; it does not connect to or test a network.",
    activityTitle: "Small-office network design brief",
    activityBrief:
      "Plan a fictional training-room network. Do not change a live router or production network without the owner's permission and an instructor's supervision.",
    learnerSteps: [
      "Count devices and identify the services the network must support.",
      "Choose a private address range and subnet size with room for expected growth.",
      "Document the router, DHCP, Wi-Fi security, cable labels and verification tests.",
    ],
    fields: [
      {
        id: "site",
        label: "Fictional site, users and device count",
        type: "textarea",
        hint: "Include wired, Wi-Fi, guest and infrastructure devices.",
        placeholder: "Training room: 12 learner laptops, instructor PC, printer, access point…",
      },
      {
        id: "addressing",
        label: "Address range, subnet and DHCP plan",
        type: "textarea",
        hint: "Use a private IPv4 range and leave room for growth.",
        placeholder: "192.168.40.0/27; DHCP pool .10–.29; reserve router and printer…",
      },
      {
        id: "layout",
        label: "Router, switch, access-point and cable layout",
        type: "textarea",
        hint: "Identify device roles and label each cable/port.",
        placeholder:
          "Router → managed switch → instructor AP; wired printer; separate guest Wi-Fi…",
      },
      {
        id: "security",
        label: "Wi-Fi, admin access and segmentation",
        type: "textarea",
        hint: "Use unique admin credentials, supported encryption and least privilege.",
        placeholder:
          "Change default admin; use WPA2/3 supported by devices; isolate guest network…",
      },
      {
        id: "tests",
        label: "Connectivity checks and rollback plan",
        type: "textarea",
        hint: "Write what should work and how to undo a failed change.",
        placeholder: "Check link, DHCP lease, gateway and DNS; save config before maintenance…",
      },
    ],
    qualityChecks: [
      "Subnet capacity includes infrastructure and a realistic growth margin.",
      "Guest and trusted devices have appropriate separation.",
      "Router management is not exposed to guests or the public internet.",
      "A change window, saved configuration and rollback path are documented.",
    ],
    specialty: "ipv4-subnet",
    relatedTools: [
      lab(
        "Security Assessment Checklist",
        "/tools/security-assessment",
        "Review network and access controls without connecting to a target.",
      ),
      lab(
        "File-size converter",
        "/tools/data-size-converter",
        "Practise capacity and transfer-size conversions.",
      ),
    ],
    privacyNote:
      "Use an invented lab network. Do not enter public target addresses or make changes to a real network without written permission.",
  },
  {
    courseSlug: "it-support",
    courseTitle: "IT Support",
    category: "Hardware & Security",
    headline: "Turn a vague complaint into a clear, respectful support ticket.",
    description:
      "Capture impact, urgency, reproduction steps, safe checks, communication and escalation. The priority matrix is a teaching example, not an SLA or a substitute for employer policy.",
    activityTitle: "Helpdesk ticket and triage worksheet",
    activityBrief:
      "Use a fictional user and device. Ask permission before remote access, never request a password and confirm the fix with the person who reported the issue.",
    learnerSteps: [
      "Restate the user's issue in plain, non-blaming language.",
      "Determine who is affected and whether work can continue safely.",
      "Record tests and results, communicate the next update and escalate when outside authority.",
    ],
    fields: [
      {
        id: "summary",
        label: "Short issue summary",
        type: "text",
        hint: "Describe the user-visible impact, not a guessed cause.",
        placeholder: "Shared printer is unavailable to the reception desk",
      },
      {
        id: "scope",
        label: "Who/what is affected and business impact",
        type: "textarea",
        hint: "Use counts and roles, not real names or personal information.",
        placeholder: "Three reception users; printing is delayed; no confidential output exposed…",
      },
      {
        id: "reproduction",
        label: "Safe reproduction steps and exact message",
        type: "textarea",
        hint: "Quote non-sensitive error text and note time/device type.",
        placeholder: "Open test document → choose printer → queue remains pending…",
      },
      {
        id: "checks",
        label: "Checks attempted and observed results",
        type: "textarea",
        hint: "One change at a time; include user approval for remote steps.",
        placeholder:
          "Checked printer power and queue; test page still pending; no driver reinstall yet…",
      },
      {
        id: "communication",
        label: "User update, owner and next update time",
        type: "textarea",
        hint: "Tell the user what is known, what is not, and when they will hear again.",
        placeholder: "Assigned to support; workaround agreed; update by 14:00…",
      },
    ],
    qualityChecks: [
      "The issue is stated without blaming the user or guessing the root cause.",
      "Impact and urgency are assessed separately.",
      "No password, MFA code or unnecessary personal information is recorded.",
      "The user knows the owner, safe workaround and next update time.",
    ],
    specialty: "support-triage",
    relatedTools: [
      lab(
        "Security Assessment Checklist",
        "/tools/security-assessment",
        "Review basic control questions before escalating a security concern.",
      ),
      lab(
        "CV Builder",
        "/tools/cv-builder",
        "Capture support simulations as honest portfolio evidence.",
      ),
    ],
    privacyNote:
      "Never record passwords, MFA codes, recovery tokens or private user records. Use a fictional ticket until you are authorized in a real support role.",
  },
];

export function getCourseToolkit(courseSlug: string): CourseToolkitDefinition | undefined {
  return COURSE_TOOLKITS.find((toolkit) => toolkit.courseSlug === courseSlug);
}
