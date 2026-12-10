export type NoteChapter = {
  slug: string;
  title: string;
  blurb: string;
  /** Range membership, used by the numbered chapters of the learning path. */
  from: number;
  to: number;
  /**
   * Explicit membership for chapters whose posts are not contiguous in reading
   * order. When present this wins over `from`/`to`, because a strand assembles
   * posts from across the series rather than a slice of it.
   */
  orders?: readonly number[];
  /** Course a reader can take if they want this taught in the room. */
  courseSlug?: string;
  courseLabel?: string;
};

/** Twenty-one chapters of ten. The series is one line; the chapters are how a person finds their place. */
export const noteChapters: NoteChapter[] = [
  {
    slug: "the-first-sitting",
    title: "The first sitting",
    blurb: "The machine, files, the keyboard, the internet, email, and the first traps.",
    from: 1,
    to: 10,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "keeping-the-machine",
    title: "Keeping the machine",
    blurb: "Letters, photographs, updates, backup, Wi‑Fi, power, forms, and a slow computer.",
    from: 11,
    to: 20,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "files-that-travel",
    title: "Files that travel",
    blurb: "Install, uninstall, copy, screenshots, zip, Bluetooth, and what a PDF is for.",
    from: 21,
    to: 30,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "finding-your-way",
    title: "Finding your way",
    blurb: "Folders, names, search, the taskbar, sound, brightness, and extra devices.",
    from: 31,
    to: 40,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "other-peoples-computers",
    title: "Other people’s computers",
    blurb: "Battery, heat, the webcam, cookies, a shared machine, bookmarks, and signing out.",
    from: 41,
    to: 50,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "everyday-office",
    title: "Everyday office",
    blurb:
      "Tables, calendar, contacts, QR codes, WhatsApp Web, maps, a poster, and “virus” scares.",
    from: 51,
    to: 60,
    courseSlug: "microsoft-office",
    courseLabel: "Microsoft Office",
  },
  {
    slug: "writing-on-the-page",
    title: "Writing on the page",
    blurb:
      "Two windows, lists, spell check, find and replace, undo, page numbers, Cc, and a signature.",
    from: 61,
    to: 70,
    courseSlug: "microsoft-office",
    courseLabel: "Microsoft Office",
  },
  {
    slug: "spreadsheets-and-sharing",
    title: "Spreadsheets and sharing",
    blurb: "Open with, file size, drag and drop, a CV, Google Docs, comments, sort, and print.",
    from: 71,
    to: 80,
    courseSlug: "microsoft-office",
    courseLabel: "Microsoft Office",
  },
  {
    slug: "the-phone",
    title: "The phone",
    blurb: "Money on a grid, video, captions, airplane mode, storage, permissions, and a hotspot.",
    from: 81,
    to: 90,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "stay-safe",
    title: "Stay safe",
    blurb:
      "Locks, a stolen phone, OTPs, public Wi‑Fi, scanning a page, and the prize that wants a fee.",
    from: 91,
    to: 100,
    courseSlug: "cybersecurity",
    courseLabel: "Cybersecurity",
  },
  {
    slug: "on-your-own",
    title: "On your own",
    blurb:
      "Shortcuts, the phone keyboard, voice typing, email in the pocket, uploads, papers in Drive, recovery, the second lock, the lying forward, and the first honest online purchase.",
    from: 101,
    to: 110,
    courseSlug: "computer-basics-typing",
    courseLabel: "Computer Basics",
  },
  {
    slug: "the-wider-street",
    title: "The wider street",
    blurb:
      "The bank app, a new phone, selling, the ride, government portals, free learning, a work profile, the cloned voice, the yearly clean, and teaching the next person.",
    from: 111,
    to: 120,
    courseSlug: "digital-productivity",
    courseLabel: "Digital Productivity",
  },
  {
    slug: "where-this-leads",
    title: "Where this leads",
    blurb:
      "The analyst, the SOC, SIEM, zero trust, the fence check, TCP/IP, the digital signature, the frontend developer, the machine-learning engineer, and the teams that build.",
    from: 121,
    to: 130,
    courseSlug: "cybersecurity",
    courseLabel: "Cybersecurity",
  },
  {
    slug: "making-a-living",
    title: "Making a living",
    blurb:
      "Data analytics, building an app, choosing a school, IT support, websites for shops, social media, design, remote work, pricing your work, and the portfolio that proves it.",
    from: 131,
    to: 140,
    courseSlug: "business-freelancing",
    courseLabel: "Business & Freelancing",
  },
  {
    slug: "the-working-life",
    title: "The working life",
    blurb:
      "The first paid client, AI assistants, books for a one-person business, client secrets, the body at the desk, learning in public, quiet clients, a first hire, certificates, and the long game.",
    from: 141,
    to: 150,
    courseSlug: "business-freelancing",
    courseLabel: "Business & Freelancing",
  },
  {
    slug: "standing-taller",
    title: "Standing taller",
    blurb:
      "Checking results, the family table, the CV that gets read, the screen interview, slides, email that gets answered, notes that last, the pivot table, health online, and the upgrade habit.",
    from: 151,
    to: 160,
    courseSlug: "digital-productivity",
    courseLabel: "Digital Productivity",
  },
  {
    slug: "the-pocket-and-the-purse",
    title: "The pocket and the purse",
    blurb:
      "USSD banking, line deductions, data bundles, ATMs and POS, power banks and surges, prepaid tokens, booking a flight, the VPN, loan apps, and the money that doubles.",
    from: 161,
    to: 170,
    courseSlug: "digital-productivity",
    courseLabel: "Digital Productivity",
  },
  {
    slug: "the-workshop-and-the-bench",
    title: "The workshop and the bench",
    blurb:
      "Dark screens, screaming fans, clicking drives, liquid spills, used-laptop inspection, charger math, blue screens, RAM upgrades, repairs manners, and ten years from one machine.",
    from: 171,
    to: 180,
    courseSlug: "computer-repairs",
    courseLabel: "Computer Hardware & Repairs",
  },
  {
    slug: "the-wire-and-the-wave",
    title: "The wire and the wave",
    blurb:
      "The road to the house, the five lights, Wi‑Fi and the cable, megabytes, the sick network, names and numbers, the shared printer, the neighbours, the rescue wire, and the shop's three courtyards.",
    from: 181,
    to: 190,
    courseSlug: "computer-networking",
    courseLabel: "Computer Networking",
  },
  {
    slug: "the-person-people-call",
    title: "The person people call",
    blurb:
      "Listening first, the five questions, fixing without formatting, the honest reset, backup in two houses, a new machine set up, the price sentence, help from across town, the border, and support as bread.",
    from: 191,
    to: 200,
    courseSlug: "it-support",
    courseLabel: "IT Support",
  },
  {
    slug: "the-road-ahead",
    title: "The road ahead",
    blurb:
      "The assistant that types, asking clearly, checking the homework, the school desk, the office desk, pictures and voices, the judgment that stays, learning faster, the work that stays, and the quiet hour owed.",
    from: 201,
    to: 210,
    courseSlug: "ai-productivity",
    courseLabel: "AI Productivity",
  },
  {
    slug: "companion-articles",
    title: "Companion articles",
    blurb:
      "Longer pieces outside the learning path: the security terms the search data showed people are looking for, the careers they lead to, and the questions the series answers only in passing.",
    from: 1001,
    to: 1099,
    courseSlug: "cybersecurity-foundations",
    courseLabel: "Cybersecurity",
  },
  /* ---- The sixty companion articles, grouped the way they were written ----
   *
   * These four strands were filed under a single "Companion articles" chapter
   * when they shipped, which meant the only place a reader could find "how to
   * build an app with AI" was a chapter whose title never mentioned AI, apps or
   * design. Strand membership does not follow reading order — Strand A and
   * Strand B alternate between 1101 and 1136 — so the chapters carry explicit
   * `orders` instead of a range.
   */
  {
    slug: "build-with-ai",
    title: "Build an app with AI",
    blurb:
      "What an app really is, prompts that produce working code, the backend and database you cannot see, logins and permissions, testing, security, and the list to run before you publish.",
    from: 1101,
    to: 1136,
    orders: [
      1101, 1102, 1103, 1104, 1105, 1108, 1109, 1111, 1112, 1115, 1116, 1117, 1118, 1122, 1135,
      1136,
    ],
  },
  {
    slug: "design-that-works",
    title: "Design that works",
    blurb:
      "Contrast, layout and spacing, type, colour, forms, the empty and error states, touch targets, accessibility, and testing the result with five real people.",
    from: 1106,
    to: 1134,
    orders: [1106, 1107, 1110, 1113, 1114, 1119, 1120, 1121, 1129, 1130, 1131, 1132, 1133, 1134],
  },
  {
    slug: "teaching-that-lands",
    title: "Teaching that lands",
    blurb:
      "Writing a lesson that actually teaches, the explanation sequence, what learning science says about notes, a sixteen-point check for any explanation, and testing material on a first-time reader.",
    from: 1123,
    to: 1128,
    orders: [1123, 1124, 1125, 1126, 1127, 1128],
  },
  {
    slug: "shipping-and-money",
    title: "Shipping, money and the long game",
    blurb:
      "No-code or real code, testing a tool before you pay, reviewing code you did not write, pricing, clients, taking payments in Nigeria, and a twelve-week plan built around finished work.",
    from: 1137,
    to: 1160,
    courseSlug: "business-freelancing",
    courseLabel: "Business & Freelancing",
  },
];

/** Chapter for a lesson order, or undefined for companion articles (1000+). */
export function chapterContains(chapter: NoteChapter, order: number): boolean {
  if (chapter.orders) return chapter.orders.includes(order);
  return order >= chapter.from && order <= chapter.to;
}

export function chapterForOrder(order: number): NoteChapter | undefined {
  return noteChapters.find((c) => chapterContains(c, order));
}

/**
 * True when the order belongs to the companion-article section (1000+).
 *
 * Companions are deliberately outside the 1–210 learning path: they do not
 * belong to a chapter of the course and they must not appear between two
 * lessons in reading order. They are still published, indexable articles, so
 * anything that filters by chapter has to know they exist — otherwise they
 * are reachable by direct link and invisible everywhere else.
 */
export function isCompanionOrder(order: number): boolean {
  return order >= 1000;
}
