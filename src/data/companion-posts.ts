import type { BlogBlock, BlogPost } from "./blog-meta";

/**
 * Companion articles answering the question clusters in the 2026-11 Search
 * Console export that the 210-lesson series cannot answer.
 *
 * ## Why these are separate from `blog.ts`
 *
 * The series in `blog.ts` is one continuous course in reading order (orders
 * 1–210, grouped into 21 chapters of ten). Adding articles to it would break
 * `note-chapters.ts`, which maps chapters to order ranges. These are companions:
 * same voice, same author, but outside the learning path.
 *
 * ## What qualified a topic
 *
 * Only three things got an article, in this order of preference:
 *
 *   1. **A measured cluster with no answerable page.** "what is zero trust
 *      security" drew 189 impressions at position 4.13 into a glossary entry
 *      that permanently redirects. That is the site being ranked and refusing
 *      the reader.
 *   2. **A measured cluster where the existing page loses on shape, not pitch.**
 *      "soc room" drew 140 impressions across ambiguous queries — the site has
 *      never decided what such a person actually wants.
 *   3. **A task the corpus names but never teaches.** The notes mention agile,
 *      certification and career paths without a page a reader can act on.
 *
 * Everything else in the export was deliberately not written. The megabyte
 * cluster is the largest in the data and got nothing, because
 * `/blog/kilobytes-and-megabytes` already opens with the right answer and still
 * loses to Google's own instant answer. Writing a competing page would be work
 * that cannot succeed. See `docs/gsc-search-console-audit-2026-11.md` §4.
 *
 * ## Editorial constraints these follow
 *
 * `docs/editorial-content-operations.md` binds every page here:
 *   · each names a specific learner task, not a search phrase
 *   · no invented publication or review dates
 *   · no fictional story presented as a measured outcome
 *   · time-sensitive claims link to a primary source
 *   · every page has a recovery paragraph ("if this went wrong")
 */

const p = (text: string): BlogBlock => ({ type: "p", text });
const h2 = (text: string): BlogBlock => ({ type: "h2", text });
const ul = (items: string[]): BlogBlock => ({ type: "ul", items });
const table = (headers: string[], rows: string[][], caption?: string): BlogBlock => ({
  type: "table",
  headers,
  rows,
  ...(caption ? { caption } : {}),
});
const fig = (src: string, alt: string, caption: string): BlogBlock => ({
  type: "figure",
  src,
  alt,
  caption,
});

const AUTHOR = "Ellis Dennis Graham";
const SERIES = "Companion articles";

export const companionPosts: BlogPost[] = [
  /* ================================================================
   * 1. Zero Trust — 189 impressions, position 4.13, redirected
   * ================================================================ */
  {
    slug: "zero-trust-in-plain-words",
    title: "Zero Trust, explained without the vendor slides",
    seoTitle: "What Is Zero Trust Security? Plain-English Explanation",
    seoDescription:
      "Zero Trust means nothing is trusted because it is inside the office network. What the three principles actually require, what they cost, and where Nigerian organisations start.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Zero Trust is a security model that stops trusting anything because of where it sits. Being inside the office network, or on a staff laptop, no longer grants access on its own — every request is checked for who is asking, from which device, and whether that device still looks healthy. It is not a product you buy; it is a decision about what evidence you require before you say yes.",
    excerpt:
      "Zero Trust is a security model, not a product. What the three principles actually require of a small organisation, what it costs to start, and the two places it goes wrong.",
    learningObjectives: [
      "Explain Zero Trust in one sentence without using the word 'perimeter'.",
      "Name the three principles and give one concrete change for each.",
      "Identify which of your current controls are trust-by-location.",
      "Run a first assessment with the free checklist tool.",
    ],
    series: SERIES,
    order: 1001,
    author: AUTHOR,
    cover: "/images/blog/zero-trust-doors.jpg",
    coverAlt: "A row of office doors, each with its own card reader.",
    body: [
      p(
        "If you ask ten vendors what Zero Trust means you will get ten answers and eleven prices. Strip the marketing away and it is a single idea with three consequences: nothing is trusted because of where it is. That is the whole model. Everything else is how you implement it.",
      ),
      fig(
        "/images/blog/zero-trust-gate-check.jpg",
        "A security guard checking identification at a gate rather than waving cars through.",
        "The gates matter less than the check. Zero Trust moves the decision from the gate to the door — and repeats it every time.",
      ),
      h2("The thing Zero Trust replaces"),
      p(
        "Most small organisations run what is called perimeter security: a firewall around the office, and once you are inside it, you can reach the file server, the printer, the accounting package and the admin console. Trust is granted at the door and never asked about again. That model made sense when everyone sat in one building and the servers were down the corridor.",
      ),
      p(
        "It stopped making sense when work left the building. Staff check email on a phone at home. A supplier logs in from another country. A laptop that was safe last week is taken to a café and comes back with something on it. In a perimeter model, that laptop walks back inside the wall and is trusted again, because the only question the network knows how to ask is 'are you inside?'.",
      ),
      h2("What the three principles actually require"),
      table(
        ["Principle", "What it means in practice", "A first change that costs nothing"],
        [
          [
            "Verify explicitly",
            "Every access request is checked on its own merits: who, what device, where, is the device healthy. Access is not inherited from a previous check.",
            "Turn on two-step verification for email and for every admin account. This is the single highest-value change available to a small organisation.",
          ],
          [
            "Use least-privilege access",
            "People get the access their job needs, for as long as they need it, and no longer.",
            "Find the shared admin account. Give each person their own, and remove the shared one.",
          ],
          [
            "Assume breach",
            "Design as though someone is already inside. Limit how far they can move and make sure you would notice.",
            "Ask when a backup was last restored, not when it was last taken. If nobody knows, test one this month.",
          ],
        ],
        "The three principles, as published by NIST SP 800-207 — and a free first step for each.",
      ),
      h2("Why 'we have a firewall' is not an answer"),
      p(
        "A firewall is still useful. It is just no longer the thing that decides whether someone gets in. The distinction that matters is between a control that says yes once and a control that says yes every time. Zero Trust is the second kind, and the reason organisations move to it is that the first kind fails silently: nobody notices the day the trust was wrongly granted.",
      ),
      p(
        "This is not a theoretical concern in Nigeria. The Central Bank's risk-based cybersecurity framework already expects financial institutions to maintain continuous monitoring rather than a single gate, and data-protection rules require you to know where personal data lives so you can protect and delete it. Both of those are Zero Trust assumptions wearing different clothes.",
      ),
      h2("Where it goes wrong"),
      p("Two failure modes are common enough to warn about before you start."),
      ul([
        "**Buying a product and calling it done.** Zero Trust is a set of decisions. A vendor can sell you tools that help you make them, but if nobody has decided what evidence you require before granting access, the tool has nothing to enforce.",
        "**Applying it everywhere at once.** An organisation that tries to re-architect every system in one quarter stalls halfway and ends up with two half-models and no clear rule. Start with the accounts that can do the most damage: email administration, finance, and anything holding customer data.",
      ]),
      fig(
        "/images/blog/analyst-monitor-grid.jpg",
        "Multiple monitors showing dashboards in a security operations centre.",
        "Monitoring is the part people skip. A model built on 'assume breach' needs someone to notice a breach.",
      ),
      h2("What to do this week"),
      p(
        "Do not start with a strategy document. Start by finding out how much of your current access is granted by location rather than by identity. The free assessment tool below asks the ten questions that reveal it, scores what you find in the same bands a real security ticket would use, and produces a report you can keep.",
      ),
      p(
        "If this went wrong: the most common problem is discovering that a critical system cannot support individual accounts — a piece of software from 2013 that only has one login. Do not force it. Put it behind a network rule that only allows the office, write down that it is an accepted risk with a date and a name, and revisit it when the software is replaced. An accepted and recorded risk is a managed risk; an ignored one is not.",
      ),
      h2("Where to read the primary sources"),
      p(
        "NIST publishes the reference architecture as SP 800-207, which is free and readable in an afternoon. The UK's National Cyber Security Centre publishes a shorter set of design principles for people who want the same ideas without the federal formatting. Both are linked below. The CEA Cybersecurity course teaches assessment and response with a practical assessment report as its final piece of work.",
      ),
    ],
  },
  /* ================================================================
   * 2. What a vulnerability assessment is — 172 impressions, position 2.04
   * ================================================================ */
  {
    slug: "what-a-vulnerability-assessment-is",
    title: "What a vulnerability assessment is, and what it is not",
    seoTitle: "Vulnerability Assessment: What It Is (and Is Not)",
    seoDescription:
      "A vulnerability assessment finds and ranks weaknesses; a penetration test proves they can be exploited. What each produces, how severity is scored, and how to write the report.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "A vulnerability assessment is a structured check of your systems against known weaknesses, written up as a ranked list: what is weak, how bad it would be, and how easily someone could use it. It asks 'what is exposed?'. A penetration test asks a different question — 'can I actually get in?' — and is done after, not instead.",
    excerpt:
      "A vulnerability assessment ranks what is weak. A penetration test proves it can be exploited. What each one produces, how severity is scored, and how to write a report nobody ignores.",
    learningObjectives: [
      "Distinguish a vulnerability assessment from a penetration test and from a scan.",
      "Score a finding using the CVSS v3.1 severity bands.",
      "Write findings a non-technical manager can act on.",
      "Run a first assessment with the free checklist.",
    ],
    series: SERIES,
    order: 1002,
    author: AUTHOR,
    cover: "/images/blog/scan-report-paper.jpg",
    coverAlt: "A printed assessment report on a desk beside a pen and a laptop.",
    body: [
      p(
        "Three words get used as though they mean the same thing: scan, vulnerability assessment, penetration test. They produce very different things, cost very different amounts, and one of them can be done this week by one person with a notebook.",
      ),
      table(
        ["", "What it asks", "What you get", "Who does it", "Rough effort"],
        [
          [
            "Vulnerability scan",
            "What versions and settings are exposed?",
            "A machine-generated list, usually with many false positives and no context.",
            "A tool, run on a schedule.",
            "Minutes to hours, recurring",
          ],
          [
            "Vulnerability assessment",
            "What is weak, how bad, and how easily exploited?",
            "A contextual, ranked list with an owner for each item.",
            "A person who understands the business, often with a tool's help.",
            "One to five days, per cycle",
          ],
          [
            "Penetration test",
            "Can I actually get in, and how far could I go?",
            "Evidence: a path to a specific asset and proof it is reachable.",
            "A specialist, under a written scope.",
            "A week or more, occasionally",
          ],
        ],
        "The three are complements. Most organisations need the middle row first, and it is the cheapest.",
      ),
      h2("Why the middle row is the one to start with"),
      p(
        "A scan tells you a hundred things and ranks none of them, so it usually produces a spreadsheet nobody opens. A penetration test tells you whether a determined attacker could get in, which is valuable, expensive, and answers a question you may not need answered yet. An assessment sits between: it looks at what you run, judges each weakness against what the business actually needs to protect, and hands back an order of work.",
      ),
      p(
        "If you have never done any of the three, the assessment is the one that will change how you spend the next six months.",
      ),
      h2("Scoring: the numbers are not arbitrary"),
      p(
        "Severity discussions get emotional without a scale, because 'critical' comes to mean 'the thing I care about'. The industry answer is CVSS, and the vocabulary is worth learning even if you never calculate a score by hand:",
      ),
      table(
        ["Band", "CVSS v3.1 range", "How to read it"],
        [
          ["None", "0.0", "No measurable impact. Worth recording, not worth a meeting."],
          ["Low", "0.1 – 3.9", "Minor. Fix in the normal course of work."],
          [
            "Medium",
            "4.0 – 6.9",
            "Real but constrained, or requires conditions that are not always present.",
          ],
          ["High", "7.0 – 8.9", "Serious. Should be scheduled, not queued behind features."],
          ["Critical", "9.0 – 10.0", "Act now, and tell someone."],
        ],
        "CVSS v3.1 qualitative severity, as published by FIRST.",
      ),
      p(
        "Two cautions come with the scale. First, a CVSS score describes the weakness, not your risk — a critical vulnerability on a machine that holds nothing and is reachable by nobody is not your emergency. Second, the score is not a priority order on its own. Combine it with exposure: is it on the internet, who can reach it, what does it hold.",
      ),
      fig(
        "/images/blog/checklist-notebook-pen.jpg",
        "A checklist in a notebook with a pen resting on it.",
        "The output of an assessment is a list someone can own, not a PDF someone files.",
      ),
      h2("What the report actually has to say"),
      p(
        "An assessment report that says 'eight vulnerabilities found, three critical' has failed. A reader cannot act on it. Each finding needs four things:",
      ),
      ul([
        "**What it is** — in a sentence a manager who does not do security can repeat correctly.",
        "**How it would be used** — the plausible path from the weakness to a consequence. Not a scenario invented to frighten; the realistic one.",
        "**How bad and how easy** — the band, plus a plain-language reason. 'High, because anyone with the address can reach it without logging in' beats 'CVSS 8.1'.",
        "**What to do, and who owns it** — one owner with a name, and a decision to fix, mitigate or accept. An accepted risk with a date and a name is a legitimate outcome; an ignored one is not.",
      ]),
      h2("The mistake nobody warns you about"),
      p(
        "Assessments are often run by the person who built the systems. That person is the most efficient assessor and the least reliable one, because the things they are confident about are exactly the things an outsider would question. The fix is not to hire an outsider for everything; it is to have the assessor write down the assumption behind each 'this is fine', so a second person can disagree with the assumption rather than the person.",
      ),
      p(
        "If this went wrong: the usual failure is a report that is technically correct and practically dead — no owners, no dates, filed. If that has happened to you, the salvage is one page. Take the three worst findings, write an owner and a date beside each, and put it somewhere the owner already looks. The full report can follow later; the one page is what changes anything.",
      ),
      h2("Try it"),
      p(
        "The free assessment tool asks the ten questions that surface most of what a first assessment finds, scores what you tick in CVSS bands, and produces a report you can copy. It cannot see your systems and does not pretend to — it tells you what to look at and where to start.",
      ),
    ],
  },

  /* ================================================================
   * 4. Digital signatures — 35 impressions, position 3.91
   * ================================================================ */
  {
    slug: "signed-or-just-a-picture",
    title: "Signed, or just a picture? How to tell",
    seoTitle: "Digital Signature vs Scanned Signature: How to Tell",
    seoDescription:
      "A pasted signature image protects nothing. A digital signature fails if one byte changes. How to check a signed PDF in a minute, and what a certificate fingerprint proves.",
    category: "cybersecurity",
    articleType: "troubleshooting",
    difficulty: "Beginner",
    quickAnswer:
      "Open the document's signature panel. If it lists a named signer, an issuer, and says the document is unmodified since signing, it is a real digital signature. If the panel is empty and the signature is just an image, nothing about that document is protected — anyone can edit it and paste the picture back.",
    excerpt:
      "Most documents people call 'signed' are a photograph of ink. Here is the one-minute check that tells them apart, and why the difference decides whether a disputed contract holds.",
    learningObjectives: [
      "Check whether a PDF carries a real digital signature.",
      "Explain what a digital signature proves and what it does not.",
      "Read a certificate fingerprint and tell SHA-256 from SHA-1.",
      "Decide what evidence to require before accepting a signed document.",
    ],
    series: SERIES,
    order: 1004,
    author: AUTHOR,
    cover: "/images/blog/signature-block.jpg",
    coverAlt: "A signature block at the end of a printed contract.",
    body: [
      p(
        "A contract arrives on WhatsApp. It has a signature at the bottom, in blue ink. It looks exactly like the signed copy you would get by post. It is not signed in any sense that would help you if the other party later says the figure was different.",
      ),
      fig(
        "/images/blog/email-signature.jpg",
        "A signature as it appears at the bottom of an email.",
        "Three things get called a signature: an image, a scan, and cryptographic proof. Only one of them can fail when someone tampers.",
      ),
      h2("The one-minute check"),
      p(
        "For any PDF, the check is a signature panel. In most readers it is under View, then Signatures or Signature Panel. What you are looking for is a list of signers with three facts: who signed, which authority vouches for them, and whether the document is unmodified since signing.",
      ),
      table(
        ["What you see", "What it means", "What it proves"],
        [
          [
            "No signature panel, or an empty one, with an inked name on the page",
            "A picture was placed in the document.",
            "That someone put a picture there. Not who, not when, and not that anything else is unchanged.",
          ],
          [
            "A scanned image of a whole page with ink on it",
            "A photograph of paper.",
            "That a version of this page had ink on it at some point. Not that this is that page.",
          ],
          [
            "A signature panel naming a signer, an issuer, and 'unmodified since signing'",
            "A cryptographic digital signature.",
            "That a specific key signed these exact bytes, and that not one byte has changed.",
          ],
        ],
        "The middle column is what a signature panel is for. If it is empty, nothing has been protected.",
      ),
      h2("Why the image case is worse than it looks"),
      p(
        "A pasted signature is not merely weak; it is actively misleading. It creates the impression of a controlled document while removing none of the ways a document can be changed. Someone can change an amount, a date or a delivery term, paste the signature image back, and hand you a file that looks identical to the original. There is no trace to find because no trace was ever made.",
      ),
      p(
        "This matters most where money and obligations meet: supply agreements, tenancy, employment offers, invoices that trigger payment. If the only evidence is a photograph, the evidence does not settle a dispute. It only delays it.",
      ),
      h2("What a digital signature does prove, and does not"),
      p(
        "It proves two things and refuses to prove a third. It proves which identity signed, and it proves the content is unchanged. It does **not** prove the signer understood what they signed, or that they were who they claimed to be when the key was issued. A signature is evidence about content and key, not about intent.",
      ),
      p(
        "That distinction is why a valid signature on a document you have never read is not protection. The cryptography is doing exactly its job; the problem is upstream.",
      ),
      h2("Reading a fingerprint"),
      p(
        "When someone gives you a certificate to check, they may read out a fingerprint — a short hash printed as hex groups like 3A:7F:2C. It exists so two people can confirm they are looking at the same certificate without comparing an entire file. The length tells you the algorithm: 32 groups is SHA-256, 20 is SHA-1, 16 is MD5.",
      ),
      p(
        "SHA-1 and MD5 are deprecated for signature purposes — collisions have been demonstrated, which means two different documents can be made to produce the same fingerprint. Seeing a 20-group fingerprint is not a scandal, but it is a reason to prefer a system that offers 32.",
      ),
      h2("What to require"),
      p(
        "If you are the one receiving signed documents, ask for the format that lets you check. A signed PDF with an intact signature panel is verifiable by anyone. A photograph is not. If a counterparty cannot produce one, that is information about their process, and it is worth saying out loud before a dispute rather than during one.",
      ),
      p(
        "If this went wrong: a PDF whose signature was valid and now reports as invalid has almost always been re-saved, annotated or exported rather than forged. Even adding a comment after signing can break the signature. Get a fresh copy from the sender and compare the signature panel; only treat it as a problem if a second copy from the source also fails.",
      ),
      p(
        "The explainer tool on this site walks the three cases side by side and reads a fingerprint you paste in, telling you which algorithm you are holding and what it does not establish.",
      ),
    ],
  },

  /* ================================================================
   * 5. Agile — 30 impressions, corpus mentions it but never teaches it
   * ================================================================ */
  {
    slug: "agile-without-the-ceremony",
    title: "Agile without the ceremony: what the four lines actually say",
    seoTitle: "What Is Agile Methodology? The 4 Values in Plain English",
    seoDescription:
      "Agile is four values and twelve principles, not stand-up meetings and story points. What the original document says, how teams drift from it, and a way back.",
    category: "business-freelancing",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Agile methodology is a set of four values and twelve principles published in 2001 for software teams: deliver working software often, welcome changing requirements, put people and collaboration above process and tools, and prefer working software over documentation. Stand-ups and story points are practices teams invented later. They are not Agile itself, and following them without the values produces the meetings without the benefit.",
    excerpt:
      "Agile is four values and twelve principles, written in 2001. If your team has the stand-up but not the value, this explains the gap and the shortest route back.",
    learningObjectives: [
      "State the four Agile values without looking them up.",
      "Distinguish an Agile value from a ceremony a team adopted.",
      "Spot the three most common ways teams drift into process theatre.",
      "Choose one change that restores the value your team lost.",
    ],
    series: SERIES,
    order: 1005,
    author: AUTHOR,
    cover: "/images/blog/interview-desk-setup.jpg",
    coverAlt: "A desk with a schedule and notes laid out for planning.",
    body: [
      p(
        "Most people who say they do Agile have never read the document. They have seen the meetings. Those are not the same thing, and the difference explains why teams that follow every ceremony religiously can still ship nothing.",
      ),
      h2("The four values"),
      p(
        "The Agile Manifesto was written by seventeen people in 2001, and it is four lines long. Each line sets two things against each other and says the first matters more — not that the second is worthless:",
      ),
      table(
        ["", "More valuable", "Still has value"],
        [
          ["1", "Individuals and interactions", "Processes and tools"],
          ["2", "Working software", "Comprehensive documentation"],
          ["3", "Customer collaboration", "Contract negotiation"],
          ["4", "Responding to change", "Following a plan"],
        ],
        "The Agile Manifesto, 2001. The word is 'over' — not 'instead of'.",
      ),
      fig(
        "/images/blog/plain-cv-screen.jpg",
        "A team's shared screen showing a simple task list.",
        "The board is not the method. A board with no conversation is a list of work nobody has discussed.",
      ),
      h2("Where teams drift"),
      p(
        "The four lines are easy to agree with and hard to keep. Three drifts are common enough to be predictable.",
      ),
      p(
        "**Drift one: the ceremony replaces the conversation.** A daily stand-up becomes a status report to a manager, each person reciting what they did. The value says individuals and interactions matter more than process. If the meeting is a report, the interaction is gone and the ceremony is a tax.",
      ),
      p(
        "**Drift two: the plan becomes the product.** Sprints get committed to months in advance and scope is locked at the start, so responding to change is impossible. The value says responding to change is worth more than following the plan. A plan that cannot be changed is no longer a plan; it is a promise being broken slowly.",
      ),
      p(
        "**Drift three: documentation becomes the deliverable.** Teams produce acceptance documents, review minutes and burn-down charts, and the actual working thing stays in progress. The value says working software over comprehensive documentation. Nobody is asking you to write nothing — they are asking what you would show a customer today.",
      ),
      h2("The test that settles arguments"),
      p(
        "When a process debate breaks out, one question cuts through it: what would change if we dropped this entirely for two weeks? If the honest answer is 'nothing except the meeting', the practice is not serving a value. If the answer is 'we would not know what to build', then the practice is load-bearing and should be defended properly.",
      ),
      h2("The twelve principles, in the order they matter to a small team"),
      p(
        "The four values get quoted; the twelve principles get skipped. They are where the practical instruction lives, and a handful of them do most of the work for a small organisation:",
      ),
      ul([
        "**Deliver something usable every few weeks, and prefer the shorter interval.** The whole model rests on this. If your work cannot be split into something a real user can touch in a few weeks, the rest of Agile has nothing to attach to.",
        "**Welcome changing requirements, even late.** This one is read as chaos and is actually a statement about cost: a change late is expensive, but refusing a necessary change is more expensive.",
        "**Working software is the primary measure of progress.** Not tickets closed, not hours logged, not documents signed off. If you cannot show the thing, you cannot show progress.",
        "**Business people and developers work together daily.** Not a fortnightly status meeting. The value is the frequency of correction.",
        "**Simplicity — the art of maximising the work not done.** The most underrated line in the document. Every feature you decline is one you do not have to maintain, secure and explain.",
        "**At regular intervals, the team reflects and adjusts.** Without this, drift is invisible. The reflection is what catches the ceremony replacing the conversation.",
      ]),
      p(
        "Notice how many of these are about **frequency of feedback** rather than about process. Agile is a bet that a short loop with real users beats a long loop with a perfect plan. Everything else in the document follows from that bet.",
      ),
      fig(
        "/images/blog/cv-tailoring-desk.jpg",
        "A desk with a document being revised and annotated by hand.",
        "The loop is the point. A plan reviewed once at the start is a guess with a deadline attached.",
      ),
      h2("Agile outside software"),
      p(
        "The document was written for software teams because software can be shipped in small increments. That condition is what makes it work, and it is worth checking before importing the language elsewhere. A bakery cannot ship half a wedding cake. A school cannot deliver six weeks of a term and see if it worked. Where the increment is genuinely small — lesson delivery, marketing campaigns, service changes — the values transfer well. Where the increment is large, the ceremonies transfer and the benefit does not.",
      ),
      h2("A one-week way back"),
      p(
        "You do not need a transformation programme. Pick the next piece of work and ask three questions before starting it: what will a real person be able to do that they cannot do now, how will we show it to someone before it is finished, and what would we drop if we got the answer wrong. If the team can answer those three, most of the values are already being practised, whatever the rituals are called.",
      ),
      p(
        "Then run one short loop and look at what happened. The first loop is usually uncomfortable, because it surfaces how much work was invisible. That discomfort is the value being restored, not the method failing.",
      ),
      p(
        "If this went wrong: the usual failure is adopting the vocabulary without the value, then concluding Agile does not work. If that has happened, do not restart with a new framework. Pick the value you have lost and make one change that restores it. One is enough to tell you whether the diagnosis was right.",
      ),
    ],
  },

  /* ================================================================
   * 6. Entry-level cybersecurity — SOC/VA demand, measured careers data
   * ================================================================ */
  {
    slug: "how-to-get-into-cybersecurity-without-a-degree",
    title: "How to get into cybersecurity without a degree",
    seoTitle: "How to Get Into Cybersecurity With No Experience (2026)",
    seoDescription:
      "Cybersecurity has millions of unfilled roles and no single entry door. The three jobs that actually hire juniors, what each one asks for, and the order to learn the skills in.",
    category: "cybersecurity",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "The realistic entry point is not 'cybersecurity' — it is a specific job: SOC analyst (watching and triaging alerts), vulnerability assessment analyst (finding and ranking weaknesses), or IT support with a security remit. All three hire people without degrees. What they ask for instead is evidence that you can read a log, explain a finding in writing, and use the basic tools — which you can build in months, not years.",
    excerpt:
      "There is no single cybersecurity door. Three jobs actually hire juniors, and all of them want evidence rather than a degree. What each one asks for, and the order to learn it in.",
    learningObjectives: [
      "Name the three entry-level roles and what each actually does all day.",
      "Explain why 'cybersecurity' is not a job title and why that matters when applying.",
      "Build a portfolio that answers a hiring manager's real question.",
      "Choose the learning order that matches the role you want first.",
    ],
    series: SERIES,
    order: 1006,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "Several monitors showing security dashboards at an analyst's desk.",
    body: [
      p(
        "The most common mistake beginners make is applying for 'cybersecurity'. There is no such job. There are specific roles, each with a different day, and each hiring for different evidence. Understanding which role you are actually aiming at is worth more than any certification you can buy this month.",
      ),
      h2("The demand is real, and it is measured"),
      p(
        "This is not a hopeful article about a growing field. The numbers behind these roles are published and specific: the US Bureau of Labor Statistics projects information security analyst employment growing about 29% between 2024 and 2034, roughly seven times the average across occupations. Industry workforce studies put the global shortfall in the millions of unfilled positions. Whether those exact figures hold, the direction is not in dispute.",
      ),
      p(
        "The reason the gap persists is not a shortage of people who want the jobs. It is a shortage of people who can demonstrate the work. That distinction is the whole strategy below.",
      ),
      h2("The three jobs that actually hire juniors"),
      table(
        ["Role", "What you do all day", "What they want to see"],
        [
          [
            "SOC analyst (Tier 1)",
            "Watch an alert queue. Gather context on each alert. Decide false positive, known issue, or escalate. Write it up so the next person does not have to redo it.",
            "That you can read a log line and decide what is normal. Writing that someone else can follow. Willingness to work shifts.",
          ],
          [
            "Vulnerability assessment analyst",
            "Run scans, review the results, separate the real from the noise, prioritise, and write reports the engineering team can act on.",
            "Method. Attention to detail. A report that ranks findings instead of dumping them.",
          ],
          [
            "IT support with a security remit",
            "The ordinary work of keeping machines running, plus patching, account hygiene and access control. Most small organisations' security is this job.",
            "Troubleshooting. Patience with people. Knowing why a change is safer than the alternative.",
          ],
        ],
        "Three doors. Pick one before you start learning, or you will learn a little of all three and convince nobody.",
      ),
      fig(
        "/images/blog/analyst-notes-desk.jpg",
        "An analyst's desk with handwritten notes beside a laptop.",
        "The job is largely writing. Every one of these roles produces documents another person has to act on.",
      ),
      h2("What replaces the degree"),
      p(
        "A degree is one kind of evidence. When it is absent, hiring managers look for others, and the ones that work are all variations of 'show me something you actually did'.",
      ),
      ul([
        "**A written assessment of something real.** Not a lab you were told to do. Pick a system you are allowed to look at — your own laptop, a home router, a volunteer organisation's website — and write the same report the vulnerability analyst produces: what you found, how bad, what to fix first. The format matters more than the tool.",
        "**A triage log.** Take a public sample of security logs or an open dataset, work through a day of it, and record your decisions and reasoning. This is exactly the Tier 1 job, done unpaid, on evidence.",
        "**One clear explanation of a hard idea.** The ability to make Zero Trust or a digital signature make sense to a non-technical reader is a rare and directly useful skill in this field, because most of the job is convincing people to change something.",
        "**A certificate, but as a fifth thing, not a first.** CompTIA Security+ is the usual starting point and does get past some filters. It is not a substitute for any of the four above, and people who lead with it and nothing else are easy to screen out.",
      ]),
      h2("The learning order that matches the work"),
      p(
        "Courses often teach tools first because tools are easy to demonstrate. The roles above reward a different order:",
      ),
      ul([
        "**Networks and operating systems** — how addresses work, what a port is, where logs live, what a process is. Without this you cannot tell normal from abnormal, and every tool output is a wall.",
        "**Identity and access** — accounts, permissions, why least privilege matters. Almost every entry-level finding you will write is about access.",
        "**Reading and writing about evidence** — logs, findings, reports. This is most of the job and the part almost nobody practises.",
        "**Tools, last** — Nessus, Wireshark, a SIEM. They are easier to learn once you know what you are looking at, and knowing the tool without the instinct does not survive an interview question.",
      ]),
      p(
        "The free security assessment tool on this site is a reasonable first exercise because it forces the second and third items at once: look at a system, decide what is weak, rank it, and write it down.",
      ),
      h2("What this will not fix"),
      p(
        "Two honest warnings. First, entry-level security roles are competitive, and the shortest path for many people runs through IT support first — it is less glamorous and it hires far more easily. Second, the field rewards people who keep reading after the course ends, because the specific tools and threats change faster than any curriculum. If the ongoing reading is not appealing, the job will feel like homework forever.",
      ),
      p(
        "If this went wrong: the usual failure is spending a year collecting certificates and then discovering you still cannot write a report. If that has happened, stop buying courses. Write one report this week on something you own, however small, and use it to apply for one role. The report is the thing that changes the outcome.",
      ),
    ],
  },

  /* ================================================================
   * 7. Agile vs Scrum — measured: Scrum falls in India/US, Agile leads
   * ================================================================ */
  {
    slug: "agile-vs-scrum-which-is-worth-learning",
    title: "Agile or Scrum? They are not the same, and one is falling",
    seoTitle: "Agile vs Scrum: The Difference (and Which to Learn in 2026)",
    seoDescription:
      "Agile is four values; Scrum is one framework for implementing them. What the difference means in practice, what the search data shows, and which one to put on a CV.",
    category: "business-freelancing",
    articleType: "comparison",
    difficulty: "Beginner",
    quickAnswer:
      "Agile is the set of values and principles. Scrum is one specific framework — roles, ceremonies and artefacts — for practising them. So 'Agile or Scrum' is not really a choice between equals: Scrum is a subset of Agile. Learn the values first, because a team that knows the values can adapt any framework, and a team that only knows Scrum cannot tell when the framework is the problem.",
    excerpt:
      "Scrum is a subset of Agile, not an alternative to it. What the difference means day to day, what the search data shows about each, and which to learn first.",
    learningObjectives: [
      "State the relationship between Agile and Scrum without conflating them.",
      "Name the three Scrum roles, three artefacts and five ceremonies.",
      "Read the trend in what employers now ask for.",
      "Decide which to learn first and what to put on a CV.",
    ],
    series: SERIES,
    order: 1007,
    author: AUTHOR,
    cover: "/images/blog/interview-desk-setup.jpg",
    coverAlt: "A desk laid out for planning, with notes and a schedule.",
    body: [
      p(
        "People use 'Agile' and 'Scrum' as if the words were interchangeable. They are not, and the difference is the reason so many teams say they are Agile while shipping nothing — they adopted a framework and never learned the thing the framework was built to serve.",
      ),
      h2("The relationship, in one line"),
      table(
        ["", "Agile", "Scrum"],
        [
          ["What it is", "A set of values and principles", "A framework for implementing them"],
          [
            "Written",
            "2001, by 17 practitioners",
            "First formalised in 1995; the Scrum Guide is now maintained separately",
          ],
          [
            "How big",
            "Four values, twelve principles",
            "Three roles, three artefacts, five events, in a fixed 'sprint' cycle",
          ],
          [
            "If you follow it perfectly",
            "You cannot be audited for it",
            "You can be — Scrum has a concrete, checkable shape",
          ],
          [
            "What it optimises for",
            "Adapting to what you learn",
            "Making adaptation routine and visible",
          ],
        ],
        "Scrum is a subset of Agile in the sense that matters: you can practise Agile values without Scrum, but Scrum without the values is just the ceremonies.",
      ),
      fig(
        "/images/blog/small-class-laptop.jpg",
        "A small group of people working together around a laptop.",
        "Every framework is a plan for how people talk to each other. When the talking stops, the framework is decoration.",
      ),
      h2("Scrum's actual pieces"),
      p(
        "Because Scrum is checkable, it is worth knowing the shape, if only because a job interview will assume you do:",
      ),
      ul([
        "**Roles** — Product Owner (decides what and why), Scrum Master (keeps the process honest, not a project manager), Developers (the people who build).",
        "**Artefacts** — the Product Backlog (everything wanted), the Sprint Backlog (what is being done in this cycle), the Increment (what actually works now).",
        "**Events** — sprint planning, a daily stand-up, the sprint review, the retrospective, and the sprint itself as the containing cycle.",
      ]),
      h2("What the search data shows"),
      p(
        "If you want to know what to learn for the market rather than for the ideal, the trend data is unusually clear. Across a five-year worldwide comparison, 'Agile' leads 'Scrum' by roughly 59 to 35 on average relative search interest, with 'Kanban' far behind at about 13. Both Agile and Scrum peaked around 2022 and have settled lower since, and in the US and India — the two markets most relevant to outsourced and remote work — Scrum's decline is sharper than Agile's.",
      ),
      p(
        "Read that carefully, because it is easy to over-read. Falling search interest does not mean the framework is dead; a great many organisations still run it and will pay for people who understand it. What it does mean is that the growth has stopped and the vocabulary has broadened. Employers increasingly ask for 'Agile experience' rather than 'Scrum Master', and roles that were purely process have been merged into engineering management.",
      ),
      h2("So which should you learn?"),
      p("Both, in one order:"),
      ul([
        "**Learn the four values first.** They are four sentences and they explain why any of the rest exists. Without them you cannot tell whether a process is helping or just happening, which is the skill that actually gets valued.",
        "**Then learn Scrum's shape.** Not to run Scrum, but to recognise it — because you will join teams that use it, and knowing the expected pieces lets you tell what is missing and say so precisely.",
        "**Then learn one thing Scrum does not cover: how to say no to work.** Every framework in this family struggles with a stakeholder who wants everything now. The team that can decline well performs better than the team with the better retrospective template.",
      ]),
      p(
        "If you are choosing a first certificate, the same logic applies: a general project or product certificate usually travels further than a Scrum-specific one, because it is not tied to one framework's vocabulary. If a specific employer advertises Scrum, get the Scrum one for that application and nothing more.",
      ),
      fig(
        "/images/blog/cv-tailoring-desk.jpg",
        "A CV being edited by hand beside a laptop.",
        "Write the framework you have actually used. Claiming Scrum on a CV and then not recognising a sprint review is a short conversation.",
      ),
      p(
        "If this went wrong: people learn Scrum, join a team that has the ceremonies scheduled and none of the values, and conclude that Agile is a lie. The framework is not the problem and neither are you. Name the value that is missing — usually 'responding to change' — and ask one concrete question about it. That question is the most useful thing you can bring into the team.",
      ),
    ],
  },

  /* ============================================================
   * 8. The SOC, career-shaped — existing "what is the SOC" page owns the
   *    definition; this owns the first ninety days.
   * ================================================================ */
  {
    slug: "first-90-days-in-a-soc",
    title: "Your first 90 days in a SOC, week by week",
    seoTitle: "First 90 Days as a SOC Analyst: What to Expect",
    seoDescription:
      "A realistic week-by-week account of the first three months as a SOC analyst: what you will be taught, what you will get wrong, and how to become useful faster.",
    category: "cybersecurity",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Expect ninety days of being supervised. Weeks one to four are usually shadowing and learning the queue; five to eight you start closing simple alerts with review; nine to twelve you are trusted with a shift and a handover. Nobody expects you to find an attacker in month one. They expect you to ask good questions, document what you did, and not hide a mistake.",
    excerpt:
      "What the first three months of a SOC job actually look like — and the small habits that decide whether you become useful or become a problem.",
    learningObjectives: [
      "Know what a SOC will and will not expect of you in the first month.",
      "Recognise the three habits that separate analysts who progress from those who do not.",
      "Prepare for the shift pattern and the handover before you start.",
      "Handle your first serious mistake without making it worse.",
    ],
    series: SERIES,
    order: 1008,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "An analyst's desk with several screens showing monitoring views.",
    body: [
      p(
        "Posts about SOC work tend to describe the room — the screens, the wall, the shift. What a new analyst actually needs is different: what is going to happen to them in the first three months, and what will be judged.",
      ),
      p(
        "This is written from how SOC onboarding works in practice, not from one employer's handbook. Teams differ, but the shape below is common enough to plan against.",
      ),
      h2("What you will not be doing"),
      p(
        "Nobody hands a new analyst the investigation in week one, whatever the job advert implied. The work in the first month is narrow on purpose:",
      ),
      ul([
        "You will not be the person who decides whether an incident is real. Someone senior signs that off.",
        "You will not be expected to remember what every alert means. You will be expected to look it up rather than guess.",
        "You will not be judged on how fast you close tickets. You will be judged on whether they stay closed.",
      ]),
      h2("Weeks 1–4: the queue and the vocabulary"),
      p(
        "The first month is mostly learning what normal looks like on the systems you are guarding. Most teams will have you shadow, then work the queue with review.",
      ),
      ul([
        "**Learn three alerts properly rather than fifty vaguely.** Ask which three generate the most volume and learn what a false positive looks like for each.",
        "**Read old tickets.** The closed ones are a free textbook: what the previous analyst saw, how they reasoned, what they escalated. Reading twenty good tickets teaches more than a certification module.",
        "**Write down the vocabulary you do not know.** Not to memorise it, but because asking a specific question in week three is normal and asking a vague one in month six is a problem.",
      ]),
      fig(
        "/images/blog/analyst-notes-desk.jpg",
        "A notepad beside a laptop, with questions written down.",
        "Keep the list. The questions you cannot yet ask are a map of what you have not learned.",
      ),
      h2("Weeks 5–8: your first closed tickets"),
      p(
        "Somewhere around week five you will be trusted to close low-severity alerts, with someone reviewing. This is where the job actually starts, and where two habits matter more than skill.",
      ),
      ul([
        "**Write the ticket for the next person, not for yourself.** If a ticket says 'checked, benign' and nothing else, the next analyst has to redo your work. Say what you checked, what you saw, and why you concluded it was benign.",
        "**Escalate early rather than late.** A junior who escalates something that turns out to be nothing is doing the job. A junior who sits on something for four hours because they did not want to look unsure is creating risk.",
        "**Never quietly close something you did not understand.** That is the one thing that gets an analyst removed from the queue.",
      ]),
      fig(
        "/images/blog/analyst-spreadsheet.jpg",
        "A screen showing a spreadsheet of records with several rows highlighted.",
        "The queue is a spreadsheet with consequences. The discipline is reading rows carefully when nothing exciting is happening.",
      ),
      h2("Weeks 9–12: a shift and a handover"),
      p(
        "By the end of three months most new analysts are trusted with a shift and the handover that goes with it. The handover is the part nobody prepares people for.",
      ),
      p(
        "A handover is a short written summary of what happened and what is still open. It is read by someone who was asleep. Bad ones say 'quiet night'. Good ones say exactly what was investigated, what is unresolved, and what the next person should look at first. The skill is the same one as the ticket: write for the person who does not have your context.",
      ),
      h2("The shift pattern, said plainly"),
      p(
        "SOC work is coverage work, which means nights, weekends and public holidays rotate. That is not a flaw in the job; it is the job. Before accepting a role, ask four specific things:",
      ),
      ul([
        "What is the rotation, exactly, including how often it changes?",
        "How much notice do you get for a change, and who covers a swap?",
        "Is there a rest day after a night block, and is it respected?",
        "What is the escalation path at 3am when you are the only one there?",
      ]),
      p(
        "Ask them before you accept, not after. Teams with good answers to those four questions are usually teams that keep their people; teams that are vague about them usually are not.",
      ),
      h2("Your first serious mistake"),
      p(
        "You will eventually miss something, close something too early, or misread an alert. It will feel worse than it is. What matters is the next hour:",
      ),
      ul([
        "**Say it immediately**, in the channel where the decision-makers are. Speed of disclosure is the thing that is measured.",
        "**Say what you know and what you do not.** 'I closed X at 14:20 believing Y; I now believe Z; I have not yet checked W.' That is a good message.",
        "**Write it up afterwards.** A short, blameless note about what the queue looked like makes the mistake a process finding rather than a person's failing — and it is how good teams get better.",
      ]),
      p(
        "If this went wrong: the usual first-month failure is silence — not asking, not escalating, closing to keep the queue clean. If you recognise that pattern in yourself, tell whoever reviews your tickets. That conversation, held early, is what turns a struggling analyst into a competent one, because almost every SOC would rather coach than lose you to avoidable silence.",
      ),
    ],
  },

  /* ================================================================
   * 9. CVSS — the highest-volume technical sub-question under the
   *    site's best-ranking term (vulnerability assessment, position 2.04)
   * ================================================================ */
  {
    slug: "understanding-cvss-scores",
    title: "Severity scores, without the maths",
    seoTitle: "CVSS Scores Explained: How to Read 7.5 (High)",
    seoDescription:
      "What a CVSS score actually measures, why a 7.5 can matter less than a 5.3, and how to use the score honestly when you write a finding.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Intermediate",
    quickAnswer:
      "A CVSS score rates the technical severity of a weakness in the abstract — how easy it is to exploit and how much damage it could do. It does not know what your system holds or who can reach it. So a 9.8 on a server nobody can reach is often less urgent than a 5.3 on your public payment page. Use the score to start the conversation, never to finish it.",
    excerpt:
      "A CVSS score is a measurement of the vulnerability, not of your risk. Why the difference matters, and how to write a finding that reflects it.",
    learningObjectives: [
      "Read a CVSS score and explain what the number does and does not include.",
      "Name the metrics that most often change a score in practice.",
      "Adjust a prioritisation honestly without misreporting the score.",
      "Write the severity sentence that makes a finding usable.",
    ],
    series: SERIES,
    order: 1009,
    author: AUTHOR,
    cover: "/images/blog/scan-report-paper.jpg",
    coverAlt: "A printed report with severity labels beside listed items.",
    body: [
      p(
        "CVSS is the most abused number in security work. It is useful, and it is routinely treated as though it were a verdict rather than a description. Getting this right is a real skill — it shows up in interviews and it decides which systems you fix first.",
      ),
      h2("What the score measures"),
      p(
        "CVSS rates the characteristics of a weakness: how it can be reached, what access you need to attempt it, how much interaction a victim has to provide, and what the impact would be on confidentiality, integrity and availability. The output is a number from 0 to 10 with a label band.",
      ),
      table(
        ["Band", "Range", "What it means in practice"],
        [
          ["None", "0.0", "Not a weakness, or no meaningful impact."],
          ["Low", "0.1–3.9", "Limited impact, or needs significant conditions."],
          ["Medium", "4.0–6.9", "Real but constrained; often needs a foothold or local access."],
          ["High", "7.0–8.9", "Serious; frequently remotely reachable, or severe impact."],
          [
            "Critical",
            "9.0–10.0",
            "Remotely reachable with little or no prerequisite and severe impact.",
          ],
        ],
        "The bands are conventional, not official thresholds in every organisation. What matters is that everyone reading the report uses the same table.",
      ),
      h2("What the score cannot know"),
      p(
        "This is the part that separates a good analyst from someone who reads a scanner output aloud. The score has no idea:",
      ),
      ul([
        "**Whether the system is reachable.** A critical weakness in a lab machine behind three firewalls is not your most urgent problem.",
        "**What the system holds.** A weakness on a machine that processes payroll is a different conversation from the same weakness on a marketing site.",
        "**Whether the weakness is real.** Scanning tools over-report. Some findings are false positives; some are duplicates of the same underlying missing patch.",
        "**What compensating controls exist.** If the vulnerable service is behind a gateway that strips the attack path, the practical risk is lower than the score implies.",
      ]),
      fig(
        "/images/blog/fence-check-flashlight.jpg",
        "Someone checking a fence with a torch at dusk.",
        "The score says the gap is wide. Only you know whether it is your fence, or one in a field nobody visits.",
      ),
      h2("The sentence you should write"),
      p(
        "A finding that changes behaviour has three parts: what the problem is, why it matters here, and what to do first. Something like:",
      ),
      p(
        "\u201cThe payment server runs an outdated library with a known remote flaw (CVSS 9.8). It is internet-facing and holds card data, so this is our first fix. Patch to the current release, then we will verify.\u201d Compare that with \u201cCVSS 9.8 — critical,\u201d which is technically accurate and practically useless.",
      ),
      p(
        "Notice what the good version does: it uses the score as evidence, adds context the score could not have, and ends with a specific action. That is a finding, not a data point.",
      ),
      h2("When you adjust priority, say that you adjusted it"),
      p(
        "You will sometimes prioritise a medium above a critical. That is often correct. Do not hide it by altering the score — keep the score as assessed, and state your reasoning separately:",
      ),
      ul([
        "Keep the original CVSS value in the record, so the assessment stays auditable.",
        "Add your own priority field, with a one-line reason: reachable, sensitive, exploitable, or not.",
        "Where a risk is accepted rather than fixed, note who accepted it and when it will be reviewed.",
      ]),
      p(
        "The rule is simple: the score is a measurement, the priority is a decision. Never let one impersonate the other.",
      ),
      p(
        "If this went wrong: most teams that 'use CVSS' are really using it as a sort order, fixing the top of the list and never writing down why. If that is happening where you are, add one column — priority with reason — to the next report. It is a small change that turns a scan output into an actual decision document, and it is the difference between assessment as a ritual and assessment as work.",
      ),
    ],
  },

  /* ================================================================
   * 10. digital vs electronic signature — legal distinction, high
   *     commercial intent, nothing on the site covers it.
   * ================================================================ */
  {
    slug: "digital-vs-electronic-signature",
    title: "Digital or electronic? One is a legal category",
    seoTitle: "Digital Signature vs Electronic Signature: The Difference",
    seoDescription:
      "An electronic signature is a legal concept. A digital signature is a cryptographic technology. Why the distinction decides what evidence you have if a document is challenged.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "An electronic signature is any electronic mark showing intent to agree — a typed name, a drawn scribble, a checkbox. A digital signature is a specific cryptographic technique that proves the document has not changed and that the signer held a particular key. All digital signatures are electronic signatures. Most electronic signatures are not digital signatures, and when a document is disputed that difference is what you have to show.",
    excerpt:
      "The difference is not pedantry: it decides what you can prove. Why the two terms are confused, and what evidence each one actually leaves behind.",
    learningObjectives: [
      "Define each term precisely and state the relationship between them.",
      "Explain what evidence each type leaves behind when a signature is disputed.",
      "Choose which to use for a given document.",
      "Spot the claim that a simple e-signature is 'secure' and know why it is misleading.",
    ],
    series: SERIES,
    order: 1010,
    author: AUTHOR,
    cover: "/images/blog/signing-document-seal.jpg",
    coverAlt: "A document being signed, with a seal beside it.",
    body: [
      p(
        "The two terms are used as synonyms constantly, including by companies selling the software. The confusion is expensive, because the two things leave completely different evidence behind.",
      ),
      h2("The two definitions, precisely"),
      table(
        ["", "Electronic signature", "Digital signature"],
        [
          [
            "What it is",
            "A legal category: any electronic indication of intent to agree",
            "A technical mechanism: a cryptographic value bound to the document's content",
          ],
          [
            "How it is made",
            "Typed name, drawn mark, click, verification code",
            "A hash of the document, encrypted with a private key",
          ],
          [
            "What it proves",
            "That somebody indicated agreement",
            "That this exact document has not changed since signing, and that a specific key was used",
          ],
          ["Who holds the evidence", "The platform", "The signer, and anyone with the public key"],
          [
            "Can the document change afterwards?",
            "Possibly — depends entirely on the platform",
            "No, without the signature failing to verify",
          ],
        ],
      ),
      p(
        "The relationship is a set: every digital signature is an electronic signature, because it is also an electronic indication of intent. The reverse is not true.",
      ),
      h2("Why the difference matters when something goes wrong"),
      p(
        "If a contract is disputed, the question is not 'did they click agree'. It is 'can you show that the document they agreed to is the document you hold'.",
      ),
      ul([
        "An **electronic signature** gives you a platform record: a timestamp, an email address, an IP address. That is often sufficient and frequently accepted. But it is evidence held by a third party, and it says nothing about the document's content after the fact.",
        "A **digital signature** gives you mathematics: the document's hash. If one character changes, verification fails. That is evidence anyone can check without trusting the platform.",
      ]),
      fig(
        "/images/blog/signature-block.jpg",
        "A signature block at the foot of a printed document.",
        "Both are marks of assent. Only one of them breaks when the page underneath is altered.",
      ),
      h2("The claim to be suspicious of"),
      p(
        "Any product that calls its e-signature 'cryptographically secure' without explaining what is signed is worth a second question. There is a perfectly legitimate design where the platform applies a digital signature to the finished document — in that case the assurance is real. There is also a common design where 'secure' means 'we use TLS and log the IP'. That is not wrong, but it is a different claim, and it should not be used to imply tamper evidence you do not have.",
      ),
      p(
        "Ask one question of any vendor: **what exactly is signed, and what fails if the document is altered afterwards?** A vendor who can answer clearly sells you something you can rely on. One who cannot has not understood their own architecture.",
      ),
      h2("Which should you use?"),
      p(
        "Use an electronic signature when the relationship is routine and the record of assent is enough: accepting terms, approving an internal form, acknowledging a policy. It is faster and usually cheaper.",
      ),
      p(
        "Use a digital signature when the content itself is the thing in dispute: contracts with significant value, documents that will outlive the platform that carried them, anything where you would need to prove the document is unchanged years later. The cost is real — keys, certificates, and someone who understands them — which is exactly why the decision deserves to be deliberate.",
      ),
      p(
        "There is a middle option worth knowing about, because it is where most organisations actually end up. A platform can apply a digital signature on your behalf to the finished document, which gives you tamper evidence without you managing keys yourself. The assurance is real, but it is rented rather than owned: your ability to prove anything depends on that provider still existing and still being able to verify. For a five-year contract that is usually fine. For a document with a thirty-year life, it is worth asking what happens to the proof when the subscription does not.",
      ),
      p(
        "If this went wrong: the common failure is discovering the distinction during a dispute, when nothing can be changed. Before that happens, pick one high-value document type and ask your provider what evidence you would actually be able to produce. Writing that answer down once is enough; it tells you whether the rest of your signing is adequate.",
      ),
    ],
  },

  /* ================================================================
   * 11. Micro-segmentation — the top uncovered Zero Trust branch
   * ================================================================ */
  {
    slug: "micro-segmentation-explained",
    title: "Micro-segmentation, explained with a building",
    seoTitle: "Micro-Segmentation Explained Simply (With a Building Analogy)",
    seoDescription:
      "What micro-segmentation is, why 'trust the network' stopped working, and the first three rules most organisations write. Kept in plain language, with the analogy stated as one.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Intermediate",
    quickAnswer:
      "Micro-segmentation means that the network no longer decides who can talk to what. Instead, each workload has a policy of what it is allowed to reach, and everything else is denied by default. It exists because once an attacker has a foothold, an open internal network lets them move sideways to everything. Segmentation makes that sideways step fail.",
    excerpt:
      "The idea underneath Zero Trust, in plain language. Why internal networks became dangerous, what micro-segmentation changes, and the first rules to write.",
    learningObjectives: [
      "Explain lateral movement and why perimeter security does not stop it.",
      "State what micro-segmentation changes in concrete terms.",
      "Describe the first three rules a small organisation should write.",
      "Name the two ways micro-segmentation projects fail.",
    ],
    series: SERIES,
    order: 1011,
    author: AUTHOR,
    cover: "/images/blog/zero-trust-doors.jpg",
    coverAlt: "A row of doors along a lit corridor.",
    body: [
      p(
        "Micro-segmentation is the concept most people learning about Zero Trust hear first and understand last, because it is described with diagrams of boxes. The idea is much simpler than the diagrams suggest.",
      ),
      h2("The analogy, stated as an analogy"),
      p(
        "Older security was built like a fortress: a thick wall around the outside, and once you were past the gate you could walk anywhere inside the building. That worked while everything valuable was inside and nobody got past the gate.",
      ),
      p(
        "The problem is that people now get past the gate routinely — through a phishing email, a stolen password, a contractor's laptop. And the moment they do, the absence of internal doors means they walk straight to the payroll office.",
      ),
      p(
        "Micro-segmentation is the internal doors. Every room is locked by default and has a list of who is allowed in. It is an analogy, and the real thing is less tidy than a building — but the purpose is exactly that: a foothold should not become a corridor.",
      ),
      fig(
        "/images/blog/zero-trust-doors.jpg",
        "A row of closed doors off a long corridor.",
        "The point of segmentation is not the wall on the outside. It is that opening one door does not open all of them.",
      ),
      h2("What actually changes"),
      table(
        ["", "Flat internal network", "Micro-segmented"],
        [
          [
            "Default behaviour",
            "Anything inside can reach anything else, unless blocked",
            "Nothing reaches anything, unless allowed",
          ],
          [
            "Who is the boundary",
            "The firewall at the edge",
            "The policy attached to each workload",
          ],
          [
            "A compromised laptop can",
            "Reach file shares, databases, admin systems",
            "Reach only what its workload is allowed to reach",
          ],
          [
            "Where the rules live",
            "In one device's configuration",
            "In a policy that can be reviewed and versioned",
          ],
        ],
      ),
      h2("The three rules to write first"),
      p(
        "Most organisations do not need a platform to start. They need three rules, applied by whatever they already run:",
      ),
      ul([
        "**The database accepts connections only from the application, not from other people's machines.** No analyst workstation should need a direct database connection. If yours do, that is the finding.",
        "**Administrative interfaces are reachable only from a designated management path.** Jump hosts, a VPN range, or a dedicated control network. Not the general office network.",
        "**Development and production do not talk to each other.** This one rule prevents a large share of embarrassing incidents, including test code pointed at live data.",
      ]),
      p(
        "Write down the rule, who wrote it, and what it will break. That last part matters more than the rule itself, because the fastest way to kill a segmentation project is for it to break a business process on a Tuesday and have nobody expecting it.",
      ),
      h2("How the projects fail"),
      p("Two failure modes, both common."),
      ul([
        "**Rules nobody can explain.** Five hundred copied policy entries with no owner. When something breaks, nobody can safely remove one, so the policy grows and everyone starts allowing broadly to make things work again.",
        "**Deny everything on day one.** The list of what legitimately talks to what is always larger than expected. Most successful programmes run in monitor mode first — record what happens, review it, then enforce — and they accept that this takes months.",
      ]),
      p(
        "One more practical note on ordering: segment the systems that hold the most valuable data first, not the ones that are easiest to move. Teams often start with the test environment because nothing breaks — and then discover a year later that nothing valuable was protected. Money, personal data, administrative access and source code are the four that matter, and they are worth the disruption.",
      ),
      p(
        "If this went wrong: a segmentation project has stalled if the rule set is growing and the incidents are not falling. The fix is not a new tool; it is to stop adding rules and instead find the three flows that account for most of the risk, write those rules precisely, and remove whatever was written to work around them.",
      ),
    ],
  },

  /* ============================================================
   * 12. The door into Phase 14.
   *
   * The site already holds 54 agent-engineering lessons and every one of
   * them is noIndex. That is why the property shows 797 impressions and 3
   * clicks against /ai-engineering: Google indexes the shelf and not the
   * books. This is the indexable, plain-English explanation that can rank,
   * and it exists to hand the reader to the lessons rather than replace them.
   * ================================================================ */
  {
    slug: "what-is-an-ai-agent-in-plain-words",
    title: "What an AI agent is, in plain words",
    seoTitle: "What Is an AI Agent? A Plain-English Explanation",
    seoDescription:
      "An AI agent is a program that decides its own next step. What that means, how it differs from a chatbot and a script, and where agents already work today.",
    category: "ai-productivity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "An AI agent is a program that loops: it looks at the situation, decides the next step itself, takes that step, then checks what happened and decides again. The thing that makes it an agent is that nobody wrote the steps in advance. A chatbot answers one question and stops. A script follows a fixed order. An agent chooses what to do next, which is why it can handle a situation nobody planned for.",
    excerpt:
      "Chatbots answer. Agents act. The difference is who decides the next step — and it explains both what these programs can do and why they go wrong.",
    learningObjectives: [
      "State what makes something an agent rather than a chatbot or a script.",
      "Describe the loop an agent runs, in four steps, without jargon.",
      "Name the three things an agent needs before it is useful.",
      "Recognise the failure modes well enough not to trust one blindly.",
    ],
    series: SERIES,
    order: 1012,
    author: AUTHOR,
    cover: "/images/blog/ai-assistant-chat.jpg",
    coverAlt: "A laptop screen showing a chat conversation with an AI assistant.",
    body: [
      p(
        "A chatbot answers. An agent acts. That is the whole difference, and most of the confusion around the phrase disappears once you hold it in mind.",
      ),
      h2("The plain definition"),
      p(
        "An AI agent is a program that repeats the same small loop: look at where things stand, decide the next step, take that step, look at what happened, and decide again. It stops when the job is done, or when something tells it to stop.",
      ),
      p(
        "The part that makes it an agent is that nobody wrote the steps in advance. It chooses them. A program that always does A then B then C is a script wearing the same clothes.",
      ),
      fig(
        "/images/blog/chat-window-laptop-evening.jpg",
        "A laptop showing a chat window in a dimly lit room.",
        "A chatbot is built to answer and then wait. An agent is built to keep going until the job is finished.",
      ),
      h2("The loop, in four moves"),
      p("Every agent, however expensive or simple, is running this shape underneath:"),
      ul([
        "**It is told the goal.** Something like \u201cfind out why the test is failing\u201d rather than \u201cwrite some code\u201d.",
        "**It decides one step.** Read a file, search for a term, run a command. One move at a time, not a whole plan.",
        "**It acts.** The step has a real effect: a file changes, a search returns, a message is sent.",
        "**It looks at the result and decides again.** This is the move that matters. The result of the last step is what shapes the next one.",
      ]),
      p(
        "An analogy, and it is only an analogy: finding a phone number in a large building with no directory. You look at the floor plan, decide to try the third floor, read the signs there, decide again. You are not following a route someone gave you. You are choosing each next move based on what you just saw. That is the loop.",
      ),
      h2("Chatbot, script, agent"),
      table(
        ["", "What it does", "When it breaks"],
        [
          [
            "Chatbot",
            "Answers the question it was asked, then stops. It will not go and do anything.",
            "When the answer needs something done, not just said.",
          ],
          [
            "Script",
            "Follows the same fixed order every time. Fast and reliable because it never decides.",
            "The moment anything is different from what the author imagined.",
          ],
          [
            "Agent",
            "Decides its own next step from what it sees, so it can handle a situation nobody wrote down.",
            "When its tools are wrong, its goal is vague, or nobody watched what it did.",
          ],
        ],
        "The test that settles it: does the program choose its next action, or is the next action already written?",
      ),
      h2("Where agents already work today"),
      p("Not in the future. In tools people use now, and always the same loop:"),
      ul([
        "**A coding agent** reads a file, changes it, runs the tests, reads the failure, and changes it again. Nobody told it which lines to edit.",
        "**A support agent** reads a ticket, searches the documentation, drafts an answer, and hands the difficult ones to a human. It decides which of those it is doing.",
        "**A research agent** searches, reads what it found, notices something is missing, and searches again with better words.",
      ]),
      p(
        "Notice that the impressive-sounding ones are the same loop with better tools attached. That is not a trick of explanation. It is how they are built.",
      ),
      h2("The three things an agent needs"),
      p("An agent that disappoints is almost always missing one of these, not badly written:"),
      ul([
        "**Tools that actually work.** An agent that cannot take a step cannot solve anything, however well it reasons. If the tool fails, the loop spins.",
        "**A goal that can be judged.** \u201cMake the site better\u201d has no finish line, so the loop never ends properly. \u201cMake this page load in under two seconds\u201d does.",
        "**A guardrail someone chose.** Left alone, an agent will take an action nobody wanted, because it cannot tell what matters to you. The limit has to be deliberate.",
      ]),
      h2("What it costs, and what it cannot do"),
      p(
        "Every trip around the loop costs time and money, because something has to think each time. A task that takes forty steps costs roughly forty times what a single answer costs. That is the honest reason agents are used for some jobs and not others.",
      ),
      p(
        "It also cannot know something nobody gave it access to. An agent with no access to your email will never find the receipt, however clever it is. The tool list is the ceiling on what it can do.",
      ),
      p(
        "If this went wrong: the usual failure is an agent given a vague goal and no limits, which then does something plausible and unwanted. If you are setting one up, write the finish line first and the forbidden actions second, and let it work only where it can be undone. Watching the first few runs is not caution you grow out of; it is the job.",
      ),
    ],
  },

  /* ================================================================
   * 13. The jobs page for the term the site already ranks for.
   *
   * "vulnerability assessment" sits at 2.04 with 172 impressions and no
   * clicks, because the page answering it is a definition. This answers the
   * question the person is actually holding: what is the job, and how would I
   * get it. No salary figures are given — see the note in the body.
   * ================================================================ */
  {
    slug: "cybersecurity-jobs-and-what-they-pay",
    title: "The cybersecurity jobs, and what to learn for each",
    seoTitle: "Cybersecurity Jobs and Salaries in Nigeria: What to Learn",
    seoDescription:
      "There is no job called cybersecurity. Four real roles, what each does in a day, what to learn first, and honest advice on certificates and pay.",
    category: "cybersecurity",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Cybersecurity is not a job title. The four roles that actually hire are SOC analyst (watches alerts and decides what is real), vulnerability assessment analyst (finds and ranks weaknesses), penetration tester (attacks systems with permission), and GRC (policy, audit and risk). All four hire people without degrees, and every one of them wants evidence you can do the work rather than a certificate saying you studied it.",
    excerpt:
      "Four real roles, what each one does before lunch, and the order to learn things in if you want to be hired rather than certified.",
    learningObjectives: [
      "Name the four entry routes and what separates them.",
      "Recognise which role matches how you actually like to work.",
      "Put learning in the order employers test, not the order courses sell.",
      "Judge a certification claim without being misled by it.",
    ],
    series: SERIES,
    order: 1013,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "An analyst's desk with several monitors showing dashboards.",
    body: [
      p(
        "If you search for cybersecurity jobs you will find an industry of advice that skips the first useful fact: cybersecurity is not a job title. It is a field with several distinct jobs inside it, and they are hiring for different things.",
      ),
      p(
        "Knowing which one you are aiming at changes everything you study. Choose before you start, or you will learn a little of all four and convince nobody of any.",
      ),
      h2("The four roles"),
      table(
        ["Role", "What the day looks like", "What a hiring manager wants to see"],
        [
          [
            "SOC analyst",
            "An alert queue. Gather context, decide whether each alert is a false positive or real, escalate or close, and write it so the next person does not repeat the work.",
            "That you can read a log line and judge what is normal. Writing someone else can follow. Willingness to work shifts.",
          ],
          [
            "Vulnerability assessment analyst",
            "Run scans, cut out the noise, confirm what is real, rank it, and write a report a busy engineer will act on.",
            "Method and attention to detail. A report that ranks findings instead of dumping them.",
          ],
          [
            "Penetration tester",
            "Attack systems with written permission, then explain clearly how you got in and how to close it.",
            "Patience, curiosity, and the discipline to stop at the agreed boundary.",
          ],
          [
            "GRC analyst",
            "Policy, audit, risk registers, and the paperwork that proves a company is doing what it says.",
            "Clear writing and the ability to ask awkward questions politely.",
          ],
        ],
        "None of these four is more senior than the others. They are different jobs, and they suit different people.",
      ),
      fig(
        "/images/blog/analyst-notes-desk.jpg",
        "A notepad with handwritten notes beside a laptop.",
        "All four roles produce documents. The writing is not a side task; it is most of the work.",
      ),
      h2("Which one suits you"),
      p("A short honest test, based on what you already enjoy rather than what sounds impressive:"),
      ul([
        "If you like **spotting patterns and staying calm under pressure**, the SOC is the natural fit.",
        "If you like **tidiness and getting details right**, vulnerability assessment is closer to your temperament than penetration testing.",
        "If you like **breaking things and working things out**, look at penetration testing — but understand most of it is reporting, not breaking.",
        "If you like **writing and arguing a position**, GRC is a real career, not a consolation prize.",
      ]),
      h2("What to learn, in the order employers test"),
      p(
        "Courses tend to teach tools first because tools are easy to demonstrate. Interviews test something else:",
      ),
      ul([
        "**Networks and operating systems.** How addresses work, what a port is, where logs live. Without this, every tool output is a wall of noise.",
        "**Identity and access.** Accounts, permissions, least privilege. Most findings you will ever write are about access.",
        "**Writing about evidence.** A ticket, a finding, a report. This is most of the job and almost nobody practises it.",
        "**Tools last.** Once you know what you are looking at, a scanner takes a day to learn. Knowing the tool without the instinct does not survive one question.",
      ]),
      p(
        "The free assessment tool on this site is a reasonable first exercise because it forces the third item: look at a system, decide what is weak, rank it, write it down.",
      ),
      h2("Certificates, without the sales pitch"),
      p(
        "CompTIA Security+ is the usual starting certificate and does get past some filters. It is not a substitute for any of the above, and leading with it and nothing else is easy to screen out, because a certificate proves attendance while a report proves judgement.",
      ),
      p(
        "The honest rule: get one certificate for the filter, and spend the same money and time producing two pieces of work you can show. The work is what changes the conversation.",
      ),
      h2("About pay, and why this page gives no number"),
      p(
        "You can find confident salary figures for these roles all over the internet, and most are unsourced. A number invented for a page someone is basing a career decision on is worse than no number, so this page gives the shape instead.",
      ),
      ul([
        "Entry into the SOC and vulnerability roles pays modestly and rises with evidence, not with years served.",
        "Penetration testing and GRC pay more later, because both are bought for judgement.",
        "Remote contract work for overseas clients is the largest single jump available, and it requires a portfolio, not a local connection.",
      ]),
      p(
        "If you need a number before deciding, ask three people in the role in Nigeria what they were offered in their first year. You will learn more than any article can tell you, including whether the market in your city is the one described here.",
      ),
      h2("The part nobody puts in the brochure"),
      p(
        "Two things, said plainly. Entry-level security is competitive, and many people reach it through IT support first, which hires far more easily and teaches the same instinct. And the field rewards people who keep reading after the course ends, because the tools change faster than any curriculum.",
      ),
      p(
        "If this went wrong: the common failure is collecting certificates for a year and then discovering you still cannot write a report. If that has happened, stop buying courses. Write one report this week on something you own, however small, and apply for one role with it attached. That document changes the outcome more than the next certificate will.",
      ),
    ],
  },

  /* ================================================================
   * 14. "soc room" — 190 impressions at position 12.97 in the earlier export, zero clicks.
   *
   * The earlier query cluster had two genuinely different meanings:
   *   "soc room"        -> the security operations centre (190 imp, pos 12.97)
   *   "soc room design" -> an interior design brief (15 imp, position 1.0)
   * This explainer answers the direct security-operations question and identifies
   * the design-intent mismatch. A later user-supplied Search Console view reports
   * 605 impressions and no clicks for "soc room" but gives no landing-page split.
   * Keep this as the canonical definition; the older SOC lesson now focuses on
   * tiered work and shift handovers rather than duplicating the same title.
   * ================================================================ */
  {
    slug: "what-a-soc-room-is",
    title: "What a SOC room is, and what happens inside one",
    seoTitle: "What Is a SOC Room? Security Operations Centre Explained",
    seoDescription:
      "A SOC room is where analysts watch for attacks around the clock. What the three tiers do, what the room actually looks like, and what it is not.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "A SOC room is the place, or the team, where a company watches its systems for attacks and responds when one is spotted. SOC stands for Security Operations Centre. The room holds screens showing alerts and logs, and the people in it work in shifts so somebody is watching at 3am. If you searched the phrase and expected a room-design article, that is a different question and this page says where to take it.",
    excerpt:
      "SOC stands for Security Operations Centre. What the room looks like, what the three tiers actually do, and what happens when an alert fires.",
    learningObjectives: [
      "Say what SOC stands for and what the room is for.",
      "Describe what a Tier 1, Tier 2 and Tier 3 analyst each handle.",
      "Recognise what a SOC is not, so you do not over-buy or over-fear it.",
      "Trace one alert from detection to closure.",
    ],
    series: SERIES,
    order: 1014,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "Analyst desks with several monitors showing dashboards.",
    body: [
      p(
        "SOC stands for **Security Operations Centre**. It is the room — and, more usefully, the team — where a company watches its own systems for attacks and does something about them when one appears.",
      ),
      p(
        "This page answers that question. If you came looking for interior design ideas for a gaming setup, that is a different search and it is not this page; the honest thing is to say so at the top rather than waste your scroll.",
      ),
      h2("What is actually in the room"),
      p("Less dramatic than the photographs suggest. Three things:"),
      ul([
        "**Screens showing alerts**, usually one per analyst, ranked by severity rather than by time.",
        "**A shared display** for the alert everyone is currently working, so the room does not solve the same thing twice.",
        "**Logs and a way to search them.** Most of the work is reading history to decide whether what just happened is normal.",
      ]),
      p(
        "The screens matter less than the process. A SOC with expensive displays and no agreed escalation rule is a room full of people guessing.",
      ),
      h2("The three tiers, and what each one really does"),
      table(
        ["Tier", "Handles", "Success looks like"],
        [
          [
            "Tier 1",
            "The alert queue. Decide whether each one is a false positive, gather context, escalate or close, and write it up.",
            "Good alerts move forward fast, and noise gets closed with a reason.",
          ],
          [
            "Tier 2",
            "The escalated ones. Investigate properly, work out scope, decide on containment.",
            "The analyst knows what happened, not just that something did.",
          ],
          [
            "Tier 3",
            "The hard ones, and the tooling itself. Hunting for what the alerts missed.",
            "Fewer surprises, and detection that improves over time.",
          ],
        ],
        "The tiers are levels of judgement, not levels of seniority in a normal career ladder.",
      ),
      fig(
        "/images/blog/analyst-notes-desk.jpg",
        "A notebook with handwritten notes beside a laptop.",
        "Most of a SOC analyst's day is reading and writing, not watching screens light up.",
      ),
      h2("One alert, from start to finish"),
      p(
        "This is the part that makes the role make sense. A typical low-severity alert: a staff laptop in Lagos signs in from two countries within an hour.",
      ),
      ul([
        "**Detection.** A rule notices the impossible travel and raises it.",
        "**Tier 1 gathers context.** Which account, which device, is the user travelling, is the VPN involved.",
        "**Judgement.** Frequently it is a VPN or a phone on mobile data. Sometimes it is not.",
        "**Escalation or closure.** Either way it is written down, because the next analyst may see the same account tomorrow.",
      ]),
      p(
        "Notice that the interesting part is the middle — the context — not the alarm. The tool raises; the person decides.",
      ),
      h2("What a SOC is not"),
      ul([
        "**Not a firewall.** It watches and responds; something else blocks.",
        "**Not a guarantee.** A SOC reduces how long an attacker goes unnoticed. It does not stop attacks happening.",
        "**Not necessarily a room.** Small companies buy the service; the analysts may be in another country entirely.",
        "**Not only for banks.** Any organisation large enough to lose money to downtime needs someone watching.",
      ]),
      h2("Does a small Nigerian business need one"),
      p(
        "Rarely as a room, and often as a service. The judgement is about the cost of an incident against the cost of watching. A business holding customer payment details has a different answer from one that sells physical goods.",
      ),
      p(
        "The cheapest useful first step is not a tool. It is deciding who gets called at 2am, and what they are expected to do. That decision costs nothing and most small organisations have never made it.",
      ),
      h2("If you want to work in one"),
      p(
        "The entry route is the alert queue, and the skill that gets you hired is being able to read a log line and say what is normal. That is learnable without a degree.",
      ),
      p(
        "If this went wrong: the usual mistake is learning a SIEM tool's menus before learning what the log lines mean, then freezing in an interview when asked what an unusual sign-in looks like. Read the SOC article's shift-handover section, then read one real log from a system you own. That second step is the one people skip.",
      ),
    ],
  },

  /* ================================================================
   * 15. "what is cloud computing" cluster — 94 impressions, zero clicks.
   *
   * The existing cloud article sits at position 21, which is why it earns
   * nothing. But the queries in the export are not "what is the cloud" —
   * they are "where is it", "how do I use it", "what does it do". Those are
   * third-person questions from people who own files and do not know where
   * they went. This answers that.
   * ================================================================ */
  {
    slug: "where-your-files-actually-are",
    title: "Where your files actually are when they are \u201cin the cloud\u201d",
    seoTitle: "What Is the Cloud? Where Your Files Actually Are",
    seoDescription:
      "The cloud is someone else's computer, in a building you will never visit. What that means for your photos and documents, and what happens when it fails.",
    category: "computer-basics",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "The cloud is a computer you do not own, in a building you will never visit, that you reach over the internet. When you save a photo to the cloud it is copied onto a machine in a data centre, which is why it still exists when your phone breaks. It is not in the air and it is not magic; it is somebody else's hard drive with a good backup policy.",
    excerpt:
      "The cloud is someone else's computer. Where your files really go, what happens when the internet dies, and the one setting that decides whether you keep them.",
    learningObjectives: [
      "Explain the cloud without using the word cloud.",
      "Say where a file physically goes when you upload it.",
      "Recognise the two ways people lose cloud files.",
      "Decide what to keep local and what to keep in the cloud.",
    ],
    series: SERIES,
    order: 1015,
    author: AUTHOR,
    cover: "/images/blog/cloud-devices.jpg",
    coverAlt: "A laptop connected to an external drive set up for backup.",
    body: [
      p(
        "The cloud is a computer you do not own, in a building you will probably never visit, that you reach over the internet. That is the whole idea. Everything else is billing.",
      ),
      h2("Where the file actually goes"),
      p(
        "You tap save. The file is copied off your phone or laptop, across your network, into a data centre — a building full of machines and cooling — and written to a disk there. What you see on your screen afterwards is a link to that copy, not the copy itself.",
      ),
      p(
        "That building might be in Johannesburg, Dublin or Virginia. You are rarely told which, and for most purposes it does not matter, though it does matter for some kinds of personal data.",
      ),
      fig(
        "/images/blog/external-drive-copying-laptop.jpg",
        "An external drive copying files from a laptop.",
        "A cloud copy and a drive copy are the same idea: the file exists in a second place.",
      ),
      h2("Why it exists at all"),
      p(
        "Because of one blunt fact: a single copy is a single point of failure. A phone can be stolen, a laptop can be dropped, a room can burn. A copy in another building survives all three.",
      ),
      p(
        "The second reason is sharing. A file in the cloud can be given to five people at once without sending five copies.",
      ),
      h2("What it is not"),
      ul([
        "**Not a backup by itself.** If you delete the file, the deletion syncs too. This is the most common way people lose cloud files.",
        "**Not always reachable.** No internet, no file, unless you kept a copy on the device.",
        "**Not free.** Free tiers end, and the exit is usually a bill.",
        "**Not invisible.** Someone else's employee can, in principle, be compelled to look.",
      ]),
      h2("The one setting that decides whether you keep your files"),
      p("Ask this: if I delete this file by accident today, will I still have it next month?"),
      p(
        "If the answer is no, you have synchronisation, not backup. Synchronisation copies your mistakes faithfully. Backup keeps an older version you can go back to. Most phones have a recycle bin for thirty days, which is a small backup; most shared drives do not.",
      ),
      h2("What to keep where"),
      table(
        ["Kind of file", "Keep it", "Why"],
        [
          [
            "Photos you would grieve",
            "Cloud, plus a copy you control",
            "Two places, different owners.",
          ],
          ["Documents you are editing now", "Cloud", "Sharing and version history are worth it."],
          [
            "Anything with ID numbers",
            "Local, and encrypted",
            "Fewer copies, fewer places to leak.",
          ],
          ["Work you cannot redo", "Two places, one offline", "A second copy that needs no login."],
        ],
        "The rule is not cloud or local. It is never exactly one copy.",
      ),
      h2("How to check what you actually have"),
      p(
        "Four questions, answered in about two minutes, tell you whether your setup survives a bad week. Most people answer no to at least two.",
      ),
      table(
        ["Question", "What a yes means", "What a no costs you"],
        [
          [
            "If my phone is stolen today, are my photos still there?",
            "You have a second copy with a different owner.",
            "Every photo taken before the theft.",
          ],
          [
            "If I delete a file by mistake, can I get it back next week?",
            "You have a version history, not just a sync.",
            "The file, on every device at once.",
          ],
          [
            "Can I open my most important file with no internet?",
            "You have a local copy, which is the last line.",
            "Access exactly when you need it most.",
          ],
          [
            "Do I know which company holds my files and what it charges?",
            "You are not going to be surprised by a bill or a closure.",
            "Silent loss when a free tier ends.",
          ],
        ],
        "Two yes answers is fragile. Four means you can lose a device without losing anything.",
      ),
      fig(
        "/images/blog/cloud-folder.jpg",
        "A folder of documents open on a laptop screen.",
        "The folder is a view. The files live somewhere else, and knowing where changes what you back up.",
      ),
      h2("Why the location matters for some files"),
      p(
        "For a shopping list, the country a file sits in does not matter. For records containing ID numbers, medical details or customer payment data, it does, and not only for legal reasons: the physical location decides which laws protect it and who can be compelled to hand it over.",
      ),
      p(
        "This is not a reason to avoid the cloud. It is a reason to know which of your files are ordinary and which are sensitive, because they should not be treated the same.",
      ),
      h2("If this went wrong"),
      p(
        "Two failures account for most lost cloud files. You deleted something and the deletion propagated to every device before you noticed. Or you stopped paying and lost access to a tier you assumed was permanent.",
      ),
      p(
        "For the first, check today whether your provider has a recycle bin and how long it keeps files. For the second, export the things you cannot replace once a year onto a drive you own. Both take under ten minutes and are the difference between an inconvenience and a loss.",
      ),
    ],
  },

  /* ================================================================
   * 16. "kb ka matlab kya hota hai" — 33 impressions across the Hindi
   * transliterations, plus "kb ka matlab" and the Devanagari form.
   *
   * The megabytes page answers "which is bigger". It does not answer
   * "what does KB mean", which is a different question asked in three
   * languages by people who are not served by a page written in one.
   * ================================================================ */
  {
    slug: "what-kb-mb-gb-stand-for",
    title: "What KB, MB and GB stand for",
    seoTitle: "What Do KB, MB and GB Stand For? Full Forms and Meaning",
    seoDescription:
      "KB means kilobyte, MB means megabyte, GB means gigabyte. The full forms, what the letters stand for, and why the numbers never match the box.",
    category: "computer-basics",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "KB stands for kilobyte, MB for megabyte, GB for gigabyte, and TB for terabyte. The B is always byte, which is eight bits. The letters are borrowed from the metric system, which is why kilo means a thousand — but a computer often counts 1,024 to a step, which is why a drive you bought as 16 GB shows less.",
    excerpt:
      "The letters, the full forms, and the reason a 16 GB phone never has 16 GB inside it. No prior knowledge assumed.",
    learningObjectives: [
      "Expand KB, MB, GB and TB into their full forms.",
      "Say what a byte is and how it relates to a bit.",
      "Explain why a 16 GB drive shows roughly 14.9 GB.",
      "Read a file size and estimate whether it fits.",
    ],
    series: SERIES,
    order: 1016,
    author: AUTHOR,
    cover: "/images/blog/file-size-column.jpg",
    coverAlt: "Files displayed on a computer desktop, each showing a size.",
    body: [
      p(
        "These four abbreviations appear on every phone box, every download button and every storage warning. The full forms are not complicated, and once you know them the numbers stop looking random.",
      ),
      h2("The full forms"),
      table(
        ["Short", "Stands for", "Roughly"],
        [
          ["b (bit)", "a single one or zero", "not used for file sizes"],
          ["B (byte)", "eight bits, treated as one character", "one letter of text"],
          ["KB", "kilobyte", "a thousand bytes"],
          ["MB", "megabyte", "a thousand kilobytes"],
          ["GB", "gigabyte", "a thousand megabytes"],
          ["TB", "terabyte", "a thousand gigabytes"],
        ],
        "Capital B means byte. Lowercase b means bit. This is the difference between 8 Mbps and 8 MB/s.",
      ),
      h2("KB ka matlab kya hota hai"),
      p(
        "If you came from a Hindi or Hinglish search asking *KB ka matlab kya hota hai* — what does KB mean — the answer is: KB means **kilobyte**, and a kilobyte is about a thousand bytes. One byte is roughly one character, so a kilobyte is about a thousand characters of text, or half a page.",
      ),
      p(
        "The same question in Hinglish form, **kb mb gb ka matlab**, has the same answer expanded out: kilobyte, megabyte, gigabyte — going upward by roughly a thousand each time.",
      ),
      h2("Why the numbers never match"),
      p(
        "Two counting systems are both in use. Manufacturers count 1,000 bytes to a kilobyte because that is what the prefix has always meant. Many operating systems counted 1,024 for so long that the habit stuck.",
      ),
      p(
        "The gap compounds: a drive sold as 16 GB contains about 14.9 GB by the operating system's count. Nothing is missing. The two sides are counting different things and both are telling the truth.",
      ),
      h2("Reading a size and knowing whether it fits"),
      ul([
        "**A text document** is a few KB. It will fit in an email.",
        "**A photo** is 2–5 MB from a modern phone. This is what fills storage.",
        "**A minute of video** is roughly 100 MB at phone quality, more at 4K.",
        "**A music track** is about 3–10 MB, or one MB per minute as a rough guide.",
      ]),
      p(
        "The practical version: a 64 GB phone holds roughly 12,000 photos, or about eight hours of video. Most storage warnings come from photos and videos, not documents.",
      ),
      h2("The one confusion worth clearing up"),
      p(
        "Internet speed is sold in **bits** per second. File size is measured in **bytes**. Eight bits make a byte, so a 100 Mbps connection downloads at roughly 12.5 MB per second — not 100. This is not a trick, but it is the one place where the two-letter difference costs people real money when choosing a plan.",
      ),
      h2("Common sizes, so you can picture them"),
      p(
        "Numbers on their own mean nothing. These are the sizes you will actually meet, in the order you meet them:",
      ),
      table(
        ["What it is", "Typical size", "How many fit in 1 GB"],
        [
          ["A page of typed text", "about 2 KB", "roughly 500 pages"],
          ["A photo from a phone", "2 to 5 MB", "200 to 500 photos"],
          ["A song", "3 to 10 MB", "100 to 300 songs"],
          ["One minute of phone video", "about 100 MB", "10 minutes"],
          ["An app you download", "20 to 200 MB", "5 to 50 apps"],
        ],
        "Storage warnings come from photos and video, almost never from documents.",
      ),
      fig(
        "/images/blog/file-size-column.jpg",
        "A file browser showing the size column next to each file.",
        "Most file managers show the size in a column. Sorting by it is the fastest way to find what is filling a drive.",
      ),
      h2("The spelling that trips people up"),
      p(
        "One more detail, because it appears on every download page and confuses almost everyone: **Mbps** and **MB/s** are not the same thing.",
      ),
      ul([
        "**Mbps** with a lowercase b means megabits per second — how internet speed is sold.",
        "**MB/s** with a capital B means megabytes per second — how fast a file actually arrives.",
        "There are eight bits in a byte, so divide the first by eight to get the second.",
      ]),
      h2("If this went wrong"),
      p(
        "If you bought a plan expecting 100 megabytes a second and got 12, the page above is why, and the provider was not lying. If your new drive seemed to lose space, the two-counting-systems explanation is the whole answer — nothing was taken.",
      ),
      p(
        "For anything else, read the table once more and remember the only rule that matters in daily use: capital B is a byte, lowercase b is a bit, and there are eight bits in a byte.",
      ),
    ],
  },

  /* ================================================================
   * 17. "how to type naira sign" — 64 impressions across 14 queries, zero
   * clicks, and the existing page sits at position 6.06 with the lowest CTR
   * in the corpus (0.46%). Its title promises "Naira sign" but ranks for
   * "how to type", and the answer is buried. This one is answer-first.
   * ================================================================ */
  {
    slug: "how-to-type-the-naira-sign",
    title: "How to type the naira sign (\u20a6) on any keyboard",
    seoTitle: "How to Type the Naira Sign (\u20a6) on Windows, Mac, Android and iPhone",
    seoDescription:
      "Copy \u20a6 or type it: Windows Alt code, Word shortcut, Mac, Android and iPhone. The fastest method for each device, and what to do when it shows as a box.",
    category: "microsoft-office",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "The fastest method is to copy this: \u20a6. To type it instead: on Windows hold Alt and type 8358 on the number pad, or in Word press Ctrl+Alt+N. On a Mac press and hold the N key and pick \u20a6 from the menu. On Android and iPhone, press and hold the N key and choose \u20a6.",
    excerpt:
      "Copy it, or type it in one move on Windows, Word, Mac, Android or iPhone. The fastest method per device, and why it sometimes shows as a box.",
    learningObjectives: [
      "Type or paste \u20a6 on any device you own.",
      "Use the Word shortcut without remembering a number.",
      "Fix the case where \u20a6 appears as an empty box.",
    ],
    series: SERIES,
    order: 1017,
    author: AUTHOR,
    cover: "/images/blog/keyboard-hands.jpg",
    coverAlt: "A close-up of a laptop keyboard.",
    body: [
      p(
        "Here it is, if you only want it once: **\u20a6**. Copy that and paste it where you need it.",
      ),
      p(
        "If you need to type it repeatedly, the method depends on your device. Each one below is a single move, not a menu hunt.",
      ),
      h2("Windows"),
      p(
        "Hold **Alt** and type **8358** on the numeric keypad — the block of numbers on the right, not the row above the letters. Release Alt and \u20a6 appears.",
      ),
      p(
        "If your laptop has no numeric keypad, this will not work. Use the Word shortcut below, or copy the character.",
      ),
      h2("Microsoft Word"),
      p(
        "Press **Ctrl + Alt + N**. That is the shortest path in the whole list if you are already writing a document, and it is the one most people never learn.",
      ),
      p(
        "You can also type **20A6** and press **Alt + X**, which converts the code into \u20a6. This works for any Unicode character if you know its code.",
      ),
      h2("Mac"),
      p(
        "Press and hold **N** until a small menu appears, then pick **\u20a6** with the arrow keys or the mouse. This is the fastest method on a Mac and works in almost every app.",
      ),
      h2("Android and iPhone"),
      p(
        "Press and hold **N** on the keyboard until the accent menu appears, then slide to **\u20a6**. On most Android keyboards this is in the same menu; on some, hold the currency key instead.",
      ),
      p(
        "If your keyboard does not offer it, add the Nigerian keyboard layout in settings, or use the copy-paste method — the character is the same either way.",
      ),
      h2("When it shows as an empty box"),
      p(
        "A box or a question mark means the **font**, not the typing, is the problem. The character was inserted correctly; the font you are viewing it in has no glyph for it.",
      ),
      ul([
        "Change the font to one that is widely supported, such as Arial, Calibri, or Segoe UI.",
        "If you see a box on a website but not in Word, the website chose a font without it. Nothing is wrong with your computer.",
        "On older Android phones, some default fonts lack the glyph. The character is still correct and will display on the recipient's device if their font has it.",
      ]),
      h2("Older keyboard layouts"),
      p(
        "Some Nigerian keyboard layouts include \u20a6 as a direct key. If you type \u20a6 by pressing a single key you already have one, and the methods above are unnecessary.",
      ),
      h2("Where the sign is usually rejected"),
      p(
        "Some systems accept the character but refuse it at the point of entry. Knowing which ones saves an afternoon.",
      ),
      table(
        ["Where", "What happens", "What to do"],
        [
          [
            "Old banking portals",
            "Field strips the character or shows a box",
            "Use the currency selector, not the symbol.",
          ],
          [
            "Spreadsheet formulas",
            "The symbol breaks the calc",
            "Format the cell as currency; do not type ₦ inside a formula.",
          ],
          [
            "Older POS printers",
            "Prints as a blank or a question mark",
            "Print the word Naira, or update the printer font.",
          ],
          [
            "PDF forms",
            "Embeds fine, but the viewer's font may lack it",
            "Use a standard font when exporting.",
          ],
        ],
        "If a system rejects ₦, the problem is the system. Never fight it — use the word instead.",
      ),
      fig(
        "/images/blog/keyboard-hands.jpg",
        "Hands typing on a laptop keyboard.",
        "Almost every method on this page is one shortcut or one long-press, not a menu.",
      ),
      h2("The method worth memorising"),
      p(
        "If you only learn one thing from this page, learn the Word shortcut: **Ctrl + Alt + N**. It works in every Word document, on every Windows or Mac machine, with no number pad and no menu.",
      ),
      p(
        "For everything else, keeping the character itself — **₦** — in a note on your phone is faster than any shortcut. This is what most people who type it daily actually do.",
      ),
      h2("If this went wrong"),
      p(
        "If Alt+8358 produced nothing, you almost certainly used the number row rather than the numeric keypad. If it produced a different character, your keyboard layout is not set to a US or UK layout, and the Alt code refers to a different glyph.",
      ),
      p(
        "In either case, the reliable fallback is the character itself: **\u20a6**. Copy it once, keep it somewhere you can reach, and paste. Nobody has ever been marked down for pasting a currency symbol.",
      ),
    ],
  },

  /* ================================================================
   * 18. "agile methodology" — 30 impressions at position 10.6, zero clicks.
   * The companion article exists but was not in this export window yet.
   * What has never been answered is the plain question a beginner asks:
   * strip the ceremony, what is it actually.
   * ================================================================ */
  {
    slug: "what-agile-methodology-means",
    title: "What \u201cagile methodology\u201d means, without the ceremony",
    seoTitle: "What Is Agile Methodology? A Plain-English Definition",
    seoDescription:
      "Agile means working in short cycles and checking with the person who asked. What that changes, where it goes wrong, and why the meetings are not the method.",
    category: "career-workplace",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Agile methodology means building in short cycles and checking whether you built the right thing before building more. Instead of one long plan that is right or wrong at the end, you ship something small every few weeks and adjust. The daily stand-up and the sticky notes are optional; the short cycle and the willingness to change course are not.",
    excerpt:
      "Agile is a short feedback loop, not a set of meetings. What it actually changes, and how to tell real agile from the theatre version.",
    learningObjectives: [
      "Define agile in one sentence without using the word 'sprint'.",
      "Recognise the difference between agile and ceremony.",
      "Spot the two ways teams fake it.",
    ],
    series: SERIES,
    order: 1018,
    author: AUTHOR,
    cover: "/images/blog/ml-engineer-whiteboard.jpg",
    coverAlt: "A team standing at a whiteboard covered in notes.",
    body: [
      p(
        "Agile is a way of working that assumes you will be wrong about something, and arranges the work so you find out cheaply.",
      ),
      p("That is the whole idea. The meetings, the boards and the job titles are packaging."),
      h2("The difference it makes"),
      p(
        "The traditional shape: plan for six months, build for six months, discover at the end that the thing you built is not what people wanted. The cost of being wrong is six months.",
      ),
      p(
        "The agile shape: build the smallest useful piece, put it in front of someone, and find out in three weeks. The cost of being wrong is three weeks. Being wrong is not prevented — it is made cheap.",
      ),
      h2("What is actually required"),
      ul([
        "**Short cycles.** Weeks, not quarters. Long enough to finish something, short enough to remember why.",
        "**Something shippable at the end.** Not a status report. Something a person could use.",
        "**Someone who can change the plan.** If the answer is always 'the plan stands', the cycle is theatre.",
      ]),
      p("Those three things are the method. Everything else is a way of sustaining them."),
      h2("How to tell real agile from theatre"),
      table(
        ["Looks like agile", "Is actually agile"],
        [
          [
            "Daily stand-up where each person reports to the manager",
            "A short check whether the team is blocked",
          ],
          [
            "Two-week sprints with a fixed scope decided a year ago",
            "Two-week cycles that can change what is next",
          ],
          [
            "A board where every ticket is 'in progress'",
            "Few things in flight, finished regularly",
          ],
          ["Velocity charts presented upward", "Something shipped that someone used"],
        ],
        "The test: did anything change because of what the last cycle taught you?",
      ),
      h2("Where it goes wrong"),
      p(
        "Two failures, both common. The first is keeping the meetings and dropping the short cycle, so the team has all the cost of agile and none of the feedback. The second is no stable core: changing direction every week means nothing ever finishes.",
      ),
      p(
        "The balance is a short list of things you will not change, and freedom about everything else. Teams that get this right look calm rather than busy.",
      ),
      h2("Does it matter if you want a job"),
      p(
        "Yes, in a specific way. Employers do not hire the vocabulary, because everyone has it. They hire people who can work in short cycles without needing to be managed through them — which is a behaviour, not a certificate.",
      ),
      p(
        "If you are asked about agile in an interview, the answer that lands is a story about a time a small delivery changed the plan. Not a definition.",
      ),
      h2("Why it keeps coming up in job adverts"),
      p(
        "Because employers have been burned. A team that cannot work in short cycles needs managing constantly, and managers cost more than agile coaches. The word in an advert is usually shorthand for one question: can you finish something small without being chased?",
      ),
      p(
        "That is also why the vocabulary fails in interviews. Anyone can define a sprint. Very few people can describe finishing something in two weeks and then changing the plan because of what they learned.",
      ),
      h2("A first week of doing it properly"),
      p(
        "You do not need permission or a framework to try this. Take the next thing you have to deliver, and split it so the smallest piece is usable on its own.",
      ),
      ul([
        "Ship that smallest piece, even if it is ugly.",
        "Show it to the person who asked for it within a week, not a quarter.",
        "Write down the one thing they said that you did not expect.",
        "Change the plan for the next piece based on that sentence.",
      ]),
      p(
        "That cycle — small, shipped, shown, adjusted — is the entire method. The names and ceremonies exist to make it repeatable across a large team. One person can do it on Monday.",
      ),
      fig(
        "/images/blog/ml-engineer-whiteboard.jpg",
        "A person working at a whiteboard covered in diagrams.",
        "The board is a tool for a short conversation, not the method itself.",
      ),
      h2("If this went wrong"),
      p(
        "If your team has every ceremony and still ships late, the problem is almost never the framework. Check whether the scope can actually change mid-cycle, and whether anything a user could touch is produced at the end. If both answers are no, the meetings are not the issue and switching frameworks will not help.",
      ),
    ],
  },
  /* ================================================================
   * Vibe coding series 1. The method, before the tools.
   * ================================================================ */
  {
    slug: "learning-to-build-apps-with-ai",
    title: "How to build an app with AI without becoming a programmer first",
    seoTitle: "Vibe Coding: How to Build an App With AI as a Beginner",
    seoDescription:
      "Vibe coding means directing, checking and fixing AI-written code rather than typing every line. The four parts of an app, the process that works, and the habit that keeps you unstuck.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "You build an app with AI by describing what you want clearly, letting the tool write the code, then testing whether it actually works. The skill is not typing code. It is planning the smallest useful version, asking for one piece at a time, and checking each piece before starting the next.",
    excerpt:
      "Vibe coding is a real method, not a shortcut. What the four parts of every app do, why one giant prompt fails, and the loop that gets a beginner to a working app.",
    learningObjectives: [
      "Name the four parts of every application and say what each one does",
      "Explain why building in small pieces produces better results than one large prompt",
      "Run the plan, build, test, save loop on a first project",
      "Tell the difference between an app that looks finished and one that works",
    ],
    series: SERIES,
    order: 1101,
    author: AUTHOR,
    cover: "/images/blog/app-idea-notebook.jpg",
    coverAlt: "An open notebook with rough app sketches beside a laptop keyboard.",
    body: [
      p(
        "You can get a working application running this month without learning to write code by hand. What you cannot skip is understanding what you are building, and checking whether it works. Those two things are the job. The code is the part you delegate.",
      ),
      p(
        "This is usually called vibe coding. The name makes it sound like you type a wish and receive an app, and that version does not survive contact with a real project. What actually happens is a loop: you decide what the app should do, the AI writes a piece of it, you test that piece, and you fix what broke before moving on. People who treat it as a method get working software. People who treat it as a slot machine get a demo that falls apart the moment someone tries to use it properly.",
      ),
      h2("The four parts of every app"),
      p(
        "Almost every misunderstanding between a beginner and an AI tool comes from not knowing these four parts. Once you can name them, you can tell the AI which one you are working on, and you can tell where a bug is likely to live.",
      ),
      table(
        ["Part", "What it does", "Everyday example"],
        [
          [
            "Frontend",
            "What the person sees and taps",
            "The sign-up form, the buttons, the list of items",
          ],
          [
            "Backend",
            "The rules and decisions",
            "Checking this user is allowed to delete that record",
          ],
          ["Database", "What is remembered", "The accounts, the orders, the messages"],
          ["The connection", "How the parts talk", "The form sending the password to be checked"],
        ],
        "Four parts, four jobs. When something is wrong, name the part first.",
      ),
      p(
        "A page that looks beautiful but forgets your order the moment you refresh has a working frontend and a broken database. A form that saves data but lets anyone see everyone else's records has a working database and a broken backend. Naming the part is most of the diagnosis.",
      ),
      h2("What the AI is actually good at"),
      p(
        "AI tools are unusually good at writing a page that looks finished, and unusually bad at knowing whether your project is secure or whether the feature you asked for makes sense. That split decides how you should use them.",
      ),
      ul([
        "Ask for layout, styling, and wording freely. This is the strongest part.",
        "Ask for one feature at a time, described in plain language, with what should happen when it works.",
        "Ask it to explain anything you do not understand before accepting it.",
        "Never accept a claim that something works. Test the thing yourself.",
        "Never let it touch accounts, payments, or other people's data without checking permissions on the server.",
      ]),
      h2("Why one giant prompt fails"),
      p(
        "The instinct is to describe the whole app in one message and let the tool build it. That produces a large amount of code at once, which means a large number of places for mistakes to hide, and no way to tell which of your instructions caused which problem.",
      ),
      p(
        "Ask for the plan in one message, then build it one piece at a time. Each piece is small enough to test on its own, so when something breaks, you know exactly what changed since it last worked.",
      ),
      fig(
        "/images/blog/frontend-code-screen.jpg",
        "A laptop screen showing a column of code beside an open browser window.",
        "The AI writes this. Your job is the browser window beside it, and the test you run before believing it.",
      ),
      h2("The loop that actually works"),
      p(
        "Run these five steps for every feature, no matter how small. It takes a few minutes and saves hours.",
      ),
      ul([
        "Say what the feature should do, and what should happen when it goes wrong.",
        "Ask for the smallest change that does it, not the whole app again.",
        "Test the success case yourself, then test one silly input and one empty one.",
        "If it broke, say what you expected, what happened, and the exact error — then ask for the cause before the fix.",
        "Once it works, save a version you can come back to.",
      ]),
      p(
        "The fourth step is the one beginners skip. Pasting the error and saying 'it doesn't work' invites a rewrite. Describing expected against actual invites a diagnosis, and a diagnosis is what teaches you something.",
      ),
      h2("An honest first project"),
      p(
        "A personal web page that lists what you do and has a contact form is a genuinely good first build. It exercises layout, wording, a form, and getting the thing online. It will not teach you databases or accounts, and it should not: those are the next two projects, in that order.",
      ),
      p(
        "The trap is starting with the app you actually want, the one with logins, payments and three kinds of user. Every beginner who does that spends a month in a half-built system they cannot debug, and concludes they are bad at this. They are not. They started at project five.",
      ),
      h2("If this went wrong"),
      p(
        "If your project has become a mess you cannot reason about, the fix is not a bigger prompt asking the AI to clean it up. Start a fresh project, rebuild only the screen you can currently describe, and keep the old one open beside it as a reference. Rebuilding a small thing you understand takes less time than debugging a large thing you do not, every single time.",
      ),
    ],
  },
  {
    slug: "free-tools-to-build-your-first-app",
    title: "The free tools you actually need to build your first app",
    seoTitle: "Free Tools to Build Your First App (No Budget Needed)",
    seoDescription:
      "Five categories of tool get a beginner from an idea to a live app, all free to start. What each one does, what the free tier really covers, and the order to adopt them.",
    category: "web-development",
    articleType: "resource-collection",
    difficulty: "Beginner",
    quickAnswer:
      "You need five things: somewhere to describe and generate the app, an editor to read the code, a database with accounts, version control so you can undo, and hosting. Every category has a free tier that is genuinely enough to finish a first project. Adopt one per category, in that order, and only when your current project needs it.",
    excerpt:
      "Five tool categories, five solid free tiers, and the rule that stops beginners drowning in setup: adopt one per category, only when the project needs it.",
    learningObjectives: [
      "Name the five tool categories and what each one is for",
      "Explain what a free tier usually does and does not include",
      "Choose a starting stack appropriate to the device you have",
      "Recognise when adding another tool is slowing you down",
    ],
    series: SERIES,
    order: 1102,
    author: AUTHOR,
    cover: "/images/blog/chat-window-laptop-evening.jpg",
    coverAlt: "A laptop in the evening with a chat window open beside a code editor.",
    body: [
      p(
        "Every article about building apps opens with a different list of tools, which makes it feel like you need all of them. You do not. There are five categories, each does one job, and each has a free option that will carry a first project all the way to a live link you can send to somebody.",
      ),
      p(
        "The mistake is not picking the wrong tool. It is adopting five at once, spending two evenings on setup, and losing the idea you were excited about.",
      ),
      h2("The five categories"),
      table(
        ["Job", "What it does", "Free option that works"],
        [
          ["Build", "Turns a description into a working app", "A browser-based AI builder"],
          ["Read", "Lets you see and change the code", "Visual Studio Code, free"],
          ["Remember", "Stores accounts and data", "A managed database's free tier"],
          ["Undo", "Keeps a history of every change", "GitHub, free for private work"],
          ["Publish", "Puts it on the internet", "A static or hobby hosting tier"],
        ],
        "One tool per category is the whole setup. Anything beyond this is a project that has outgrown a first app.",
      ),
      h2("The builder: where you start"),
      p(
        "A browser-based AI builder is the right first tool because it removes installation entirely. You describe a screen, it produces a screen, and you see the result in the same window. On a modest laptop, or even a tablet, this is the only category you can start with today.",
      ),
      p(
        "What the free tier usually gives you is a limited number of messages per day and a preview link. What it does not reliably give you is a permanent home for real user data, or a way to keep working after you have used the day's allowance. Expect the free tier to be enough for a personal site or a small tool, and to run out during an ambitious project.",
      ),
      ul([
        "Start here if you have never written code and want to see something on screen today.",
        "Use the preview link as your test environment before anything else exists.",
        "Do not judge the tool by how pretty the first screen is. Judge it by whether you can get back to a working version after you break something.",
      ]),
      h2("The editor: when you need to look inside"),
      p(
        "Eventually the builder will produce something you cannot fix by describing it. That is when you install an editor. Visual Studio Code is free, runs on Windows, macOS and Linux, and is what most of the tutorials you will find assume you are using.",
      ),
      p(
        "You do not need to understand the code to benefit from an editor. You need it to find the one line the AI got wrong, and to see what actually changed after a request. Reading code you did not write is a separate and more useful skill than writing it.",
      ),
      h2("The database: when the app must remember"),
      p(
        "A page that forgets everything on refresh does not need a database. The moment you want accounts, saved records, or anything a second person can see, you do. Managed services provide this with a free tier that is small but real, and importantly they handle the security work that beginners get wrong.",
      ),
      p(
        "The free tier limit to understand is not storage. It is usually paused projects after a period of inactivity. A project that goes quiet for a week and then refuses to load is almost always this, not a bug you introduced.",
      ),
      h2("Version control: the one you must not skip"),
      p(
        "If you take one piece of advice from this article, take this: put the project on GitHub before it gets complicated, not after. Version control is what turns a disaster into a five-minute recovery. Without it, the standard beginner outcome is a broken project and no way back.",
      ),
      p(
        "You need three commands to start using it honestly: one to save a snapshot, one to send it up, and one to pull it back. That is genuinely enough for months of solo work. Everything else about branches and pull requests can wait until you collaborate.",
      ),
      h2("Hosting: when there is something worth publishing"),
      p(
        "Hosting is the last category to adopt, because a preview link from your builder already works while you are building. You move to proper hosting when you want a custom domain, or when the app needs to stay up without you.",
      ),
      p(
        "Free hosting tiers are generous for small projects and almost always include automatic deployment from your GitHub repository. That connection is worth having early: it means saving your work and publishing it become the same action.",
      ),
      fig(
        "/images/blog/deploy-pipeline-screen.jpg",
        "A screen showing a deployment pipeline with stages marked as complete.",
        "The useful part of hosted deployment is the automatic link to your repository, not the dashboard.",
      ),
      h2("What the free tiers do not cover"),
      p(
        "Free tiers are free because you are the person who notices when something breaks. There is no support line, no guaranteed uptime, and often no backup. For a first project that is a fair trade. For anything that takes money or holds other people's information, it is not.",
      ),
      p(
        "The specific things to check before you rely on a free tier: whether the project sleeps, whether there is a spending cap, whether backups exist, and whether you can export your data if you leave. Those four answers matter more than the storage number on the pricing page.",
      ),
      h2("The order to adopt them"),
      ul([
        "Week one: a builder only. Make one page, publish the preview link.",
        "Week two: add version control. Save before every change you are unsure about.",
        "Week three: add an editor. Read the code the builder wrote.",
        "Week four, only if the app must remember something: add the database.",
        "When you have something you would send to a stranger: add hosting.",
      ]),
      p(
        "This order is deliberately slow. Each addition arrives when you feel the lack of it, which means you learn what it is for by needing it, rather than by reading about it.",
      ),
      h2("If this went wrong"),
      p(
        "If you have spent more time configuring tools than building, delete what you have not used yet and go back to the builder. If your free database has paused and the app looks broken, that is the cause and not your code: open the dashboard, resume the project, and load the page again before you change a single line.",
      ),
    ],
  },
  {
    slug: "build-an-app-on-your-phone",
    title: "Building an app when your only device is a phone",
    seoTitle: "How to Build an App on a Phone Only (No Laptop Needed)",
    seoDescription:
      "You can learn app building on an Android phone. What works in a mobile browser, what genuinely does not, how to avoid losing work, and the setup that makes it bearable.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "A phone can run a browser-based AI builder, open GitHub in the browser, and preview your site. What it cannot do comfortably is read long code or manage a terminal. Work in short sessions, keep everything in the cloud rather than the phone, and use a physical keyboard if you have one.",
    excerpt:
      "A phone-only path to a first working app: what the browser really supports, why cloud storage matters more than processor speed, and the habits that prevent lost work.",
    learningObjectives: [
      "Set up a phone-only build workflow that survives interruptions",
      "Identify which tasks are realistic on a touch screen and which are not",
      "Keep work recoverable when the phone is the only device",
      "Decide when a borrowed laptop is genuinely worth the trouble",
    ],
    series: SERIES,
    order: 1103,
    author: AUTHOR,
    cover: "/images/blog/notes-app-phone.jpg",
    coverAlt: "A phone screen showing a notes app with a list of short written entries.",
    body: [
      p(
        "Most guides assume a laptop with two windows side by side. Plenty of people who want to learn this do not have that, and telling them to come back when they do is not useful. A phone is a real place to start, with real limits, and it helps to know which ones you are working against.",
      ),
      h2("What genuinely works"),
      p(
        "The modern mobile browser is far more capable than the phone in your pocket gets credit for. Anything that runs in a browser tab and saves to the cloud will work. That covers more of this than you would expect.",
      ),
      ul([
        "Describing what you want and getting a page back, in an AI builder's web interface.",
        "Previewing the result, then checking it on the same screen your users will use.",
        "Saving your work to GitHub through the browser, including reading diffs.",
        "Writing and editing small files where a change is a one-line fix.",
        "Reading documentation, watching a tutorial, and taking notes.",
      ]),
      h2("What is painful but possible"),
      p(
        "Reading a long file on a narrow screen is slow, not impossible. Rotating the phone and using the browser's reader mode or the editor's wrap setting helps more than it sounds. Fixing a typo is easy. Understanding a file you did not write is where a phone costs you real time.",
      ),
      p(
        "Installing packages and running build commands needs a terminal, and a mobile terminal is a hard way to learn. If a tutorial's first step is a command you cannot run, that tutorial is for a computer. Find another one rather than fighting the tooling.",
      ),
      h2("The setup that makes it bearable"),
      ul([
        "Keep the app builder open in one browser tab and your notes in another.",
        "Turn on your browser's desktop site mode only when a form refuses to work; it makes text tiny elsewhere.",
        "Save to GitHub after every working change. A phone is dropped, lost and wiped far more often than a laptop.",
        "Use a notes app for the project log: what works, what is broken, what you were doing next.",
        "Plug in a cheap Bluetooth keyboard if you can. It changes the experience more than any app will.",
      ]),
      fig(
        "/images/blog/phone-and-desktop-layout.jpg",
        "A phone and a laptop side by side showing the same page at different sizes.",
        "Testing on the phone you actually own is an advantage, not a handicap. Most paying users are on a phone too.",
      ),
      h2("Why cloud beats local on a phone"),
      p(
        "On a laptop you can work offline from a folder. On a phone that model breaks, because the phone is the thing most likely to be stolen, wiped or run out of space. Anything you care about should live somewhere you can reach from a borrowed device in a cyber cafe.",
      ),
      p(
        "That means the work lives in the builder or in your repository, and the phone is only a window onto it. If losing the phone would cost you the project, the project is in the wrong place.",
      ),
      h2("Session length, not session quality"),
      p(
        "The realistic constraint on a phone is not capability, it is attention. Twenty minutes of focused work in a queue or on a bus is a fair way to make progress. Three hours on a phone is not, and trying produces the kind of tired mistakes that cost you the next session.",
      ),
      p(
        "Set a small goal per session: one screen, one fix, one paragraph of documentation. Save it. Stop. Over two weeks that is a finished first project, which is more than most people with a laptop achieve.",
      ),
      h2("When to borrow a laptop"),
      p(
        "There is a point where the phone stops being a constraint and starts being a tax. The signal is specific: you are spending more time scrolling to find code than thinking about it, or the tutorial you need cannot be followed at all. At that point an hour on a borrowed or shared machine is worth more than a week of phone sessions.",
      ),
      p(
        "Prepare for that hour before you get it. Write down the three things you want to do while you have a keyboard. People who arrive with a written list get more done in one borrowed hour than in a fortnight without a plan.",
      ),
      h2("If this went wrong"),
      p(
        "If your work has vanished because the browser closed, check the builder's project list before you rebuild anything — most keep history that is not obvious from the main screen. If the page has stopped loading entirely and the builder itself looks fine, check whether your data connection has dropped rather than assuming the code broke.",
      ),
    ],
  },
  {
    slug: "prompts-that-produce-working-code",
    title: "The prompt structure that makes AI produce working code",
    seoTitle: "AI Coding Prompts That Actually Work: A Reusable Structure",
    seoDescription:
      "Six parts turn a vague request into an instruction an AI can follow: purpose, features, data rules, constraints, working style and a definition of done. With a template you can reuse.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "A prompt that produces working code names the purpose, the users, the features, the data and rules, the constraints, and how success will be checked. Vague prompts get plausible code. Specific prompts get code you can test, and the difference is almost entirely the definition of done.",
    excerpt:
      "Why 'build me an app' fails and what to say instead. The six-part prompt structure, the one part beginners always leave out, and how to ask for one piece at a time.",
    learningObjectives: [
      "Write a prompt that specifies purpose, scope and a definition of done",
      "Ask for an implementation plan before any code is written",
      "Request one testable piece at a time instead of a whole app",
      "Recognise the prompt patterns that invite invented features",
    ],
    series: SERIES,
    order: 1104,
    author: AUTHOR,
    cover: "/images/blog/verify-ai-claims.jpg",
    coverAlt: "A person comparing something shown on a laptop screen against a handwritten note.",
    body: [
      p(
        "The single most useful thing to understand about AI coding tools is that they are obedient. They will attempt whatever you ask, including things that cannot work, and they will sound confident while doing it. The prompt is where you decide how much room there is to guess.",
      ),
      p(
        "A vague prompt is not a shortcut. It moves the decisions from you to the tool, which makes them invisible, and invisible decisions are the ones you spend a weekend debugging.",
      ),
      h2("The six parts"),
      table(
        ["Part", "The question it answers", "Why it matters"],
        [
          [
            "Purpose",
            "What is this for and who uses it?",
            "Stops the tool inventing features you did not ask for",
          ],
          ["Features", "What must a user be able to do?", "Turns a feeling into a testable list"],
          [
            "Data and rules",
            "What is stored, and what is not allowed?",
            "This is where permissions and safety live",
          ],
          [
            "Constraints",
            "What must you not change or add?",
            "Protects the parts that already work",
          ],
          [
            "Working style",
            "How should you work with me?",
            "Sets one piece at a time, explanation first",
          ],
          [
            "Definition of done",
            "How will we know it works?",
            "The part beginners always leave out",
          ],
        ],
        "Six parts. The last one is the difference between a demo and a feature.",
      ),
      h2("Why the definition of done matters most"),
      p(
        "If you do not say how success will be checked, the tool decides for you, and its idea of success is usually that the page renders. Rendering is not the same as working. A sign-up form that renders but stores the password in plain text has rendered perfectly.",
      ),
      p(
        "So write the check yourself, in the same sentence as the request. 'The form works when I can submit invalid input and see a specific message, and when a valid submission appears in the database after a refresh.' That sentence is what turns a plausible answer into a verifiable one.",
      ),
      h2("Ask for the plan first, and nothing else"),
      p(
        "Before any code, ask for a plan: the pages, the data, the rules, and the parts the tool is unsure about. This costs one message and saves several, because it surfaces the misunderstandings while they are still cheap to correct.",
      ),
      p(
        "Use that message to look for two things. First, did it invent features you did not ask for? Second, did it skip something you did ask for? Both are common, and both are much easier to fix in a list than in code.",
      ),
      fig(
        "/images/blog/app-idea-notebook.jpg",
        "An open notebook with rough layout sketches and a list of features beside a keyboard.",
        "The plan belongs on paper as well as in the chat. You will read it more often than the transcript.",
      ),
      h2("One piece at a time"),
      p(
        "Once the plan is agreed, take the first screen only. Then the next. Then one feature that connects them. Each request should be small enough that you can describe what it should do in two sentences, and test it in one minute.",
      ),
      ul([
        "Good: 'Add a search box above the list that filters by name as I type. It is done when typing a letter hides the rows that do not match.'",
        "Bad: 'Make the app better.'",
        "Good: 'The delete button removes the row but the page does not update until I refresh. Make the list update immediately.'",
        "Bad: 'Fix the list.'",
      ]),
      h2("The constraints that protect your work"),
      p(
        "Every request after the first should carry a line about what must not change. Without it, a request to fix a button can quietly restructure a file, and you will not notice until something unrelated stops working.",
      ),
      p(
        "Say it plainly: do not change the layout, do not rename existing fields, do not add a dependency, do not touch the working form. A tool that has been told what to preserve will usually preserve it.",
      ),
      h2("Asking for explanations on purpose"),
      p(
        "You are allowed to ask why. In fact the fastest way to learn what you are building is to require a short explanation after every change: what changed, where, and what could break. Reading those explanations is how most people move from copying code to understanding it.",
      ),
      p(
        "This is also a cheap test of the tool's honesty. An explanation that contradicts what you can see in the browser is a warning that the code was not tested.",
      ),
      h2("If this went wrong"),
      p(
        "If the tool has ignored your instructions twice, do not repeat them a third time. Start a new conversation, paste the current plan, and restate only the constraint it broke. Long conversations accumulate contradictory instructions, and a fresh start with a clean plan usually succeeds where a repeated correction fails.",
      ),
    ],
  },
  {
    slug: "when-ai-code-stops-working",
    title: "What to do when the AI's code stops working",
    seoTitle: "Debugging AI-Written Code: A Beginner's Method",
    seoDescription:
      "When something breaks, the instinct is to ask for a rebuild. Five steps — observe, investigate, fix the cause, retest, save — recover a project without destroying what already worked.",
    category: "web-development",
    articleType: "troubleshooting",
    difficulty: "Beginner",
    quickAnswer:
      "Write down what you expected, what happened, and the exact error before you ask for anything. Then ask for the cause before the fix. Rebuilding the app is what turns a small bug into a lost project, and it is almost always unnecessary.",
    excerpt:
      "The rebuild reflex costs beginners weeks. A five-step method for finding the actual cause, plus the exact words that get a diagnosis instead of a rewrite.",
    learningObjectives: [
      "Describe a defect in a way that produces a diagnosis rather than a rewrite",
      "Distinguish a frontend symptom from a backend or data cause",
      "Use the error message and the network tab as evidence",
      "Recover to a working version without losing completed work",
    ],
    series: SERIES,
    order: 1105,
    author: AUTHOR,
    cover: "/images/blog/cell-error.jpg",
    coverAlt: "A close-up of a screen showing an error message in a browser.",
    body: [
      p(
        "Something will break. It is not a sign that you are doing this wrong; it is the normal state of building software. What separates people who finish from people who give up is what they do in the ten minutes after the breakage.",
      ),
      p(
        "The reflex is to tell the AI it is broken and ask it to start again. That feels decisive and it is almost always the wrong move, because it throws away working code along with the broken part, and it gives you no information about what caused the failure in the first place.",
      ),
      h2("Step one: observe, without touching anything"),
      p(
        "Before you ask for a fix, write three sentences. Not in your head, in a note, because you will need them to describe the problem and you will otherwise describe it vaguely.",
      ),
      ul([
        "What I expected to happen.",
        "What actually happened.",
        "The exact error message, copied, not summarised.",
      ]),
      p(
        "That third one matters more than beginners expect. 'It doesn't work' is not information. A line beginning with a file name and a number is a location, and a location narrows the search enormously.",
      ),
      h2("Step two: work out which part is failing"),
      p(
        "Go back to the four parts. A screen that renders but does not save is a connection or database problem, not a styling problem. A page that saves but shows the wrong person's data is a backend problem, and a serious one.",
      ),
      p(
        "The network tab in your browser's developer tools answers this quickly. Every request the page makes appears there with a status. A request that returns an error, or fails to appear at all when you click the button, tells you the frontend is not even asking.",
      ),
      table(
        ["What you see", "Where the fault usually is"],
        [
          ["Page loads, button does nothing", "Frontend: no event, or a broken handler"],
          ["Request appears and returns an error", "Backend: rejected it, or the database refused"],
          [
            "Saves, then gone after refresh",
            "Data: never actually written, or written to a place nobody reads",
          ],
          ["Works for you, not for another user", "Permissions: the check is missing or wrong"],
        ],
        "Four symptoms, four different parts. Guessing which one you have wastes the most time.",
      ),
      h2("Step three: ask for the cause, not the fix"),
      p(
        "This is the sentence that changes the outcome. Ask the tool to investigate and explain before changing anything, and to make the smallest safe change. Then read the explanation. If it does not mention the thing you observed, it has not found your problem.",
      ),
      p(
        "A useful wording: here is what I expected, here is what happened, here is the error. Investigate the root cause before you change code. Explain it in plain language, then make the smallest fix, then tell me exactly how to check it. Keep everything that currently works.",
      ),
      h2("Step four: retest the thing, then its neighbours"),
      p(
        "Repeat the action that failed. Then try the action next to it. Most fixes that break something else break the feature that shared the same code, and you will not notice for a day if you only test the one you were looking at.",
      ),
      fig(
        "/images/blog/web-form.jpg",
        "A form displayed in a browser window on a laptop screen.",
        "A form is the best place to practise this: it has a success case, an invalid case, an empty case, and a connection failure.",
      ),
      h2("Step five: save the working version"),
      p(
        "The moment it works, save it. A working version you can return to is the only thing that makes experimenting safe, and experimenting is how you learn. Without a saved version, every change is a gamble.",
      ),
      p(
        "Save more often than feels necessary. The habit to build is saving before you try something you are not sure about, not after it fails.",
      ),
      h2("When rebuilding is actually correct"),
      p(
        "Occasionally it is. If the project is small, the tool has contradicted itself repeatedly, and you can describe what you want more clearly than you could when you started, a fresh build with a better prompt can be faster than untangling the old one.",
      ),
      p(
        "The distinction is whether you can still explain what the code is doing. If you can, fix it. If nobody in the conversation can, start again, and this time keep the plan on paper.",
      ),
      h2("If this went wrong"),
      p(
        "If your project no longer starts at all and you saved a working version recently, go back to it first and reapply only the change you were making. If you did not save one, ask the tool to list the last few changes it made and revert the most recent, rather than asking it to repair the whole project at once.",
      ),
    ],
  },
  {
    slug: "checking-contrast-before-you-ship",
    title: "How to check your colour contrast before anyone complains",
    seoTitle: "Colour Contrast Check: How to Meet WCAG AA on Real Pages",
    seoDescription:
      "Light grey text on white is the most common accessibility failure on the web. What 4.5:1 actually means, the three pairs to check first, and how to fix a palette without repainting it.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Contrast is measured as a ratio between text and its background. Normal text needs at least 4.5:1 under WCAG AA, and large text at least 3:1. The pair most commonly failing on real sites is coloured status text sitting on a light tint of the same colour.",
    excerpt:
      "What 4.5:1 means in practice, why coloured text on its own tint fails so often, and the method for fixing a palette that nobody has to repaint.",
    learningObjectives: [
      "Explain what a contrast ratio measures",
      "Identify the three text-background pairs most likely to fail",
      "Test a colour pair without a design tool",
      "Fix a failing palette without changing the brand colour everywhere",
    ],
    series: SERIES,
    order: 1106,
    author: AUTHOR,
    cover: "/images/blog/designer-colour-swatches.jpg",
    coverAlt: "A spread of printed colour swatches laid out on a table beside a notebook.",
    body: [
      p(
        "A pale grey caption on a white background looks tasteful on the designer's monitor and disappears on a phone held outdoors. That gap is not a matter of opinion, and it is measurable before you publish.",
      ),
      h2("What the ratio actually measures"),
      p(
        "Contrast is a number comparing the brightness of text against the brightness of what sits behind it. It runs from 1:1, where the two are identical, to 21:1, black on white. The scale is not linear: the difference between 3:1 and 4.5:1 is far more visible than the difference between 15:1 and 21:1.",
      ),
      p(
        "The published requirement most teams target is WCAG AA. It asks for 4.5:1 for normal text and 3:1 for large text, which means roughly 24 pixels, or 19 pixels when bold. The lower number for large text is not a loophole; bigger letters genuinely need less separation to be legible.",
      ),
      table(
        ["What you are checking", "Minimum ratio", "Typical failure"],
        [
          ["Body text on the page", "4.5:1", "Grey that looked elegant on a bright screen"],
          ["Small bold labels and badges", "4.5:1", "Coloured status text on a pale tint"],
          ["Headings over 24px", "3:1", "Usually passes, rarely the problem"],
          ["Icons that carry meaning", "3:1", "A thin outline on a similar background"],
          ["Focus outline", "3:1", "An outline in the brand colour that vanishes"],
        ],
        "Almost every real failure is in the top two rows. Start there.",
      ),
      h2("The failure beginners ship most"),
      p(
        "A status badge is usually built the same way everywhere: a pale background tint of a colour, with text in that same colour. Green on pale green, amber on pale amber. It looks coherent, and it is where the contrast goes.",
      ),
      p(
        "The reason is arithmetic. Tinting a background towards white makes the background lighter. Using the colour itself as the text keeps the text at its original brightness. If the original colour was already mid-toned, the two end up closer together than either was to white.",
      ),
      p(
        "A warning amber that reads fine as an icon on a dark panel can be about 2:1 as small text on a 10 percent tint of itself. It will look acceptable in a mockup and be unreadable on a phone in daylight.",
      ),
      fig(
        "/images/blog/designer-colour-swatches.jpg",
        "Printed colour swatches showing a range of tints and shades of the same hues.",
        "The tint you choose for a background changes the requirement for the text on top of it.",
      ),
      h2("How to test a pair without a tool"),
      p(
        "You do not need special software for a first check. Put the two colours next to each other in a blank page, and look at them through squinted eyes or from across the room. If the text disappears before the shape does, the pair is weak. That is a rough test, not a measurement.",
      ),
      p(
        "For the actual number, any free contrast checker will take two colour values and return the ratio. What matters is that you check the pair as it is rendered, not the colours in your design file, because tints, overlays and images behind text all change the result.",
      ),
      h2("Fixing it without repainting everything"),
      p(
        "The instinct is to choose a whole new palette. That is the largest possible change and it usually loses the brand. There is almost always a smaller fix.",
      ),
      ul([
        "Darken the text colour, not the background. The tint can stay exactly as it is.",
        "Keep the hue and reduce the lightness until the ratio passes, so the colour still reads as green or amber.",
        "If the colour is also used as a large fill elsewhere, define a separate text version rather than compromising both.",
        "Check the pair against every background it sits on, not just the main one. Text on a card is a different pair from text on the page.",
      ]),
      p(
        "That last point catches people out. If a tint is layered over a card, the effective background is the tint over the card, which is lighter than the tint over the page. A pair that passes on the page can fail by a small margin on a card.",
      ),
      h2("Dark mode is a separate check"),
      p(
        "A palette that passes in light mode tells you nothing about dark mode, because the backgrounds invert and the accents usually do too. Many systems pass in dark and fail in light, which is the opposite of the assumption most designers make.",
      ),
      p(
        "Test both, and write down the numbers. A short table of your pairs and their ratios is worth more than a memory of having checked.",
      ),
      h2("If this went wrong"),
      p(
        "If a pair passes a checker but still feels hard to read, look at the size and weight before you touch the colour again. Twelve-pixel text at a 4.6:1 ratio is technically compliant and genuinely tiring; sixteen pixels of the same colour is comfortable. Contrast is the floor, not the goal.",
      ),
    ],
  },
  {
    slug: "designing-screens-people-can-use",
    title: "Designing a screen people can actually use",
    seoTitle: "Screen Design Checklist for Beginners: 5 Things That Matter",
    seoDescription:
      "Most unusable screens fail for five reasons: no clear purpose, no hierarchy, missing states, tiny tap targets, and unclear words. A short review you can run on your own page today.",
    category: "graphic-ui-design",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "A screen works when a first-time user can tell what it is for, what to do next, and what happened after they did it. Check five things: one clear purpose, an obvious primary action, the empty and error states, tap targets big enough for a thumb, and words that describe actions instead of processes.",
    excerpt:
      "Five checks that catch most of what makes a screen fail. Written for someone building their own app, not for a design team with a research budget.",
    learningObjectives: [
      "Name the five questions every screen must answer",
      "Design the empty, loading and error states before the perfect one",
      "Size and place tap targets for real thumbs",
      "Rewrite interface copy so a beginner knows what will happen",
    ],
    series: SERIES,
    order: 1107,
    author: AUTHOR,
    cover: "/images/blog/portfolio-design-spread.jpg",
    coverAlt: "An open sketchbook showing several rough page layouts drawn by hand.",
    body: [
      p(
        "You do not need to be a designer to build a screen that works. You need to check a short list, honestly, on a real phone, before you decide it is finished. Most bad interfaces are not badly drawn; they are missing something specific that nobody looked for.",
      ),
      h2("One: can a stranger say what this is for"),
      p(
        "Show your screen to someone for five seconds and take it away. If they cannot say what the page is for, the heading is doing the wrong job. This is not about being clever or memorable. It is about the largest text on the page naming the thing.",
      ),
      p(
        "The common failure is a hero section whose biggest words are a slogan. Slogans are fine after the reader knows where they are. They are useless on arrival.",
      ),
      h2("Two: is there one obvious next action"),
      p(
        "Every screen should have one thing it most wants the reader to do. When three buttons compete at equal weight, the reader does none of them, because choosing costs more than leaving.",
      ),
      p(
        "Make one action visually dominant and demote the rest. A quiet link is not worse than a loud button; it is a different job. What breaks is four loud buttons in a row.",
      ),
      fig(
        "/images/blog/portfolio-design-spread.jpg",
        "A sketchbook page with several alternative layout drawings for the same page.",
        "Sketch three versions before building one. Ruling out a layout on paper takes a minute.",
      ),
      h2("Three: did you design the boring states"),
      p(
        "The screen you design first is the one where everything worked. That is the state a user sees least. The states that decide whether an app feels broken are the others, and they are almost always forgotten.",
      ),
      table(
        ["State", "The question it answers"],
        [
          ["Empty", "What do I do when there is nothing here yet?"],
          ["Loading", "Is it working, or has it frozen?"],
          ["Error", "What went wrong, and can I try again?"],
          ["Success", "Did that actually save?"],
          ["Denied", "Why can I not see this?"],
        ],
        "Five states. If you designed only the happy path, you designed a picture of an app.",
      ),
      p(
        "An empty state that says 'No items' is a dead end. One that says 'No items yet — add your first' is a next step. The words do the work, not the illustration.",
      ),
      h2("Four: can a thumb hit it"),
      p(
        "A control should be comfortable to hit without aiming. The widely used guideline is about 44 pixels on the web and 48 density-independent pixels on Android, which is larger than most beginners assume.",
      ),
      p(
        "The failure is not usually a big button. It is the small one beside it: the close icon, the copy link, the row's delete action. Test by using your own app one-handed, standing up. Things that are easy on a desktop with a mouse become a different problem entirely.",
      ),
      h2("Five: do the words describe the outcome"),
      p(
        "Buttons should name what will happen. 'Submit' describes a form's mechanics. 'Create account' describes what the reader gets. The second is easier to consent to, because they can tell what they are agreeing to.",
      ),
      p(
        "Errors follow the same rule. 'Something went wrong' tells the reader nothing and implicitly blames them. 'Your payment could not be completed — the card was declined' tells them what happened and what to do next. Both are one line of text; only one is useful.",
      ),
      ul([
        "Replace 'Submit' with the action: Save, Send, Create, Book.",
        "Replace 'Invalid input' with the fix: Enter an email address with an @ in it.",
        "'Are you sure?' is not a question until it names the consequence: Delete this project and its 12 files?",
        "Say what will happen before it happens, especially for anything that cannot be undone.",
      ]),
      h2("The review that takes ten minutes"),
      ul([
        "Open the page on your own phone, not a desktop window narrowed down.",
        "Cover the heading and ask whether the page still explains itself.",
        "Break the data deliberately: empty the list, disconnect, submit nonsense.",
        "Try to use it with one thumb, in a hurry.",
        "Read every button label out loud. If it describes a process instead of a result, rewrite it.",
      ]),
      h2("If this went wrong"),
      p(
        "If your page tested well with you and badly with everyone else, the likely cause is that you were testing with the data you created. Hand the phone to someone with an empty account and watch where they stop. The place they stop is the thing to fix, and it is rarely the thing you were polishing.",
      ),
    ],
  },
  {
    slug: "planning-an-app-before-you-build-it",
    title: "Planning an app on one page, before you build anything",
    seoTitle: "How to Plan an App Before Building: A One-Page Method",
    seoDescription:
      "Most abandoned apps were never planned, just started. One page — problem, users, the smallest useful version, the data, and what is out of scope — prevents the month of rebuilding.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Plan on one page: who has the problem, what they do now instead, the smallest version that helps, what data it must store, and what you are deliberately not building. If you cannot fill that page, the app is not ready to build and no prompt will fix that.",
    excerpt:
      "One page, five questions, filled in before the first prompt. The difference between a project that ships and one that becomes a folder of half-built screens.",
    learningObjectives: [
      "Write a problem statement specific enough to test",
      "Define the smallest version that is genuinely useful",
      "List the data and rules a first version actually needs",
      "Name what is deliberately out of scope",
    ],
    series: SERIES,
    order: 1108,
    author: AUTHOR,
    cover: "/images/blog/checklist-notebook-pen.jpg",
    coverAlt: "A notebook with a handwritten checklist beside a pen on a desk.",
    body: [
      p(
        "The projects that get abandoned are rarely abandoned because the coding was too hard. They are abandoned because the person kept discovering what the app needed while building it, so the shape kept moving and nothing ever reached a state worth showing anyone.",
      ),
      p(
        "One page of planning prevents most of that. It takes an hour, and it is the hour that decides whether the next month produces something.",
      ),
      h2("The five questions"),
      table(
        ["Question", "What a bad answer looks like"],
        [
          ["Who has the problem?", "Everyone. Businesses. Students."],
          ["What do they do today instead?", "Nothing. They cope."],
          ["What is the smallest version that helps?", "Full platform with logins and payments"],
          ["What must it store?", "Whatever is needed"],
          ["What are you not building?", "Silence"],
        ],
        "Every one of these answers is a decision deferred to later, which is where they become expensive.",
      ),
      h2("Who, specifically"),
      p(
        "A useful answer names a person you could find. 'Parents of primary school children in Port Harcourt who pay lesson fees in cash' is a group you could go and speak to. 'Everyone' is not, which means you cannot check whether you got it right.",
      ),
      p(
        "Narrow is not a limitation, it is a test. A version built for one specific group is easy to evaluate: ask three of them to use it. A version built for everyone has no way to fail informatively.",
      ),
      h2("What they do now"),
      p(
        "If the honest answer is that they use a notebook, a WhatsApp group or nothing at all, write that down. A new app does not compete with the ideal; it competes with the notebook. If your version is not clearly less annoying than the notebook, it will not be used, however good it looks.",
      ),
      p(
        "This question also tells you what to keep familiar. If people already track orders in a numbered list, a numbered list is the interface they will understand on day one.",
      ),
      h2("The smallest version that helps"),
      p(
        "Not the smallest version that runs. The smallest version that would make one person stop using the notebook. That is a higher bar and a much clearer target.",
      ),
      p(
        "For a booking app, the smallest useful version may be a single page that lists available slots and records a name against one, with the owner able to see the list. No accounts, no payments, no reminders. If that already beats the notebook, everything else is an improvement on something that works.",
      ),
      fig(
        "/images/blog/checklist-notebook-pen.jpg",
        "A handwritten checklist in a notebook with several items already ticked.",
        "The plan is one page. If it needs two, the scope is already too large.",
      ),
      h2("What it must store"),
      p(
        "List the things, not the fields. Things, then notes about how they relate. A booking relates to a person and a time. A payment relates to a booking. Getting this list right before building saves you from the most expensive kind of change, which is discovering that two things need a relationship you did not model.",
      ),
      p(
        "Then write the rules: what is not allowed. Two bookings cannot take the same slot. A person cannot cancel inside two hours. Only the owner sees the full list. Rules written here become the checks you ask for later, and they are also the security decisions.",
      ),
      h2("What you are not building"),
      p(
        "This is the most valuable line on the page and the one people leave blank. Write it explicitly: no payments yet, no mobile app, no notifications, one language, one currency. Out of scope is a decision, and an unwritten decision gets made accidentally by whatever you type next.",
      ),
      h2("When the plan changes"),
      p(
        "It will, and that is fine. The point is not to predict the final app, it is to know what you are changing from. When someone asks for a feature during the build, you check it against the page: does this belong in the smallest version, or does it wait? Having a version to consult turns a negotiation into a decision.",
      ),
      h2("If this went wrong"),
      p(
        "If you cannot fill in the page, that is a finding rather than a failure. It usually means you have an idea about a category rather than a specific problem. Go and ask three people in the group what they do today and what annoys them about it. The page tends to fill itself in afterwards, and often not with the app you started with.",
      ),
    ],
  },
  {
    slug: "before-you-publish-your-app",
    title: "Fourteen things to check before you publish an app",
    seoTitle: "App Launch Checklist: What to Check Before Going Live",
    seoDescription:
      "A launch checklist for a first app: what must work, what must never be exposed, what will break on a slow phone, and the three checks that catch most embarrassing mistakes.",
    category: "web-development",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "Before publishing, verify four groups: that the main actions work and data survives a refresh, that users can only reach their own data, that it is usable on a slow phone, and that you can recover if something breaks. A beautiful demo is not evidence of any of these.",
    excerpt:
      "What to verify before the link goes out. Grouped into functionality, security, usability and recovery, with the specific failures each check catches.",
    learningObjectives: [
      "Verify a first app against a checklist rather than an impression",
      "Identify the credential leaks common in AI-generated projects",
      "Test the app under the conditions real users have",
      "Plan a recovery path before launch rather than after an incident",
    ],
    series: SERIES,
    order: 1109,
    author: AUTHOR,
    cover: "/images/blog/deploy-pipeline-screen.jpg",
    coverAlt: "A laptop screen showing a deployment pipeline with completed stages.",
    body: [
      p(
        "Publishing is not the last step of building, it is the first time other people can find your mistakes. That is worth a couple of hours of checking, done deliberately, with a list, on the worst device you can find.",
      ),
      p(
        "The checklist below is for a first app, not a bank. It will not make an app secure. It will catch the failures that are common, embarrassing, and entirely preventable.",
      ),
      h2("Functionality"),
      ul([
        "Every main button does something visible when pressed.",
        "A save survives a refresh, and survives signing out and back in.",
        "Submitting the same form twice does not create two records.",
        "An empty list shows a next step rather than a blank area.",
        "A wrong input shows a specific message, not a generic one.",
      ]),
      p(
        "The double-submission check is the one people skip and the one users trigger by accident on a slow connection. If a double tap creates two orders, you have a refund problem rather than a bug.",
      ),
      h2("Data and security"),
      p(
        "This group matters more than all the others, and it is the group AI tools are most likely to get wrong, because a tool optimising for a working demo will often put the check in the browser instead of on the server.",
      ),
      ul([
        "A signed-in user cannot reach another user's records by changing an address in the browser.",
        "Every rule that matters is enforced where the data lives, not in the page.",
        "No private keys, admin passwords or service credentials appear in the code that ships to the browser.",
        "Deleted or hidden items are actually unreachable, not just invisible in the interface.",
        "You know what happens to the data if an account is deleted.",
      ]),
      p(
        "The third one has a specific test. Open your live site, view the page source, and search it for the words 'key', 'secret' and 'password'. Anything you find there is public, regardless of how hidden it looks in the interface.",
      ),
      fig(
        "/images/blog/verify-ai-claims.jpg",
        "A person holding a printed note beside a laptop, checking one against the other.",
        "Check the live site, not the preview. They can differ in exactly the configuration that matters.",
      ),
      h2("Usability under real conditions"),
      p(
        "Your app is used on a three-year-old Android phone, on a data connection, by someone holding it one-handed. Testing on a modern laptop over fast wifi tests a situation almost none of your users are in.",
      ),
      ul([
        "The layout works on a narrow screen without sideways scrolling.",
        "The main task can be completed with one thumb.",
        "It is usable before images have loaded.",
        "It says something useful when the connection drops.",
        "Text is readable in daylight, not only in a dim room.",
      ]),
      h2("Recovery"),
      p(
        "Something will go wrong on a day you are not watching. The only question is whether you can find out and undo it.",
      ),
      ul([
        "You have a saved version you can return to.",
        "You can see errors that happen to other people, not just to you.",
        "You know how to take the site down if you have to.",
        "You know where the data lives and how to export it.",
        "You have tested the recovery once, on a copy.",
      ]),
      p(
        "Untested recovery is a plan, not a capability. Restoring a backup you have never restored is the most common way a small outage becomes a permanent loss.",
      ),
      h2("The three checks worth doing twice"),
      p(
        "If you only do three things, do these. Log in as a second account and try to see the first account's data. Open the page source and look for anything secret. Turn off your data and see what the app tells you.",
      ),
      p(
        "Each takes about five minutes and each catches a category of failure that is otherwise invisible from the inside.",
      ),
      h2("If this went wrong"),
      p(
        "If you have already published and found a credential exposed, treat it as compromised rather than hidden: revoke it in the service that issued it, issue a new one, and publish again. Deleting the line is not enough, because it may already have been copied. If a user can see another user's data, take the feature down until the check is enforced on the server, not merely hidden in the page.",
      ),
    ],
  },
  {
    slug: "research-before-you-design",
    title: "You cannot design for users you have not spoken to",
    seoTitle: "Why User Research Beats Guesswork (Even With 5 People)",
    seoDescription:
      "Five conversations will teach you more than a month of guessing. How to run a short interview without leading the answers, what to write down, and how to turn it into decisions.",
    category: "graphic-ui-design",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Talk to five people who do the task you are designing for. Ask what they did last time and what annoyed them, not what they would want. Write down their words. Design decisions that quote a real person are easier to defend and much more likely to be right.",
    excerpt:
      "What to ask, what never to ask, and how five short conversations change a design more than any amount of staring at a blank canvas.",
    learningObjectives: [
      "Run a short user interview that produces usable evidence",
      "Avoid the questions that produce polite guesses instead of facts",
      "Turn notes into specific design decisions",
      "Know when research is genuinely unnecessary",
    ],
    series: SERIES,
    order: 1110,
    author: AUTHOR,
    cover: "/images/blog/asking-help.jpg",
    coverAlt: "Two people talking across a table with a laptop and notebook between them.",
    body: [
      p(
        "The most expensive sentence in design is 'I think users will want'. It sounds like a decision and it is a guess. The fix is unglamorous and takes an afternoon: speak to five people who actually do the thing.",
      ),
      p(
        "Five is not a statistical sample and it does not need to be. You are not measuring, you are looking for the problems you have not thought of. Those tend to appear in the first few conversations and repeat after that.",
      ),
      h2("Ask about the past, not the future"),
      p(
        "People are unreliable narrators of their own future behaviour and reliable reporters of their last week. So ask what happened, not what would happen.",
      ),
      table(
        ["Instead of", "Ask"],
        [
          ["Would you use an app that...?", "How did you handle this the last time it came up?"],
          ["What features would you want?", "What was the most annoying part of that?"],
          ["Do you like this design?", "Walk me through what you would do here."],
          ["Is this clear?", "What do you think this button does?"],
        ],
        "Every question on the left invites a polite guess. Every one on the right invites a fact.",
      ),
      p(
        "The trap with 'would you use this' is that people are kind. They will say yes to be encouraging, and you will build for a yes that was never a decision.",
      ),
      h2("Watch the hands"),
      p(
        "If you can, watch someone do the task rather than describe it. Where they hesitate, what they write on paper first, what they check twice: those are the real requirements. A person describing their process leaves out the workarounds because those feel like normal life to them.",
      ),
      fig(
        "/images/blog/asking-help.jpg",
        "Two people at a table, one explaining a process while the other takes notes.",
        "The useful data is in the workarounds people have stopped noticing.",
      ),
      h2("Write down their words"),
      p(
        "Not your interpretation of their words. Their sentences. 'I write it in a book and hope I remember' is evidence. 'User needs a better tracking system' is your conclusion, and conclusions this early are hard to argue with because nobody can check them.",
      ),
      p(
        "Good notes look like this: what they did, in order; what they said about it; what they reached for instead. Three conversations give you a page, and that page is more design guidance than most first projects ever get.",
      ),
      h2("Turning notes into decisions"),
      p(
        "Read the notes back and look for repetition. If three of five people mention checking the same thing twice, the interface should show that thing clearly rather than making them check. If everyone keeps a paper copy, digital is not replacing the paper yet and the app should probably print or export.",
      ),
      p(
        "Write each decision with the evidence beside it. 'Show the total on every screen — three of five people said they re-add it by hand.' A decision with a reason survives a disagreement. A decision without one becomes a matter of taste, and taste arguments are unwinnable.",
      ),
      h2("When you can skip this"),
      p(
        "If you are the user, building for yourself alone, you have a valid sample of one and you are allowed to design from your own irritation. Be honest about that, though, because it stops being valid the moment a second person uses it.",
      ),
      p(
        "Similarly, if the task is fully prescribed by a rule or a form that cannot change, research adds little. The requirement is already written down; your job is to follow it.",
      ),
      h2("If this went wrong"),
      p(
        "If everyone you asked said the app was a great idea and nobody has used it since, the conversations were encouraging rather than informative. That happens when you ask for opinions instead of asking what they did. Go back and ask two people to show you the last time they did the task, without offering your idea at all.",
      ),
    ],
  },
  {
    slug: "keep-a-working-version-with-git",
    title: "Keeping a working version you can go back to",
    seoTitle: "Git for Beginners: Save a Version You Can Return To",
    seoDescription:
      "You do not need to learn Git. You need three habits and four commands so that a broken change is never permanent. A short, practical introduction for people building with AI.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Learn four things: check what changed, save a snapshot with a message, send it to a remote copy, and return to an earlier snapshot. Everything else in Git can wait until you need it. The point is that no mistake is permanent.",
    excerpt:
      "Four commands and three habits, enough to make every mistake reversible. No branching diagrams, no team workflow, nothing you will not use this month.",
    learningObjectives: [
      "Save a snapshot with a message that will still make sense later",
      "Inspect what changed before saving it",
      "Return to an earlier snapshot without losing your work",
      "Recognise the one situation where asking for help is faster",
    ],
    series: SERIES,
    order: 1111,
    author: AUTHOR,
    cover: "/images/blog/frontend-code-screen.jpg",
    coverAlt: "A code editor showing a project with several files open in tabs.",
    body: [
      p(
        "Version control has an unearned reputation for being complicated. Most of that reputation comes from team workflows: branches, reviews, merge conflicts. You are one person building something. You need a fraction of that, and the fraction is genuinely simple.",
      ),
      p(
        "The purpose of all of it is one sentence: no mistake should be permanent. If you can always return to yesterday's working version, you can experiment freely, and experimenting is how you learn.",
      ),
      h2("The four things worth learning first"),
      table(
        ["What you want", "The command", "When you use it"],
        [
          ["See what changed", "status and diff", "Before every save"],
          ["Save a snapshot", "add then commit", "Every time something works"],
          ["Copy it somewhere safe", "push", "End of each session"],
          ["Go back to a snapshot", "checkout or restore", "When a change made things worse"],
        ],
        "Four verbs. The rest of Git exists for situations you do not have yet.",
      ),
      h2("Save when it works, not when it is finished"),
      p(
        "Beginners save at the end. That is the habit that makes version control useless, because the end is exactly when you have the most unverified changes stacked on top of each other.",
      ),
      p(
        "Save when something works. A button that finally submits correctly is a snapshot worth keeping, even if the rest of the page is half-built. Later, when the layout change breaks the form, you can see precisely which files moved between the two states.",
      ),
      h2("Write messages for a stranger"),
      p(
        "The message is for the version of you who opens this in three weeks and cannot remember any of it. 'Fixed it' tells that person nothing. 'Form now saves to the database and shows a confirmation' tells them what the code was supposed to do.",
      ),
      ul([
        "Describe the change, not the effort: 'Add email validation to signup', not 'worked on signup'.",
        "One change per save. If you did three unrelated things, that is three saves.",
        "If you cannot describe it in one line, the change is too large to review later.",
      ]),
      fig(
        "/images/blog/frontend-code-screen.jpg",
        "A developer's code editor with a file tree on the left and several open files.",
        "Before you save, read the diff. It is the cheapest review you will ever do.",
      ),
      h2("Read the diff before you save"),
      p(
        "The habit that catches the most mistakes is looking at what changed before committing it. It takes thirty seconds and it surfaces two very expensive categories of problem: something you did not mean to change, and something you meant to change but forgot.",
      ),
      p(
        "It also catches secrets. A key pasted into a config file, then committed, is now in your history even if you delete it in the next commit. Reading the diff is how you notice before that happens.",
      ),
      h2("Push, so the copy is somewhere else"),
      p(
        "A snapshot on your own machine protects you from your own mistakes. It does not protect you from a lost laptop, a dead disk or a wiped folder. Sending the snapshots to a remote copy is what makes them durable.",
      ),
      p(
        "Do it at the end of each session rather than after every save. It is a small habit with an outsized payoff on the one day it matters.",
      ),
      h2("Going back without losing work"),
      p(
        "There are two different intentions and they need different actions. If you want to look at an old version and leave your current work alone, you are inspecting. If you want to discard the current mess and return to how things were, you are restoring. Confusing the two is where beginners lose an afternoon.",
      ),
      p(
        "Before you restore, save what you have. Even a broken state is worth a snapshot if you are about to throw it away, because you may want to look at why it broke.",
      ),
      h2("If this went wrong"),
      p(
        "If you have committed something you should not have, do not start deleting files. Almost everything in Git is recoverable while the repository still exists, and deleting things by hand is how people turn a fixable problem into a lost project. Ask for the specific situation, not for a general repair, and quote the exact message Git printed.",
      ),
    ],
  },
  {
    slug: "making-a-form-save-somewhere",
    title: "Making a form that actually saves somewhere",
    seoTitle: "Connect a Form to a Database: The Whole Chain Explained",
    seoDescription:
      "A form that looks right and stores nothing is the most common half-built feature. Follow the chain from field to table, including the three places it usually breaks.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "A saving form needs five links: a field with a name, a handler that collects the values, a request that carries them, a table that accepts them, and a read that shows they came back. Test each link separately; the one that fails tells you where the break is.",
    excerpt:
      "Five links in the chain from typing to saving. Where each one breaks, and how to test them one at a time instead of guessing.",
    learningObjectives: [
      "Trace a submitted form from field to stored record",
      "Test each link in the chain independently",
      "Diagnose the difference between a validation rejection and a permission rejection",
      "Handle the duplicate-submission problem",
    ],
    series: SERIES,
    order: 1112,
    author: AUTHOR,
    cover: "/images/blog/web-form.jpg",
    coverAlt: "A web form displayed in a browser on a laptop screen.",
    body: [
      p(
        "This is the moment a project stops being a picture of an app. A form that stores what the user typed, survives a refresh, and appears on another device is the difference between a design and a product.",
      ),
      p(
        "It is also where beginners get stuck for days, usually because they treat the whole chain as one thing. It is not one thing. It is five links, and a failure at any of them produces a similar-looking symptom: nothing happened.",
      ),
      h2("The chain"),
      table(
        ["Link", "What it does", "How a break looks"],
        [
          ["The field", "Carries a value with a name", "The value arrives empty"],
          ["The handler", "Runs when the form is submitted", "The page reloads and nothing else"],
          ["The request", "Sends the values to the backend", "Nothing appears in the network tab"],
          [
            "The table",
            "Accepts and validates the record",
            "A request appears and returns an error",
          ],
          ["The read", "Fetches stored records back", "Saved, but the list stays empty"],
        ],
        "Five links. The symptom points at one of them; guessing points at none.",
      ),
      h2("Link one: the field has a name"),
      p(
        "A text input without a name carries no identity. The user types into it and the browser has nothing to send. This is the single most common cause of 'the form submits but the name is empty', and it is invisible in the design.",
      ),
      p(
        "Check by looking at what the request actually carried, not by looking at the field. The values are in the request, and if the field name is missing, the key will be missing too.",
      ),
      h2("Link two: the handler runs"),
      p(
        "A form's default behaviour is to navigate. If nothing stops it, the page reloads, all state is lost, and it looks like nothing happened. You will see the page flash and the fields empty, which reads as a failure but is actually a missing instruction.",
      ),
      p(
        "This is worth knowing because it teaches a general lesson: confirm that your code ran before you conclude that your code was wrong. A single log line at the top of the handler answers it instantly.",
      ),
      h2("Link three: the request leaves"),
      p(
        "Open the network tab and submit. If nothing appears, the request was never made, and the problem is in the page. If something appears with an error status, the request left and was refused, and the problem is on the other side.",
      ),
      p(
        "That one observation splits the whole chain in half. It is the most efficient diagnostic step available and the one beginners skip most often.",
      ),
      fig(
        "/images/blog/web-form.jpg",
        "A form on a laptop screen with empty fields ready for input.",
        "Submit the form with the network tab open. One glance tells you which half of the chain to investigate.",
      ),
      h2("Link four: the table accepts it"),
      p(
        "An error here is usually one of three things, and the message says which. A required field was missing or empty. A type was wrong, such as text sent to a numeric column. Or a permission rule refused the write.",
      ),
      p(
        "The third one deserves attention, because it is the one that looks like a bug and is actually a security feature working. If your table has a rule saying a row can only be created by a signed-in user, an anonymous submission will be refused, correctly. The fix is to sign in, not to relax the rule.",
      ),
      h2("Link five: you can read it back"),
      p(
        "Saving without reading back is not verification. The record can be written to a table nobody queries, or filtered out by a rule, or written and then silently discarded by a transaction.",
      ),
      p(
        "The test that catches all of this is to refresh the page and see the item in a list. If it appears after refresh but not before, your read is missing. If it disappears after refresh, it was never stored, only displayed.",
      ),
      h2("The duplicate problem"),
      p(
        "On a slow connection, a user taps submit twice because nothing appeared to happen. If both taps create records, you have a data problem, not a display problem, and it will appear in production rather than in testing.",
      ),
      p(
        "Two fixes, and you want both: disable the button while the request is in flight so the second tap does nothing, and make the operation safe to repeat so a duplicate submission cannot create a duplicate record. The interface fix covers honest users; the data fix covers everything else.",
      ),
      h2("If this went wrong"),
      p(
        "If the form saves for you and not for anyone else, the difference is almost always authentication or permissions rather than code. Check what is different about your session: you are probably signed in, and they are not. If the record saves and then vanishes, suspect that the read is filtered by a rule that does not match the row you wrote, and check both the write rule and the read rule against the same record.",
      ),
    ],
  },
  {
    slug: "the-four-states-every-screen-needs",
    title: "The four states every screen needs and nobody designs",
    seoTitle: "Empty, Loading, Error and Success States: Why They Matter",
    seoDescription:
      "You designed the screen where everything worked. Your users mostly see the other four. How to design empty, loading, error and success states that behave like a working product.",
    category: "graphic-ui-design",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Every data-driven screen has five states: content, empty, loading, error and success. You build the first and ship the rest as accidents. Design all five deliberately, because the last four are what users see when something is slow, new or broken.",
    excerpt:
      "The state you design is the one users see least. A practical look at empty, loading, error and success, including what each must say to be useful.",
    learningObjectives: [
      "Identify the five states of any data-driven screen",
      "Write an empty state that offers a next step",
      "Distinguish useful progress from fake progress",
      "Explain why an error message must contain an action",
    ],
    series: SERIES,
    order: 1113,
    author: AUTHOR,
    cover: "/images/blog/phone-and-desktop-layout.jpg",
    coverAlt: "A phone and a laptop side by side showing the same page at different sizes.",
    body: [
      p(
        "The screen you design first is the one where the data loaded, the user is signed in, and everything worked. It is also the screen a real user sees least, because on their first visit there is no data, on a slow connection there is no content yet, and on a bad day there is an error.",
      ),
      p(
        "The gap between the designed screen and the shipped one is where an app feels broken. Five states, not one, and the other four take about twenty minutes each.",
      ),
      h2("State one: content, the one you already designed"),
      p(
        "Worth naming only because it sets the standard the others are judged against. If this state is the only one with thought in it, the app's quality is decided by whichever state the user happens to land in.",
      ),
      h2("State two: empty"),
      p(
        "There are two kinds of empty and they need different words. A new account has nothing yet, which is normal and deserves encouragement. A search has no results, which is a different message entirely.",
      ),
      p(
        "'No items' covers neither. The new user needs to know this is expected and what to do first. The searching user needs to know the search ran and found nothing, and how to widen it.",
      ),
      table(
        ["Situation", "A message that helps"],
        [
          ["Nothing created yet", "No projects yet. Create your first to get started."],
          ["Search found nothing", "No matches for that word. Try a shorter search."],
          ["Filtered to nothing", "No items match these filters. Clear them to see all."],
          ["Not permitted", "You do not have access to this. Ask an admin for permission."],
        ],
        "Four kinds of nothing. Each one needs a different next step, so one generic message cannot serve all four.",
      ),
      h2("State three: loading"),
      p(
        "Loading exists to answer one question: is this working, or has it frozen? Everything else is decoration. A spinner answers it; a skeleton that matches the eventual layout answers it better, because the page does not jump when the content arrives.",
      ),
      p(
        "What loading must not do is lie. A progress bar that fills on a timer regardless of actual progress teaches users to distrust every progress bar you show them. If you do not know how long something will take, show indeterminate activity rather than an invented percentage.",
      ),
      p(
        "Loading also needs an ending. If the request never resolves, the spinner is permanent and the user has no way out. Every loading state needs a timeout that turns into an error state.",
      ),
      fig(
        "/images/blog/phone-and-desktop-layout.jpg",
        "The same interface shown on a phone and a laptop screen.",
        "States have to work at every size. An empty state designed on a wide screen often breaks on a phone.",
      ),
      h2("State four: error"),
      p(
        "An error message has one job: tell the person what happened and what they can do. Most fail at the second half, which turns a recoverable problem into a dead end.",
      ),
      ul([
        "Say what failed, in the user's terms: 'We could not load your orders.'",
        "Say whether it is their fault or not, because those need different reactions.",
        "Offer the action: retry, go back, contact support, sign in again.",
        "Never show a raw technical message alone. A stack trace is for your logs.",
        "Never blame the person. 'Invalid user' is an insult dressed as a status.",
      ]),
      p(
        "There is a distinction worth preserving: a validation error means the person can fix it themselves, and the message must say how. A system error means they cannot, and the message must offer an alternative and a way to tell you.",
      ),
      h2("State five: success"),
      p(
        "The most neglected. A save that produces no visible change leaves the user unsure, so they press the button again. That is how duplicate records get created by people who did nothing wrong.",
      ),
      p(
        "Success needs to confirm and, where relevant, say what happens next. 'Changes saved' is adequate for a settings page. 'Order placed, arriving Tuesday' is what a checkout needs.",
      ),
      h2("The test that finds all of them"),
      p(
        "Use your own app for ten minutes with the network throttled to slow, on a device with an empty account. Every place you feel uncertain is a missing state. That feeling is exactly what your users will experience, and it is fixable in an afternoon.",
      ),
      h2("If this went wrong"),
      p(
        "If users keep submitting forms twice, the cause is usually a success state that is too quiet rather than a discipline problem. If a screen sometimes renders nothing at all with no message, there is no empty state, only a conditional that returns nothing. If an error screen offers no button, add one before you do anything else; a dead end costs more trust than the original failure.",
      ),
    ],
  },
  {
    slug: "spacing-and-alignment-basics",
    title: "Why your layout looks wrong, and the spacing fix",
    seoTitle: "Spacing and Alignment: The Fastest Layout Improvement",
    seoDescription:
      "Most layouts that feel off are not badly designed, they are inconsistently spaced. One spacing scale and one alignment rule fix more than any new font or colour.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Pick a spacing scale, use only values from it, and make related things closer than unrelated things. Most of the visual improvement in a beginner's layout comes from those two decisions, before any change of colour or typeface.",
    excerpt:
      "Two rules that fix most amateur-looking layouts: a fixed spacing scale, and distance that encodes relationship. No new tools required.",
    learningObjectives: [
      "Apply a spacing scale consistently across a page",
      "Use distance to express which elements belong together",
      "Align elements to a small number of edges",
      "Recognise the spacing mistakes that read as carelessness",
    ],
    series: SERIES,
    order: 1114,
    author: AUTHOR,
    cover: "/images/blog/designer-colour-swatches.jpg",
    coverAlt: "A designer's desk with printed layout references and colour samples.",
    body: [
      p(
        "A layout that feels wrong usually is not suffering from a bad idea. It is suffering from forty small inconsistencies that the viewer cannot name but can feel. The gaps are 14, 18, 20 and 22 pixels because each was nudged by eye at a different moment.",
      ),
      p("The fix is not more design talent. It is a rule that removes the decision."),
      h2("Pick a scale and never leave it"),
      p(
        "Choose a small set of spacing values and use only those. Four, eight, twelve, sixteen, twenty-four, thirty-two, forty-eight works well. The specific numbers matter less than the commitment: when you need a gap, you pick from the list rather than dragging until it looks right.",
      ),
      p(
        "Two things happen immediately. The page becomes consistent, because every gap comes from the same vocabulary. And it becomes easier to build, because you stop making the same judgement call forty times.",
      ),
      table(
        ["Relationship", "Typical gap", "Example"],
        [
          ["Label and its field", "4 to 8", "Tighter than anything else on the page"],
          ["Items in a list", "12 to 16", "Consistent rhythm down the page"],
          ["Between sections", "32 to 48", "Clearly larger than inside a section"],
          ["Page margins", "16 on phone, 24+ on desktop", "Never zero on small screens"],
        ],
        "A working set. The important part is that each relationship always gets the same value.",
      ),
      h2("Distance means relationship"),
      p(
        "This is the principle that does the most work and is the least understood. Things that are close together are read as belonging together. Things that are far apart are read as separate. The viewer does this instantly, without deciding to.",
      ),
      p(
        "So when a heading sits equidistant between the section above and the text below, it belongs to neither and the page reads as a list of unrelated blocks. Move it closer to its own content and the structure appears with no other change.",
      ),
      fig(
        "/images/blog/designer-colour-swatches.jpg",
        "Printed design references and colour samples arranged on a desk.",
        "Spacing before decoration. Most layouts improve more from consistent gaps than from a new palette.",
      ),
      h2("Align to few edges"),
      p(
        "Every element should align to something. Left edges of text, the top of a card, the centre of a column: pick a small number of alignment lines and hold them.",
      ),
      p(
        "The common failure is a mixture. A heading centred, the paragraph left-aligned, the button centred, and a card offset by a few pixels because it was positioned rather than placed. Each choice is defensible alone; together they read as untidy.",
      ),
      p(
        "Centre alignment is not wrong, but it is harder to hold: the ragged left edge of centred paragraphs makes reading slower, which is why long text is nearly always left-aligned in left-to-right languages.",
      ),
      h2("Whitespace is not wasted space"),
      p(
        "Beginners compress, because empty space feels like unfinished work. The result is dense, tiring and harder to scan. Space is what makes grouping visible, and grouping is how a page becomes readable.",
      ),
      p(
        "The opposite failure is equally real: a landing page with so much air that every element floats alone. The test is whether the density suits the task. A dashboard wants density; a signup screen wants room.",
      ),
      h2("The ten-minute fix"),
      ul([
        "Replace every arbitrary gap with a value from one scale.",
        "Check that each heading is closer to its own content than to the section above.",
        "Count the alignment lines on the page. If it is more than three, reduce them.",
        "Look at the narrowest screen, where inconsistency is most visible.",
        "Squint. The groupings should still be obvious when the text is unreadable.",
      ]),
      h2("If this went wrong"),
      p(
        "If the page still feels off after the spacing is consistent, the problem is probably hierarchy rather than layout: too many elements are the same size and weight, so nothing leads. That is a separate fix, and it is about what should be noticed first rather than where things sit.",
      ),
    ],
  },
  {
    slug: "the-part-of-the-app-users-never-see",
    title: "The part of the app users never see",
    seoTitle: "What a Backend Does: Rules, Permissions, and Why It Is Not Optional",
    seoDescription:
      "The backend is where the rules live. If a check runs in the page instead of on the server, it is a suggestion rather than a restriction. What belongs there, and how to tell.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "The backend is the code that runs where the data lives. It exists because the browser belongs to the user, who can change it. Any rule enforced in the page can be removed by whoever is looking at the page, so permissions, validation and calculations all belong on the server.",
    excerpt:
      "Why the browser cannot be trusted with a rule, what belongs on the server, and how to tell whether your AI put a permission check in the wrong place.",
    learningObjectives: [
      "Explain why a check in the browser is not a restriction",
      "Name the four kinds of work that belong on the server",
      "Recognise the common shape of a misplaced permission check",
      "Test whether a rule is enforced where the data lives",
    ],
    series: "Companion articles",
    order: 1115,
    author: AUTHOR,
    cover: "/images/blog/sql-query-screen.jpg",
    coverAlt: "A laptop screen showing a database query editor with a results table.",
    body: [
      p(
        "The frontend is the part you can see. The backend is the part that decides. Beginners often treat the second as an implementation detail, the place where the database happens to sit. It is better understood as the place where anything that must be true actually gets enforced.",
      ),
      h2("Why it has to be separate"),
      p(
        "The browser belongs to the user. Your page is a set of instructions your app sends to a machine you do not control, running code the owner can pause, edit, replay or replace. That is not a criticism of browsers; it is what a browser is.",
      ),
      p(
        "The consequence is blunt. A rule written in the page is a request the person can decline. Anything that must be true whether or not the person cooperates has to live somewhere they cannot reach.",
      ),
      p(
        "The server is not magic either, but it is yours. Requests arrive from anyone, so the server has to check who is asking and what they may do, every time, without assuming the page already checked.",
      ),
      h2("The four things that belong there"),
      table(
        ["Work", "Why it cannot live in the page"],
        [
          ["Permissions", "The page can hide a button; it cannot stop the request"],
          ["Validation", "A hidden form field is still submitted and editable"],
          [
            "Calculations that matter",
            "A total computed in the page can be altered before sending",
          ],
          ["Secrets", "Anything in the page has been published to every visitor"],
        ],
        "All four share one property: they must hold even when the user is not cooperating.",
      ),
      h2("The misplaced check, in its usual form"),
      p(
        "An AI tool building for a demo will often produce something like: fetch the user, compare their role, and if they are not an admin, hide the delete button. Then the delete request goes to an endpoint that deletes whatever it is given.",
      ),
      p(
        "The demo looks right. Logged in as staff, no delete button. Logged in as an admin, the button appears. That reads as a working permission system and it is not one, because the request can be sent without the button.",
      ),
      p(
        "This is the single most common security failure in AI-generated projects, and it is invisible from the interface. The fix is not to hide the button more thoroughly; it is to check the role on the server, on every request, from the identity the server can verify.",
      ),
      fig(
        "/images/blog/sql-query-screen.jpg",
        "A database query tool showing a SELECT statement and its result rows.",
        "The endpoint that reads the data is the place to ask who is allowed to read it.",
      ),
      h2("How to tell where a check runs"),
      p(
        "Read the code and ask one question: at the moment the data is touched, is the caller's identity checked? If the answer is only 'the button was not shown', the check is in the wrong place.",
      ),
      p(
        "There is a practical test too. Find the request the button would send, and send it yourself as an account that should not be allowed. If it works, the rule was decoration. Doing this to your own app once teaches more than a page of explanation.",
      ),
      h2("You do not have to write it"),
      p(
        "This is where a managed backend earns its keep. Services that host the database and the authentication together let you write the rule once, next to the data, in a form the service enforces for every request. You are not maintaining a server; you are stating a rule in the place that cannot skip it.",
      ),
      p(
        "A rule of that kind reads like a sentence: a row belongs to a user, so a user may read rows where the owner is themselves. Learn to state your rules that way and the implementation becomes much less mysterious.",
      ),
      h2("If this went wrong"),
      p(
        "If two users can see each other's data, stop and fix it before anything else; that is a trust problem, not a bug. If the fix is to hide interface elements, it is not a fix. Re-test by signing in as the wrong user and attempting the request directly. If the app still needs to show different things to different roles, that is presentation and it belongs in the page as well, but the page version is convenience, never the restriction.",
      ),
    ],
  },
  {
    slug: "modelling-data-before-you-build",
    title: "The things, the fields and the rules",
    seoTitle: "Data Modelling for Beginners: Things, Fields and Relationships",
    seoDescription:
      "Most expensive rebuilds came from a data model that was never thought about. How to list your things, give them the right fields, and write the rules down before the database exists.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "List the things your app keeps (people, bookings, payments). For each, list only the fields one record needs. Then write how the things relate: a booking belongs to a person and a slot. Get that on paper first, because changing it later means migrating real data.",
    excerpt:
      "Things, fields, relationships and rules — the four decisions that are cheap on paper and expensive in a database. Written for a first project, not an exam.",
    learningObjectives: [
      "Identify the things an app must store",
      "Separate a thing's own fields from another thing's",
      "Describe relationships in both directions",
      "Write constraints that make bad data impossible",
    ],
    series: "Companion articles",
    order: 1116,
    author: AUTHOR,
    cover: "/images/blog/spreadsheet-grid.jpg",
    coverAlt: "A laptop screen showing a simple spreadsheet with names, items and amounts.",
    body: [
      p(
        "Of everything in this series, the data model is the decision most likely to cost you a rebuild. Not because it is difficult, but because it is cheap to skip and expensive to change once there are real rows in it.",
      ),
      p(
        "The good news is that you can do most of the work on paper, in about twenty minutes, with no technical vocabulary.",
      ),
      h2("Start with the things, not the screens"),
      p(
        "Screens change constantly. Things change rarely. A booking screen might become three screens over a month, but a booking is still a booking. So list the things your app keeps, and ignore the pages for now.",
      ),
      p(
        "Most small apps have between two and five. A lesson-booking app has students, lessons and bookings. A shop has products, orders and customers. If you find yourself with fifteen, you are probably listing screens or features rather than things.",
      ),
      h2("Then the fields a single record needs"),
      p(
        "For each thing, ask what one record must know to be useful on its own. A student has a name and a phone number. A booking has a time and a status.",
      ),
      p(
        "Then the discipline that prevents most bad models: a thing does not hold another thing's fields. A booking does not store the student's name, because the name already lives on the student and would then need updating in two places, which is how records disagree with each other.",
      ),
      p(
        "The exception is real and worth knowing. Sometimes you deliberately copy a value because it must not change later: the price on an order should record what the customer was actually charged, even if the product price changes tomorrow. Copying is a decision with a reason, not an accident.",
      ),
      fig(
        "/images/blog/spreadsheet-grid.jpg",
        "A spreadsheet grid showing rows of names and amounts with a total at the bottom.",
        "A spreadsheet is a fine place to sketch a data model. Columns are fields, rows are records.",
      ),
      h2("Relationships, said in both directions"),
      p(
        "Every relationship has two sentences and beginners usually write only one. A booking belongs to one student. A student has many bookings. Write both, because the second tells you what a student's screen will need to show, and the first tells you what a booking must store.",
      ),
      table(
        ["One side", "Other side", "What it means in practice"],
        [
          [
            "A booking has one student",
            "A student has many bookings",
            "Booking stores the student's identifier",
          ],
          [
            "An order has many items",
            "An item belongs to one order",
            "Each item stores which order it is on",
          ],
          ["A teacher has many lessons", "A lesson has one teacher", "Lesson stores the teacher"],
          [
            "A product has many categories",
            "A category has many products",
            "The last one needs a third table",
          ],
        ],
        "The fourth row is the one that catches people out. Many-to-many cannot be stored in a single field.",
      ),
      h2("The rules are the valuable part"),
      p(
        "A list of fields is a description. The rules are what make it a system, and they are the things you will later ask to be enforced.",
      ),
      ul([
        "Two bookings must not occupy the same slot at the same time.",
        "A booking cannot be cancelled within two hours of its start.",
        "A payment must be attached to a booking that exists.",
        "A student's phone number must be present and look like a phone number.",
        "A record cannot be deleted while something else refers to it.",
      ]),
      p(
        "Write these as sentences first, exactly as you would say them to a person. Each one later becomes a check in a specific place: some belong in the database as constraints, some in server validation, some as both.",
      ),
      p(
        "The first rule on that list is worth pausing on. 'Two bookings must not overlap' is not the same as 'check before inserting', because two people can check simultaneously and both find the slot free. The rule has to be enforced in a way that cannot be true twice at once, which is exactly the kind of detail that separates a demo from a booking system.",
      ),
      h2("When you should not model at all"),
      p(
        "If you are still deciding whether anyone wants the app, do not model it. Build the version with a single table and see whether people use it. A data model is worth the thought when the shape of the data is settled; before that it is speculation in a rigid format.",
      ),
      h2("If this went wrong"),
      p(
        "If you already have real rows and the model is wrong, do not delete them. Add the new field, copy the values across with a query, check that the copy is right, and only then remove the old field. Deleting first and rebuilding after is how people lose the only data they had. If two tables now disagree about the same fact, decide which one is the authority and make the other derive from it.",
      ),
    ],
  },
  {
    slug: "accounts-and-what-they-are-allowed-to-do",
    title: "Accounts, and what each one is allowed to do",
    seoTitle: "Authentication vs Authorization: Logins and Permissions Explained",
    seoDescription:
      "Logging someone in and deciding what they may do are two different problems. Why the second is harder, where it goes wrong, and the test that proves your app enforces it.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Logging in answers who you are. Permissions answer what you may do. The first is a solved problem you should not build yourself; the second is specific to your app and is where access-control failures happen. Enforce it where the data lives.",
    excerpt:
      "Two problems that look like one. Why you should never build a login system, why permissions are still yours to design, and how to prove they hold under a request you send yourself.",
    learningObjectives: [
      "Separate identification from authorisation",
      "Write permission rules as sentences about data",
      "Recognise the role-check that only hides a button",
      "Test permissions by sending a request the interface would not",
    ],
    series: "Companion articles",
    order: 1117,
    author: AUTHOR,
    cover: "/images/blog/lock-screen.jpg",
    coverAlt: "A laptop displaying a lock screen with a password field.",
    body: [
      p(
        "There are two questions in this area and they get conflated constantly, which is why so much advice about it is unhelpful.",
      ),
      p(
        "The first is: who is this? The second is: what may they do? The first is a well-solved problem with libraries and managed services behind it. The second is entirely specific to your app, and it is where the failures happen.",
      ),
      h2("Do not build the first one"),
      p(
        "Password storage, session handling, reset flows, email verification, rate limiting on login attempts: each is a small project, and getting any of them subtly wrong is a real security incident rather than a bug.",
      ),
      p(
        "There is no prize for writing your own. Use a service or a well-used library, and spend the time you save on the second question, which nobody can answer for you.",
      ),
      h2("Roles are where the thinking goes"),
      p(
        "Start from what people may do, not from what they are called. 'Admin', 'staff' and 'customer' are labels; the rules are the substance. When the label becomes the rule, you end up with an 'admin' who can do everything because nobody wrote down what everything was.",
      ),
      table(
        ["Sentence about data", "What it becomes"],
        [
          ["A person may read their own bookings", "A rule on the bookings table"],
          [
            "A staff member may read all bookings for their school",
            "A rule that joins to the school",
          ],
          ["Only an owner may delete a school", "A rule checked on delete, not on the button"],
          [
            "Anyone may read published lessons",
            "A public read rule, explicit rather than implicit",
          ],
        ],
        "Written as sentences, these can be checked by someone who does not read code. That is the point.",
      ),
      h2("The three failures to expect"),
      p(
        "The first is a check that only hides interface. The button is gone, the request is not guarded. This is the most common and the most serious.",
      ),
      p(
        "The second is a check against the wrong identity. The server asks 'is this a valid session' and stops there, without asking whether this particular session may read this particular record. Any signed-in user can then read everything, which is one account away from a data breach.",
      ),
      p(
        "The third is a check that trusts the request. The page sends the user's identifier along with the request, and the server believes it. Anyone can send a different identifier. The server must derive identity from the session it issued, never from a value the client supplied.",
      ),
      h2("Testing that it actually holds"),
      p(
        "Create two accounts. Sign in as the first, note the address of a record that belongs to it, then sign in as the second and request that address directly. If you see the first account's data, the app leaks, regardless of what the interface showed.",
      ),
      fig(
        "/images/blog/lock-screen.jpg",
        "A laptop showing a password prompt on a lock screen.",
        "Signing in is the easy half. Deciding what the signed-in person may reach is the part that has to be designed.",
      ),
      p(
        "Then repeat it for each kind of thing you store: the records, the files, the exports. Each is a separate door and each needs its own lock, because a permission on the record does not automatically protect a file attached to it.",
      ),
      h2("Convenience is a separate layer"),
      p(
        "Showing different interfaces to different roles is good design. A staff member should not see an admin menu. Just do not mistake that for security, and do not skip the server check because the menu is already conditional.",
      ),
      p(
        "Think of it as two systems that happen to agree: the interface decides what is worth offering, the server decides what is allowed. When they disagree, the server is right, and a user who gets an error after clicking something they were shown is reporting a design bug, not a security hole.",
      ),
      h2("If this went wrong"),
      p(
        "If you suspect users can reach data that is not theirs, take the feature down first and investigate second. A worked exploit is not something to leave running while you read documentation. Then add the rule where the data lives, re-run the two-account test, and check the logs for whether anyone already found it.",
      ),
    ],
  },
  {
    slug: "how-to-tell-it-still-works",
    title: "How to tell it still works after you changed it",
    seoTitle: "Testing Your App: The Checks That Catch Regressions",
    seoDescription:
      "Every change can break something you were not looking at. A small, honest set of tests — one function, one flow, one permission check — that keeps a project from quietly rotting.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Test three things and stop: the function that does your arithmetic, the flow a user completes to get value, and the rule that stops one user reaching another's data. Those catch most regressions, and all three can be written in an afternoon.",
    excerpt:
      "A starting test suite small enough that you will actually keep it running. What to test, what to skip, and why a red test is not an inconvenience.",
    learningObjectives: [
      "Choose the three highest-value tests for a first project",
      "Distinguish a unit test from an end-to-end test by what it can catch",
      "Reproduce a bug in a test before fixing it",
      "Decide when a test suite has become a burden",
    ],
    series: "Companion articles",
    order: 1118,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "A monitor showing a grid of data panels and status indicators.",
    body: [
      p(
        "You changed one thing. It was a small change and you checked it. Two days later someone reports that the button next to it stopped working, and you have no idea when that happened, because you only ever check the thing you just touched.",
      ),
      p(
        "That is the whole reason tests exist. Not to prove your code is good, but to tell you when a change broke something you were not looking at.",
      ),
      h2("Three tests, chosen for what they catch"),
      p(
        "A first project does not need a suite. It needs three tests, and they should be the three whose failure would matter most.",
      ),
      table(
        ["Test", "What it catches", "Cost to write"],
        [
          ["The calculation", "Wrong totals, rounding, currency errors", "Twenty minutes"],
          ["The main flow", "A form that stopped saving, a page that stopped loading", "An hour"],
          ["The permission rule", "One user reaching another's data", "Half an hour"],
        ],
        "Three tests. The third is the one almost nobody writes and the only one that is a security control.",
      ),
      h2("The calculation"),
      p(
        "Whatever your app computes, it computes something: a total, a duration, a fee, a remaining balance. This is the easiest thing to test and the most damaging to get wrong, because arithmetic errors look like normal numbers.",
      ),
      p(
        "Test it with the cases that break arithmetic: zero, a very large number, a negative, a value with more decimal places than you expect. Currency is worth a specific look, since floating-point arithmetic turns some sums into values that are off by a fraction nobody notices until an accountant does.",
      ),
      h2("The main flow"),
      p(
        "One test that behaves like a user: open the page, fill the form, submit, and confirm the record appears. It is slower to write than a unit test and it catches a completely different class of problem, because it exercises the wiring between the parts rather than the parts themselves.",
      ),
      p(
        "This is the test that tells you a change broke the submit button, which is exactly the failure that reached production in the story above.",
      ),
      fig(
        "/images/blog/deploy-pipeline-screen.jpg",
        "A deployment pipeline display showing stages marked as passed.",
        "A test that runs on every save only helps if it is fast enough that you leave it on.",
      ),
      h2("The permission rule"),
      p(
        "This one is not really a test of your code; it is evidence about your security. Create two accounts, sign in as the first, and assert that the second cannot read the first's record. If that assertion ever passes by accident, you want to know immediately and loudly.",
      ),
      p(
        "Write it as a positive and a negative: the owner can see it, and the other account cannot. Half-written permission tests only ever assert the allowed case, which stays green even when the restriction disappears.",
      ),
      h2("Reproduce before you fix"),
      p(
        "When a bug arrives, the first move is a test that fails for the reason the bug fails. Then fix it, and watch the test pass. The test is now the evidence that the fix worked, and the guard against it returning.",
      ),
      p(
        "Skipping this step is why the same bug reappears three weeks later. Fixing without a reproducing test means nobody knows what the fix actually addressed.",
      ),
      h2("When tests become a burden"),
      p(
        "They can. A suite that takes twenty minutes to run stops being run. Tests that assert the exact wording of every paragraph break whenever anyone edits a comma, and people learn to update the test rather than read it.",
      ),
      p(
        "The corrective is not fewer tests but better-chosen ones: assert behaviour that matters, not incidental detail. If a test has to change every time the design changes, it is testing the design.",
      ),
      h2("If this went wrong"),
      p(
        "If a test fails and you cannot tell whether the code or the test is wrong, assume the test is describing old behaviour and read it to find out what changed. If a test passes when it should not, it is probably not exercising what you think: check that it fails when you deliberately break the feature. A test that has never failed has never been verified.",
      ),
    ],
  },
  {
    slug: "forms-people-finish",
    title: "Forms people finish instead of abandoning",
    seoTitle: "Form Design: The Fixes That Reduce Abandonment",
    seoDescription:
      "Most abandoned forms fail for five reasons: a placeholder used as a label, the wrong keyboard, errors that appear too late, a lost entry after a mistake, and a submit button that hides its outcome.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Give every field a visible label, choose the input type that brings the right keyboard, validate as the person leaves the field rather than as they type, keep what they entered when something fails, and make the button name its outcome. Those five changes fix most abandonment.",
    excerpt:
      "Five specific fixes, in order of impact, for the form that looks fine and loses half its visitors. Includes the validation timing that annoys people least.",
    learningObjectives: [
      "Give a field a visible label without wasting vertical space",
      "Pick input types that reduce typing on a phone",
      "Choose when validation should fire",
      "Preserve entered data when a submission fails",
    ],
    series: "Companion articles",
    order: 1119,
    author: AUTHOR,
    cover: "/images/blog/web-form.jpg",
    coverAlt: "A web form displayed in a browser on a laptop screen.",
    body: [
      p(
        "A form is the point where a person has decided to give you something and you have to not lose them. Small frictions that would be invisible elsewhere cost you the whole task here, because the person is already doing work.",
      ),
      p("These five fixes are ordered by how much they tend to matter. None requires a redesign."),
      h2("One: a label, not a placeholder"),
      p(
        "A placeholder is the grey text inside an empty field. It disappears the moment someone types, which means the person filling in the third field can no longer check what the first one asked, and anyone using a screen reader may never hear it at all.",
      ),
      p(
        "A visible label above the field costs one line of height and removes an entire category of mistake. Placeholders are for examples, and an example is genuinely useful: a phone number field showing the expected format prevents a wrong entry before it happens.",
      ),
      ul([
        "Label above or beside the field, always visible.",
        "Placeholder for format examples, never for the name of the field.",
        "Required fields marked in words, not only with an asterisk.",
        "Group related fields so the form reads as sections rather than a wall.",
      ]),
      h2("Two: the right keyboard"),
      p(
        "On a phone, an email field that opens the alphabetic keyboard forces the person to switch layouts to type the at sign. A number field that opens the full keyboard requires the same. Both are avoidable by declaring the input type correctly, and on a form with six fields it is the difference between thirty seconds and two minutes.",
      ),
      table(
        ["Content", "Input type", "What it buys"],
        [
          ["Email address", "email", "The at sign on the primary keyboard"],
          ["Phone number", "tel", "A number pad"],
          ["Amount, quantity", "number or decimal", "Numeric entry and validation"],
          ["Password", "password with a show toggle", "Masking, plus a way to check"],
          ["Long message", "multiline text", "Room to see what is being written"],
        ],
        "Small declarations. Each one removes typing the person did not want to do.",
      ),
      h2("Three: validate at the right moment"),
      p(
        "There are three possible moments and they produce very different experiences. Validating as the person types means telling them their email is wrong while they are halfway through typing it, which is why it annoys people. Validating only on submit means they discover five mistakes at once, after doing all the work.",
      ),
      p(
        "The middle option is nearly always best: wait until they leave the field, then check it. They have finished, so the message is not interrupting, and they can still fix it before moving on.",
      ),
      p(
        "Use submit-time validation only as the final gate, and when it fires, take them to the first problem rather than making them hunt. On a long form, scroll to the field and focus it.",
      ),
      fig(
        "/images/blog/gov-portal-form.jpg",
        "A government-style online form with labelled fields and guidance text.",
        "Labels above fields, examples inside them. The pattern is unglamorous and it works.",
      ),
      h2("Four: keep what they entered"),
      p(
        "A form that clears itself after a failed submission is one of the most damaging small mistakes in software. The person has typed eight fields, missed one, and now starts again, or leaves.",
      ),
      p(
        "Preserve every value except the ones that must not be preserved, such as a password. When the failure was not their fault, say so explicitly, because people assume it was.",
      ),
      h2("Five: the button names the outcome"),
      p(
        "'Submit' describes the machinery. 'Create account', 'Book this slot', 'Send message' describe the result, and the person can tell what they are agreeing to.",
      ),
      p(
        "Then confirm it happened. A button that appears to do nothing gets pressed again, and the second press is how duplicate records are created by careful people. Disable it while the request runs and show what happened when it finishes.",
      ),
      h2("The test worth doing"),
      p(
        "Fill in your own form on a phone, with the data wrong in three different ways, and count how many times you have to start over. Then hand the phone to someone who has not seen the form and say nothing. The places they hesitate are the fixes, and they are rarely the ones you expected.",
      ),
      h2("If this went wrong"),
      p(
        "If people abandon the form at a specific field, that field is asking for something they do not have or do not want to give. Check whether it is genuinely required before you improve the wording. If you cannot measure abandonment, watch five people fill it in; five is enough to find the field that stops them.",
      ),
    ],
  },
  {
    slug: "type-that-people-can-read",
    title: "Type that people can read, at the size they set",
    seoTitle: "Web Typography Basics: Size, Line Length and Text Scaling",
    seoDescription:
      "Readable text is three decisions: a size large enough for the device, a line length short enough to track, and spacing that survives someone enlarging the text. Everything else is taste.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Set body text around 16 to 18 pixels, keep lines to roughly 45 to 75 characters, and give paragraphs a line height near 1.5. Then check the page at 200 percent zoom, because a layout that breaks when text is enlarged has not really been designed.",
    excerpt:
      "Size, line length and line height — the three numbers that decide whether text is comfortable. Plus the zoom test that exposes layouts which only work at the designer's settings.",
    learningObjectives: [
      "Choose a body size and line height that suit a real device",
      "Measure and correct line length",
      "Build a type scale with a small number of steps",
      "Verify a layout survives text enlargement",
    ],
    series: "Companion articles",
    order: 1120,
    author: AUTHOR,
    cover: "/images/blog/slide-big-font.jpg",
    coverAlt: "A presentation slide displayed with very large, readable text.",
    body: [
      p(
        "Typography has a reputation for being a matter of taste. Most of what decides whether text is readable is not: it is size, line length and spacing, and each has a range that works.",
      ),
      h2("Size"),
      p(
        "Sixteen pixels is the usual floor for body text on the web, and eighteen is more comfortable for long reading. Smaller is defensible for a caption or a label and indefensible for a paragraph, because the person reading it may be holding the phone at arm's length on a bus.",
      ),
      p(
        "The size that looks right on your monitor is not the size that works on a phone. If you design at your desk and check on a phone later, you will almost always need to increase the size.",
      ),
      p(
        "For Android, text is measured in scalable units that follow the person's system font setting. That is not a detail to work around; it is the setting someone adjusted because the default was too small for them.",
      ),
      h2("Line length"),
      p(
        "A line that is too long is hard to read because the eye loses its place on the way back to the next line. A line that is too short breaks the sentence into fragments and makes the eye jump constantly.",
      ),
      p(
        "The comfortable range is roughly 45 to 75 characters, and the practical way to hit it is to limit the width of a text column rather than to fight with font size. A paragraph spanning a wide monitor is legible in theory and exhausting in practice.",
      ),
      table(
        ["Setting", "A working default"],
        [
          ["Body text size", "16 to 18 pixels"],
          ["Line height", "About 1.5 times the size"],
          ["Line length", "45 to 75 characters"],
          ["Paragraph spacing", "Roughly one blank line"],
          ["Maximum text width", "Around 65 characters on wide screens"],
        ],
        "Starting values, not laws. Every one of them is measured against a reader, not a ruler.",
      ),
      h2("Line height, and why tight is the common error"),
      p(
        "Default line spacing in many designs is too tight, because tight text looks tidy in a mockup. As soon as there are three lines, tight text becomes a block the eye cannot enter. Around 1.5 for body text is comfortable; headings can be tighter because they are short and large.",
      ),
      fig(
        "/images/blog/slide-big-font.jpg",
        "A screen showing a slide with oversized bold text filling the frame.",
        "Large type is not automatically good type. The useful question is whether the reader can track a line.",
      ),
      h2("A scale, not a series of guesses"),
      p(
        "Pick five or six sizes and use only those: something for captions, something for body, two headings, a page title. The purpose is to stop the fourth size appearing because a particular heading felt slightly too big.",
      ),
      p(
        "Hierarchy comes from contrast between steps, not from the number of steps. Two sizes that differ by a pixel read as a mistake; two that differ by a third read as a decision.",
      ),
      h2("The zoom test"),
      p(
        "Set your browser to 200 percent and read the page. Text should grow without overlapping, without disappearing behind a fixed header, and without a horizontal scrollbar. Then try it on a phone with the system font size increased.",
      ),
      p(
        "This is not an accessibility nicety. It is the same check that tells you whether your layout is built from flexible pieces or from fixed positions, and layouts built from fixed positions break in many other ways too.",
      ),
      h2("If this went wrong"),
      p(
        "If text overlaps a container when enlarged, a height is fixed somewhere it should be flexible. If the page gains a horizontal scrollbar, something has a fixed width wider than the screen. If headings collide with the text below them, the line height and the margin are fighting each other; remove the margin and let the spacing come from one place.",
      ),
    ],
  },
  {
    slug: "can-someone-use-it-without-a-mouse",
    title: "Can someone use it without a mouse?",
    seoTitle: "Keyboard and Screen Reader Testing: A Beginner's Walkthrough",
    seoDescription:
      "Accessibility is testable in an afternoon without specialist tools. Tab through your own page, watch the focus, then try your main task with a screen reader and count where you get stuck.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Press Tab and complete your main task without touching the mouse. Then do it with a free screen reader running. Every place you cannot proceed is a defect, and those two tests find most real problems far faster than a checklist of guidelines.",
    excerpt:
      "Two tests that need no tools: keyboard only, then a screen reader. What each one exposes, and the five failures you are most likely to find in your own app.",
    learningObjectives: [
      "Complete a task with the keyboard alone",
      "Read a focus indicator and know when it is missing",
      "Run a screen reader test without specialist training",
      "Recognise the five most common structural failures",
    ],
    series: "Companion articles",
    order: 1121,
    author: AUTHOR,
    cover: "/images/blog/online-keyboard-tester-grid.jpg",
    coverAlt: "A screen showing a grid of keyboard keys used for typing tests.",
    body: [
      p(
        "Accessibility has a reputation for being an expert discipline. The two most informative tests require no expertise at all, no plugins, and about twenty minutes.",
      ),
      p(
        "They also find problems that automated checkers cannot see, because a checker can confirm that a button has a name but not that the tab order makes sense.",
      ),
      h2("Test one: the keyboard"),
      p(
        "Put the mouse away. Reload the page and press Tab. What you are watching for is a visible outline moving through the interface, and whether it moves in an order that matches the way the page reads.",
      ),
      p(
        "Then complete your main task using only Tab, Shift-Tab, Enter and the space bar. This is not a theoretical exercise: many people use a keyboard because of a motor impairment, and several more use one out of preference.",
      ),
      p("The failures are predictable and each has a cause."),
      ul([
        "No visible outline: someone removed it because it looked untidy. Never remove it; restyle it.",
        "Nothing receives focus: the clickable thing is a div, not a button.",
        "Focus jumps somewhere unexpected: the markup order does not match the visual order.",
        "Focus disappears off-screen: a hidden element is taking focus.",
        "You cannot escape a section: a focus trap, usually in a dialog.",
      ]),
      h2("Test two: the screen reader"),
      p(
        "Turn on the free screen reader for your platform, close your eyes if you can bear it, and complete the task. You are not testing whether the machine reads correctly in general; you are testing whether your page makes sense when it is the only channel.",
      ),
      p(
        "What you hear tells you a great deal. A button announced as 'button' with no name is a label missing. A heading announced as text is a heading that was styled rather than marked up. An image announced as 'image' is an alt that says nothing.",
      ),
      table(
        ["What you hear", "What it usually means"],
        [
          ["'Button' with no name", "An icon-only control with no accessible label"],
          ["'Link' repeated six times", "Several links whose text is only 'read more'"],
          ["'Image' with no description", "An empty or missing alternative text"],
          ["Your whole page read as one paragraph", "Headings were styled, not marked up"],
          ["'Edit text' with no label", "A placeholder used instead of a label"],
        ],
        "Five announcements that identify five fixes. None of them requires reading a specification.",
      ),
      fig(
        "/images/blog/online-keyboard-tester-grid.jpg",
        "A grid of keyboard keys displayed on a screen.",
        "Put the mouse away. Everything you find in the next ten minutes is a real defect.",
      ),
      h2("Automated checks are a floor, not a ceiling"),
      p(
        "An automated checker will find a missing alternative text and an unlabelled control. It will not find a tab order that makes no sense, an error message that never gets announced, or a form that is technically labelled and impossible to understand.",
      ),
      p(
        "Run the checker first, because it is instant and it clears the trivial problems. Then do the two manual tests, because they cover the rest.",
      ),
      h2("The fixes that usually follow"),
      p(
        "In most first projects the same five things come up: a focus outline that was removed, icon buttons with no label, headings chosen for their size rather than their role, colour used as the only signal, and an error message that appears visually without being announced.",
      ),
      p(
        "The last one is the least obvious. When a form fails, a sighted user sees the message appear; a screen reader user hears nothing, because nothing moved focus and nothing was announced. The fix is to mark the message as a live status so it is spoken when it appears.",
      ),
      h2("If this went wrong"),
      p(
        "If the keyboard test leaves you unable to reach a control at all, you are probably missing a native element: use a button rather than a clickable div, and the keyboard behaviour comes with it. If focus goes somewhere invisible, a hidden element is still in the tab order and should be removed from it. If the screen reader reads your page as an undifferentiated wall of text, add real headings in a sensible order and most of the structure returns at once.",
      ),
    ],
  },
  {
    slug: "what-happens-when-someone-taps-the-button",
    title: "What actually happens when someone taps the button",
    seoTitle: "Frontend, Backend and Database: What Each One Does",
    seoDescription:
      "Four layers, one request. Follow a single tap from the screen to the database and back, and learn to name which layer failed when something goes wrong.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "A tap runs code in the page, which sends a request to a server, which reads or writes a database, which returns data the page redraws. Four layers. Naming which one failed is most of debugging, and explaining the four in your own words is the foundation for everything else.",
    excerpt:
      "The whole architecture of an app, traced through one tap. What each layer is for, and the vocabulary you need before any of the rest of this makes sense.",
    learningObjectives: [
      "Name the four layers of an application and what each is for",
      "Trace a single user action through all four",
      "Identify which layer a symptom points at",
      "Explain why a beautiful page is not an application",
    ],
    series: "Companion articles",
    order: 1122,
    author: AUTHOR,
    cover: "/images/blog/phone-and-desktop-layout.jpg",
    coverAlt: "A phone and a laptop displaying the same interface side by side.",
    body: [
      p(
        "Before any of the rest of this series makes sense, one idea has to land: an app is not a picture of screens. It is four layers that pass a message between them, and everything you will build or debug lives in one of those layers.",
      ),
      h2("Follow one tap"),
      p("Picture a booking app. Someone taps 'Book this slot'."),
      p(
        "In the page, code gathers what was chosen, checks the obvious problems, and sends a request. That is the frontend doing its job.",
      ),
      p(
        "The request arrives at a server, which asks who is making it and whether they may. It checks that the slot is still free, because the page's opinion about that is two seconds out of date. That is the backend.",
      ),
      p(
        "The server writes a row and reads back what it wrote, or it refuses. The database holds the record and enforces the rules that must never be false.",
      ),
      p(
        "Then the answer travels back, and the page redraws to show a confirmation. Four layers, one tap, roughly a second.",
      ),
      table(
        ["Layer", "Its job", "It is the problem when"],
        [
          ["Frontend", "Show, collect, respond", "The page does not react at all"],
          ["Request", "Carry the data between layers", "Nothing appears in the network tab"],
          ["Backend", "Decide, check, calculate", "A request arrives and is refused"],
          ["Database", "Store and constrain", "The data is wrong or missing"],
        ],
        "Four rows. Every symptom you will meet fits one of them, and naming the row is halfway to the fix.",
      ),
      h2("Why the layers exist at all"),
      p(
        "It is tempting to think the split is a historical accident. It is not. Each layer exists because something about it cannot be trusted or cannot be reached from the others.",
      ),
      p(
        "The page runs on a machine you do not control, so nothing there can be a rule. The database is slow to query in the wrong way and awkward to reach directly, so the backend sits in front of it to check, cache and shape what comes out. The database exists because memory does not survive a restart and files do not answer questions.",
      ),
      fig(
        "/images/blog/frontend-code-screen.jpg",
        "A code editor showing application source files in a project tree.",
        "The layer you can read is the frontend. The layers you reason about are the other three.",
      ),
      h2("The test of understanding"),
      p(
        "You understand the model when you can look at a broken app and say which layer is at fault without opening any code, using only what the interface did.",
      ),
      p(
        "A button that does nothing is the frontend. A spinner that never ends is the request or the backend behind it, refusing to answer. A record that saves and disappears is the database or the read that follows it. Data one person can see and another cannot is the backend's permission check.",
      ),
      p("That list is short and it covers most of what you will meet."),
      h2("Why the demo is not the application"),
      p(
        "A demo can be entirely frontend: a working page with data written into it. It will look finished. It will not remember anything, will not survive a refresh, and cannot tell one person from another.",
      ),
      p(
        "This is the distinction that matters when you are evaluating your own progress. A page that saves nothing is a design. An application stores something, decides something, and lets the right people back in tomorrow.",
      ),
      h2("If this went wrong"),
      p(
        "If you cannot place a symptom in the table, start at the request. Open the network tab and repeat the action: a request that never appears is a frontend problem, and a request that appears with an error is everything behind it. That single observation turns an unbounded problem into half a problem, which is why it is the first thing to check.",
      ),
    ],
  },
  {
    slug: "a-lesson-that-actually-teaches",
    title: "A lesson that actually teaches",
    seoTitle: "How to Write a Lesson That Actually Teaches",
    seoDescription:
      "A lesson is not a topic explained. It is a change in what someone can do. How to set an outcome you can check, order the material so it lands, and tell whether it worked.",
    category: "career-workplace",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Start from what the learner should be able to do afterwards, in a sentence you could test. Sequence the material so nothing depends on something not yet explained, check understanding partway rather than at the end, and finish with a task they complete without you.",
    excerpt:
      "Most lessons are topics covered, not capabilities built. The outcome sentence, the ordering rule, and the mid-lesson check that tells you whether to continue or go back.",
    learningObjectives: [
      "Write an outcome a learner can be observed achieving",
      "Order material so nothing depends on an unexplained idea",
      "Place checks at the points where understanding actually breaks",
      "Judge a lesson by what learners do, not by what you said",
    ],
    series: "Companion articles",
    order: 1123,
    author: AUTHOR,
    cover: "/images/blog/table-learner.jpg",
    coverAlt: "A learner working through exercises at a table with a notebook open.",
    body: [
      p(
        "Almost everyone who teaches for the first time writes a lesson the same way: they list the things they know about a topic, arrange them in an order that feels logical, and explain each one. The result is usually accurate, well organised, and does not teach.",
      ),
      p(
        "It does not teach because it is organised around the subject rather than the learner. A subject has a natural structure; a person acquiring it does not follow that structure, because understanding is built from what is already there.",
      ),
      h2("Begin with a sentence you could test"),
      p(
        "Before any content, write one sentence: by the end of this lesson, the learner can do a specific thing. Not 'understand' and not 'know about', because neither can be observed.",
      ),
      p(
        "Compare 'understand file permissions' with 'explain why a colleague cannot open a shared folder, and what to change so they can'. The second names a task you could watch someone complete, or fail.",
      ),
      table(
        ["Weak outcome", "Why it fails", "Testable version"],
        [
          [
            "Understand spreadsheets",
            "Nothing to observe",
            "Total a column and explain why one total is wrong",
          ],
          [
            "Learn about networks",
            "A topic, not a capability",
            "Diagnose why one laptop has no internet and another does",
          ],
          [
            "Know the security basics",
            "Unmeasurable",
            "Spot three unsafe practices in a sample email exchange",
          ],
          [
            "Be introduced to databases",
            "Describes your activity, not theirs",
            "Build a two-table record and query it",
          ],
        ],
        "The right-hand column can be failed. That is what makes it useful.",
      ),
      h2("Then order by dependency, not by logic"),
      p(
        "The instinct is to order material the way the subject is usually presented: foundations first, then applications. That is close to right, but the test is sharper than 'logical'.",
      ),
      p(
        "Ask of every section: does anything here depend on something I have not yet explained? If yes, the section is in the wrong place, no matter how elegant the sequence looks.",
      ),
      p(
        "The common failure is a term used before it is defined. A lesson on databases that mentions a join in the second paragraph, before explaining that a record can reference another record, has not ordered by dependency. The learner will read the rest while quietly lost and will not say so.",
      ),
      h2("Explain less, demonstrate sooner"),
      p(
        "A beginner cannot hold a description of a process in mind while also imagining the process. They need to see it done. So a demonstration earns its place earlier than most lesson plans put it.",
      ),
      p(
        "The order that works for practical subjects is: what this is and why it matters, one worked example done slowly, then a task where they repeat it with support, then a task where they do it alone. Explanation fills in as the work raises questions.",
      ),
      fig(
        "/images/blog/table-learner.jpg",
        "A person studying at a table with a notebook, pen and printed pages.",
        "The lesson is finished when the learner has done the thing, not when you have described it.",
      ),
      h2("Check in the middle"),
      p(
        "The habit that separates a lesson from a lecture is checking before the end. A check at the end tells you what you already suspect; a check in the middle lets you change what you do next.",
      ),
      p(
        "The check should require production, not recognition. 'Does that make sense?' produces a nod. 'Show me how you would do the second step on this example' produces information.",
      ),
      p(
        "When the check fails, the useful response is not to repeat the explanation more loudly. It is to find the earlier idea the learner is missing, because a later step is usually blocked by an earlier gap rather than by the step itself.",
      ),
      h2("Finish with something they do alone"),
      p(
        "Every lesson needs a task completed without help. That is not assessment for its own sake; it is the only evidence that the understanding transferred out of the conversation.",
      ),
      p(
        "Make it close enough to the worked example that it is clearly the same skill, and different enough that it cannot be copied. If the task is the example with different numbers, a learner can succeed without understanding anything.",
      ),
      h2("If this went wrong"),
      p(
        "If learners nod through the lesson and then cannot do the task, the gap is almost always between demonstration and independence: there was no supported practice step, so the jump was too large. Add a task where they repeat the move with the steps visible and you beside them. If one learner is lost and the rest are fine, the lesson is not the problem; check what they missed earlier.",
      ),
    ],
  },
  {
    slug: "the-order-in-which-people-understand",
    title: "The order in which people understand",
    seoTitle: "The Eight-Step Explanation Sequence for Difficult Concepts",
    seoDescription:
      "Connect, name, explain, illustrate, demonstrate, practise, check, transfer. A sequence for introducing any concept so that it lands, including what to do when a learner is lost halfway.",
    category: "career-workplace",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Introduce a new idea by connecting it to something already known, naming it, explaining how it works, showing it concretely, letting the learner try it with support, checking, and finally applying it somewhere new. Skipping the first and last steps is why explanations feel clear and leave nothing behind.",
    excerpt:
      "Eight moves for introducing an idea so it sticks, in order, with the two that get skipped and the reason each one matters.",
    learningObjectives: [
      "Name the eight steps of an explanation sequence",
      "Diagnose which step was skipped when a learner is lost",
      "Use an analogy without letting it replace the explanation",
      "Design a transfer task that tests real understanding",
    ],
    series: "Companion articles",
    order: 1124,
    author: AUTHOR,
    cover: "/images/blog/learn-new-tool-screen.jpg",
    coverAlt: "A person watching an instructional video on a laptop screen.",
    body: [
      p(
        "There is a reliable sequence for introducing a concept, and it is not the order most people use. Most people start at step three, explaining, because that is the part that feels like teaching.",
      ),
      h2("The sequence"),
      table(
        ["Step", "What you do", "What it prevents"],
        [
          [
            "Connect",
            "Relate it to something they already know",
            "A new idea with nothing to attach to",
          ],
          ["Name", "Give the formal term and a plain definition", "Using a word nobody can define"],
          ["Explain", "Say how it works and why", "Memorising a description without a mechanism"],
          ["Illustrate", "Show a concrete case", "An abstraction that never becomes an example"],
          ["Demonstrate", "Do it while they watch", "Copying steps without seeing the whole"],
          ["Practise", "They do it with your support", "The leap from watching to doing alone"],
          ["Check", "They do it without your support", "A confident nod that hides a gap"],
          [
            "Transfer",
            "They apply it somewhere unfamiliar",
            "A skill that only works on your example",
          ],
        ],
        "Eight steps. The two most often skipped are the first and the last.",
      ),
      h2("Connect, because nothing lands on nothing"),
      p(
        "Understanding is built from what is already present. A new idea with no connection is stored as an isolated fact, which is why it can be repeated back and still be unusable.",
      ),
      p(
        "Connecting is not decoration. 'You already know that a folder holds files; a permission is a note on the folder saying who is allowed to open it' does real work: it tells the learner where to put the new thing.",
      ),
      h2("Explain the mechanism, not the behaviour"),
      p(
        "'A password manager stores your passwords' describes behaviour. 'A password manager encrypts each password with a key derived from one master password, so the file is useless without it' explains the mechanism, and the mechanism is what lets someone reason about a new situation.",
      ),
      p(
        "A learner who knows only the behaviour cannot answer 'is it safe to keep the file in cloud storage?' A learner who knows the mechanism can.",
      ),
      h2("Use the analogy, then put it down"),
      p(
        "Analogies are excellent for introducing an idea and dangerous if left in place. Every analogy is wrong somewhere, and a learner who keeps it will eventually reason confidently to a false conclusion.",
      ),
      p(
        "The habit that avoids this: give the analogy, say where it stops being accurate, then give the real explanation. 'The database index is like a book's index, except it is maintained automatically and costs storage' takes one sentence and prevents a misconception that can last years.",
      ),
      fig(
        "/images/blog/learn-new-tool-screen.jpg",
        "A laptop screen showing a tutorial video with a person presenting.",
        "Watching is step five. It is not the whole sequence, and it is not a substitute for steps six and seven.",
      ),
      h2("Practise with support, then without"),
      p(
        "The gap between watching and doing alone is where most learning fails, and it fails quietly because the learner is not yet aware they cannot do it.",
      ),
      p(
        "Supported practice means the steps remain visible, the example is close, and you are present to correct. Independent practice means the steps are gone and the example is different. Do both, in that order, and the failure rate drops sharply.",
      ),
      h2("Transfer is the real test"),
      p(
        "Someone who can repeat your example has learned your example. Someone who can apply the idea to an unfamiliar situation has learned the idea. The second is the only useful outcome, and it is only visible if you design for it.",
      ),
      p(
        "So the final task should not resemble your demonstration closely. If you taught file permissions with a shared folder, the transfer task should be a printer, or a shared calendar, or a photograph album. Same idea, different surface.",
      ),
      h2("If this went wrong"),
      p(
        "When a learner gets lost, the useful question is which step was missing rather than which explanation was unclear. Confusion at the transfer stage means the practice was too close to the example. Confusion at practice means the demonstration went too fast or the support was withdrawn too early. Confusion at the explanation usually means the connection step was skipped, so there was nothing for the new idea to attach to.",
      ),
    ],
  },
  {
    slug: "study-methods-that-survive-forgetting",
    title: "Study methods that survive forgetting",
    seoTitle: "What Learning Science Says About Studying: Six Methods",
    seoDescription:
      "Re-reading and highlighting feel productive and barely work. Retrieval, spacing, interleaving, worked examples, elaboration and reflection cost more effort and last far longer.",
    category: "career-workplace",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "The methods that work feel harder: recalling without notes, spacing the review over days, mixing problem types, explaining why something works. The methods that feel easy — re-reading, highlighting, copying notes — create a feeling of familiarity that is not memory.",
    excerpt:
      "Why highlighting feels like studying and is not, plus the six methods that cost more effort per hour and repay it across months.",
    learningObjectives: [
      "Distinguish familiarity from recall",
      "Apply retrieval practice to your own notes",
      "Schedule reviews across days rather than one session",
      "Explain why mixing problem types beats blocking them",
    ],
    series: "Companion articles",
    order: 1125,
    author: AUTHOR,
    cover: "/images/blog/exam-study-desk.jpg",
    coverAlt: "A hand writing notes in an open notebook beside a laptop.",
    body: [
      p(
        "There is a reliable pattern in how people study: the methods that feel most productive produce the least learning, and the methods that feel worst produce the most. This is not a paradox. It is the difference between feeling familiar with something and being able to produce it.",
      ),
      h2("The illusion you have to break"),
      p(
        "Re-reading a page makes the material feel easier with each pass. That growing ease is interpreted as learning. What has actually happened is that the text has become recognisable.",
      ),
      p(
        "Recognition is not recall. In the exam or at the keyboard, nobody shows you the page and asks whether you have seen it. You have to produce the thing from nothing, and that is a different act with a different failure mode.",
      ),
      p(
        "Highlighting makes this worse, because it feels like work and leaves a record of having worked. The pages are marked, the material is no better known.",
      ),
      h2("One: retrieval"),
      p(
        "Close the notes and write, or say, everything you can remember. Then open them and find what you missed. The missed parts are your study plan for the next session, and they are specific in a way that re-reading never is.",
      ),
      p(
        "This feels uncomfortable, and the discomfort is the mechanism. Each act of pulling something out strengthens it more than another pass of putting it in.",
      ),
      table(
        ["Method", "What it feels like", "What it does"],
        [
          ["Re-reading", "Productive, comfortable", "Builds recognition only"],
          ["Highlighting", "Active, satisfying", "Mostly a record of activity"],
          ["Retrieval practice", "Uncomfortable, exposing", "Builds durable recall"],
          ["Spacing", "Slow, like going backwards", "Slows the forgetting curve"],
          ["Interleaving", "Confusing, error-prone", "Teaches which method applies"],
          ["Elaboration", "Effortful, rambling", "Connects the idea to what you know"],
        ],
        "The discomfort column is not incidental. It is a good sign you are doing the thing that works.",
      ),
      h2("Two: spacing"),
      p(
        "Reviewing something once a day for four days beats reviewing it four times in one sitting, even though the total time is identical. Forgetting between sessions is what makes the remembering effortful, and the effort is what consolidates.",
      ),
      p(
        "The practical version: study today, again in two days, again in a week. The gaps are doing the work that repetition cannot.",
      ),
      h2("Three: interleaving"),
      p(
        "Blocked practice means doing twenty of the same kind of problem. Interleaved practice means mixing kinds, so the first decision is which method to use rather than how to apply a method you already know is right.",
      ),
      p(
        "Real situations arrive unlabelled. A spreadsheet error does not announce itself as a formula problem rather than a formatting problem, and a bug does not say which layer it lives in. Interleaving trains the recognition that blocked practice removes.",
      ),
      fig(
        "/images/blog/exam-study-desk.jpg",
        "A hand writing in a notebook beside an open laptop.",
        "Notes are a starting point for retrieval, not a record to be re-read.",
      ),
      h2("Four: worked examples, then fading"),
      p(
        "Novices do better seeing a complete solution than attempting one blind. That is not laziness; it is that a beginner cannot yet tell which parts of a problem matter.",
      ),
      p(
        "The method is to study a worked example, then solve one that is almost identical, then one that differs in a small way, then one that is only recognisably related. Support is removed in steps, and each step is small enough to succeed.",
      ),
      h2("Five: elaboration"),
      p(
        "Ask why the thing works and connect it to something you already know. 'Why does a password need to be long rather than complicated?' produces a better understanding than memorising the recommendation, because you can then reason about a recommendation you have not seen.",
      ),
      p(
        "Writing the explanation in your own words is the cheapest version of this, and the places where you cannot find words are exactly the places you do not understand.",
      ),
      h2("Six: reflection"),
      p(
        "After a task, ask three questions: what do I now understand, where did I struggle, what would I do differently. Two minutes, written. It converts an experience into something you can use next time, and it catches the case where you succeeded by accident.",
      ),
      h2("If this went wrong"),
      p(
        "If you can recall material in the session and lose it by the next day, the problem is spacing rather than encoding: add a review the following day and another a week later. If you can recall definitions but cannot solve problems, you practised recall of facts rather than selection of method, and interleaving is the missing piece. If studying feels comfortable throughout, you are probably re-reading.",
      ),
    ],
  },
  {
    slug: "the-sixteen-point-check-for-any-explanation",
    title: "The sixteen-point check for anything you publish",
    seoTitle: "A Quality Checklist for Educational Content",
    seoDescription:
      "Sixteen criteria to score any lesson, article or manual against before it goes out. Purpose, accuracy, clarity, examples, practical value, accessibility — with the three that fail most often.",
    category: "career-workplace",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "Score the work 1 to 5 on sixteen criteria and refuse to treat an unassessed item as a pass. Purpose, accuracy, clarity, examples and practical value carry most of the weight; version control and accessibility are the two most often skipped.",
    excerpt:
      "Sixteen questions that turn 'it reads well' into a number you can act on. Includes the three criteria that fail most often and how to fail them less.",
    learningObjectives: [
      "Score a draft against sixteen criteria",
      "Distinguish accuracy from completeness",
      "Recognise the criteria most often left unassessed",
      "Use the score to decide whether to publish or revise",
    ],
    series: "Companion articles",
    order: 1126,
    author: AUTHOR,
    cover: "/images/blog/checklist-notebook-pen.jpg",
    coverAlt: "A notebook with a handwritten checklist beside a pen on a wooden desk.",
    body: [
      p(
        "Every writer has the same problem at the end of a draft: it reads well, and reading well is not the same as working. A scoring rubric does not make the judgement objective, but it does stop you from skipping the aspects you find boring.",
      ),
      h2("The rule that makes it useful"),
      p(
        "Score each criterion from one to five, and treat an unassessed item as a zero rather than a pass. The temptation is to look at a draft, feel it is broadly fine, and mentally tick everything. That produces a score sheet that records your mood.",
      ),
      p(
        "The honest procedure is to score what you actually checked and mark the rest as unassessed. A rubric reading 'eleven of sixteen assessed, average 4.1' tells you something. One reading 'all sixteen at four' tells you nothing.",
      ),
      h2("The sixteen"),
      table(
        ["Criterion", "The question it asks"],
        [
          ["1. Purpose", "Does it solve the problem it exists for?"],
          ["2. Audience", "Is it right for the level and context of the reader?"],
          ["3. Accuracy", "Are facts, definitions and procedures correct?"],
          ["4. Research", "Are the important claims properly supported?"],
          ["5. Completeness", "Are the essential areas covered?"],
          ["6. Structure", "Does the material progress naturally?"],
          ["7. Clarity", "Can the intended reader understand it?"],
          ["8. Explanation", "Are difficult ideas actually unpacked?"],
          ["9. Examples", "Are they accurate and relevant?"],
          ["10. Practical value", "Can the reader apply the knowledge?"],
          ["11. Learning design", "Is there practice, feedback and checking?"],
          ["12. Visuals", "Do they genuinely improve understanding?"],
          ["13. Accessibility", "Can people with different needs use it?"],
          ["14. Consistency", "Are terms, formatting and style uniform?"],
          ["15. Review", "Have instructions, grammar and links been checked?"],
          ["16. Version", "Can a reader identify the edition and its currency?"],
        ],
        "Sixteen criteria. Six of them cannot be assessed without another person or a tool.",
      ),
      h2("The three that fail most often"),
      p(
        "Purpose, because most drafts were written because a topic was interesting rather than because a reader had a problem. The test is the reader's: what can they do after this that they could not do before? If the answer is vague, the article is a topic rather than a solution.",
      ),
      p(
        "Accuracy, because it is the hardest to check and the easiest to be confident about. A draft can be fluent, well-structured and wrong in one sentence, and that sentence may be the one every reader acts on.",
      ),
      p(
        "Practical value, because writing about something is more comfortable than testing whether anyone can do it. The honest test is to give the draft to one person from the audience and watch them try.",
      ),
      fig(
        "/images/blog/checklist-notebook-pen.jpg",
        "A handwritten checklist in a notebook with several items already ticked.",
        "Score what you checked. Mark the rest as unassessed rather than assuming it passed.",
      ),
      h2("What a score does and does not mean"),
      p(
        "It does not mean the work is good. It means nothing on the list was skipped, which is different and still worth having.",
      ),
      p(
        "It does mean a weak area is visible rather than forgotten. A draft scoring four almost everywhere and two on examples is not a draft that needs rewriting; it needs three better examples, which is an afternoon.",
      ),
      p(
        "The single most useful habit is to score your weakest criterion honestly and then act on that one only. Most revisions fail because someone tries to improve everything at once and changes nothing.",
      ),
      h2("If this went wrong"),
      p(
        "If everything scores four or five, the scoring is not being done honestly, and the fastest fix is to have someone else score it blind and compare. If a criterion is consistently unassessed, it is probably one you cannot check alone: research, accessibility and learning design all need a second look or a tool. Build that step into the process rather than continuing to skip it.",
      ),
    ],
  },
  {
    slug: "a-prompt-that-produces-good-writing",
    title: "A prompt that produces writing worth publishing",
    seoTitle: "How to Write a Prompt That Produces Usable Content",
    seoDescription:
      "A prompt that produces publishable work specifies role, audience, outcome, constraints, format and a test of success. Without those it produces fluent text in the shape of whatever it read most.",
    category: "ai-productivity",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Name the role, the reader, the outcome, the constraints, the format and how success will be judged. Then separate your prompt into a stable standard and a per-task brief, so every piece comes out consistent without repeating yourself.",
    excerpt:
      "The six parts of a prompt that produces work you would sign your name to, plus the module system that stops every output sounding the same.",
    learningObjectives: [
      "Write a prompt with an explicit definition of done",
      "Separate a standing standard from a task brief",
      "Add a format module so articles and lessons differ",
      "Judge output against the brief rather than for fluency",
    ],
    series: "Companion articles",
    order: 1127,
    author: AUTHOR,
    cover: "/images/blog/chat-window-laptop-evening.jpg",
    coverAlt: "A laptop showing a chat window in a dim room in the evening.",
    body: [
      p(
        "Ask a tool to write about a topic and you get something fluent, confident and almost always useless. Not because the writing is bad, but because the request contained no information about who it is for or what it must achieve, so the tool produced the average of everything it has read.",
      ),
      p("Fluent is the easy part. The prompt's job is to supply everything fluency cannot."),
      h2("Six things a working prompt contains"),
      table(
        ["Part", "What it says", "What happens without it"],
        [
          ["Role", "What kind of expert is answering", "A general answer with no depth"],
          ["Reader", "Who it is for and what they know", "Material pitched at nobody"],
          [
            "Outcome",
            "What the reader can do afterwards",
            "A topic described rather than a task solved",
          ],
          ["Constraints", "Length, tone, what to avoid", "Whatever length and tone it defaults to"],
          ["Format", "Structure the output must follow", "Walls of prose, or arbitrary headings"],
          ["Definition of done", "How you will judge it", "No way to tell whether it worked"],
        ],
        "Six parts. The last is the one that changes the output most and the one most prompts omit.",
      ),
      h2("Write the definition of done first"),
      p(
        "Before describing the task, decide how you will know it succeeded. 'The reader can complete the steps without asking a question' is a definition of done. 'A good explanation' is not.",
      ),
      p(
        "This single sentence does more work than any amount of instruction about style, because it converts your taste into something the output can be checked against. It also gives you a way to reject a draft without arguing about whether it feels right.",
      ),
      h2("Separate the standard from the brief"),
      p(
        "There are two things you are telling the tool, and mixing them is why people rewrite the same instructions every time. One is stable: your standard for accuracy, clarity, audience, examples and honesty. The other changes per task: this topic, this format, this length.",
      ),
      p(
        "Keep the standard as a standing instruction and write a short brief per piece. Consistency then comes from the standard rather than from your memory, and the brief stays short enough to think about properly.",
      ),
      h2("Add a module for the format"),
      p(
        "A prompt without a format instruction produces the same register whatever you asked for. A lesson, a blog article, a manual and a checklist are different objects with different obligations, and telling the tool which one it is writing changes almost everything about the result.",
      ),
      ul([
        "A tutorial needs a starting state, steps, expected output and common errors.",
        "An explainer needs a mechanism, not just a description of behaviour.",
        "A checklist needs items that can be assessed as pass or fail.",
        "A manual needs version, prerequisites, warnings and troubleshooting.",
        "A lesson needs outcomes, practice, checks and a task done alone.",
      ]),
      fig(
        "/images/blog/chat-window-laptop-evening.jpg",
        "A laptop in a dim room showing a chat conversation window.",
        "A prompt is a brief. If it reads like a wish, the output will read like a guess.",
      ),
      h2("Judge against the brief, not the fluency"),
      p(
        "The failure mode is reading a draft, finding it pleasant, and publishing it. Fluency is persuasive and unrelated to whether the piece does its job.",
      ),
      p(
        "The correction is mechanical: re-read your own definition of done and check the draft against it line by line. Most rejected drafts fail on one specific promise — no examples, no definition of the terms, a conclusion that summarises instead of directing.",
      ),
      h2("If this went wrong"),
      p(
        "If every output sounds the same, the format module is missing or too vague. If the output is accurate but unusable, the reader and outcome were never specified. If you keep rejecting drafts for the same reason, that reason belongs in the standing standard; a prompt that has to be corrected identically three times is a prompt describing the wrong standard.",
      ),
    ],
  },
  {
    slug: "test-it-on-someone-who-has-not-seen-it",
    title: "Test it on someone who has not seen it",
    seoTitle: "First-Time User Testing: Does Your Material Actually Work?",
    seoDescription:
      "Reading your own work cannot tell you whether it works. Give it to one person from the intended audience, say nothing, and watch where they stop. That is the only real quality check.",
    category: "career-workplace",
    articleType: "workshop",
    difficulty: "Beginner",
    quickAnswer:
      "Give the material to someone in the intended audience, ask them to use it, and resist explaining anything. Every question they ask is a gap in the material. Then fix the material rather than answering the question.",
    excerpt:
      "The five-user test, run on a lesson or a manual. What to watch, how to avoid rescuing the reader, and why answering their question is the one thing you must not do.",
    learningObjectives: [
      "Run a first-time user test without teaching during it",
      "Record confusion as evidence rather than opinion",
      "Distinguish a material problem from a reader problem",
      "Revise against what was observed, not what was suggested",
    ],
    series: "Companion articles",
    order: 1128,
    author: AUTHOR,
    cover: "/images/blog/asking-help.jpg",
    coverAlt: "Two people at a table, one working while the other observes and takes notes.",
    body: [
      p(
        "You cannot test your own explanation. You know what you meant, so the gaps fill themselves as you read, and the material appears complete. This is not a character flaw; it is what knowing something does to your ability to see it.",
      ),
      p("The replacement is crude and effective: give the material to one person and say nothing."),
      h2("The setup"),
      p(
        "Choose someone in the intended audience, which usually means someone who does not already know the subject. Give them the material, give them the task, and then stop talking.",
      ),
      p(
        "The hardest part is the stopping. Every instinct says to explain the ambiguous sentence, point at the right paragraph, or answer the question they are about to ask. Each of those rescues is information destroyed: you have just learned that the material needed you, and then removed the evidence.",
      ),
      p(
        "So brief them once, at the start: I am testing this material, not you. If something is unclear, that is the material's fault. Please think aloud, ask questions as they occur to you, and do not ask me for help.",
      ),
      h2("What to watch"),
      table(
        ["Behaviour", "What it tells you"],
        [
          ["Re-reads the same sentence twice", "The sentence is too long or the idea is new"],
          ["Asks what a word means", "That term was used before it was defined"],
          ["Skips a section", "It was obviously optional, or obviously not for them"],
          ["Does a step in the wrong order", "The ordering rule was not stated"],
          [
            "Finishes but cannot say what they did",
            "The steps worked and the understanding did not",
          ],
          ["Asks you a question", "A gap. Write it down verbatim"],
        ],
        "Six behaviours. Each one maps to a specific fix in the material.",
      ),
      h2("Record the words, not your summary"),
      p(
        "Write down what they said, in their words. 'Where does it say which one to pick?' is evidence. 'They were confused about selection' is your interpretation, and interpretations are hard to act on because they do not point anywhere.",
      ),
      p(
        "Fixing the material is then mechanical: find the sentence that should have answered their question and check whether it exists, whether it is where they looked, and whether it says what you thought it said.",
      ),
      fig(
        "/images/blog/asking-help.jpg",
        "Two people at a table, one working through a document while the other observes.",
        "The observer's job is to write, not to help. The moment you help, the test is over.",
      ),
      h2("Do not implement their solution"),
      p(
        "There is a second discipline after the test. When someone says 'you should add a video here', they have diagnosed a symptom and prescribed a treatment you did not ask for. The symptom is real — something was unclear — and the treatment may be wrong, expensive, or solve a problem the next reader will not have.",
      ),
      p(
        "So record the problem, not the proposal. Then decide. Most of the time the fix is a sentence, and the requested video would have papered over a missing definition.",
      ),
      h2("One person is enough to start"),
      p(
        "Five people find most problems and the first one finds the largest. Do not wait until you can run a study; watch one person this week and fix what stops them. Then watch a second, because the fix will have introduced something.",
      ),
      p(
        "The pattern across readers is what matters, not any single reaction. If three people stop in the same place, that place is wrong. If one person stops and two do not, that person may have arrived with a gap the material is entitled to assume.",
      ),
      h2("If this went wrong"),
      p(
        "If nobody you tested had any difficulty, you probably guided them without noticing, or tested someone too close to your own knowledge. If every reader failed at a different point, the material may be trying to serve two audiences and should be split. If a reader completed everything and could not explain what they had done, the material has good instructions and no teaching: it needs an explanation of why each step matters, not more steps.",
      ),
    ],
  },
  {
    slug: "words-that-do-the-work",
    title: "The words that do the work",
    seoTitle: "UX Writing: Labels, Errors and Empty States That Help",
    seoDescription:
      "Interface copy is not decoration. A button label decides whether someone consents, and an error message decides whether they can recover. Four places the words matter most.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Name what will happen, not what the system does. Buttons say the outcome, errors say the cause and the fix, empty states say what to do next, and confirmations name the consequence. Four places, one rule: say what the person needs to know to decide.",
    excerpt:
      "Four places where a sentence decides whether someone finishes: the button, the error, the empty state, and the confirmation. With the rewrite for each.",
    learningObjectives: [
      "Rewrite a button label to name its outcome",
      "Write an error message that contains a recovery action",
      "Turn an empty state into a next step",
      "Make a confirmation specific enough to be useful",
    ],
    series: "Companion articles",
    order: 1129,
    author: AUTHOR,
    cover: "/images/blog/account-form.jpg",
    coverAlt: "A laptop screen showing an account settings form with labelled fields.",
    body: [
      p(
        "Words are the cheapest part of an interface to change and among the most consequential. A button labelled 'Submit' asks for trust; 'Create account' tells the person what they are about to get. The code is identical.",
      ),
      p(
        "Four places carry most of the weight, and each has the same rule: say what the person needs in order to decide or to act.",
      ),
      h2("One: the button"),
      p(
        "A label should name the result, in the person's terms. 'Submit' describes a form. 'Book this slot' describes what happens next. The second can be consented to, because the person knows what they are agreeing to.",
      ),
      table(
        ["Before", "After", "What changed"],
        [
          ["Submit", "Create my account", "The outcome replaces the mechanism"],
          ["OK", "Delete this file", "The consequence is named"],
          ["Continue", "Continue to payment", "The next screen is disclosed"],
          ["Cancel", "Keep my changes", "The safe option is described positively"],
          ["Send", "Send to 12 people", "The scope is visible before acting"],
        ],
        "Each rewrite answers a question the person was going to ask anyway.",
      ),
      h2("Two: the error"),
      p(
        "An error has to do two things: say what happened, and say what to do. Most do the first and stop, which turns a recoverable situation into a dead end.",
      ),
      p(
        "The distinction worth preserving is who can fix it. A validation error is the person's to solve, so the message must name the fix specifically. A system error is not, so the message must offer an alternative and a way to report it.",
      ),
      ul([
        "'Invalid input' names nothing. 'Enter an email address with an @ in it' names the fix.",
        "'Something went wrong' implies the person did something. 'We could not load your orders' does not.",
        "Never show a raw error code alone. Put it in a log, and give the person a sentence.",
        "Say whether their work was saved. Silence on that point is the most anxious part of failure.",
      ]),
      h2("Three: the empty state"),
      p(
        "An empty screen is either a beginning or a dead end, and the words decide which. 'No items' is a statement about the system. 'No bookings yet — add your first' is an instruction to the person.",
      ),
      p(
        "Different kinds of empty need different words. A new account, a search that found nothing, a filter that excluded everything, and a permission that hides content are four different situations, and one generic message serves none of them.",
      ),
      fig(
        "/images/blog/account-form.jpg",
        "An account settings form displayed on a laptop screen.",
        "Labels, errors and confirmations all live on the same screen. Fixing the words costs an hour and changes the experience more than a redesign.",
      ),
      h2("Four: the confirmation"),
      p(
        "Confirmations fail in two directions. Too vague and they do not reassure: 'Success' answers nothing. Too frequent and they train people to dismiss them, which is worse, because the one that mattered gets dismissed too.",
      ),
      p(
        "The rule is to confirm what is not visible. A save on a settings page needs 'Changes saved' because nothing else shows it worked. A deletion that visibly removes the row needs nothing at all.",
      ),
      p(
        "For anything irreversible, the confirmation is not a courtesy but the decision point: 'Delete this project and its 12 files? This cannot be undone' tells the person what they are choosing between. 'Are you sure?' tells them nothing and is answered reflexively.",
      ),
      h2("If this went wrong"),
      p(
        "If support keeps answering the same question, the interface is answering it badly somewhere and the words need to move into the screen. If people repeatedly confirm destructive actions by accident, the problem is the pattern rather than the sentence: replace the confirmation with an undo, which is faster for the careful and recoverable for the hasty. If nobody reads your error messages, they are probably long; put the action first and the explanation after.",
      ),
    ],
  },
  {
    slug: "watch-five-people-use-it",
    title: "Watch five people use it and say nothing",
    seoTitle: "Usability Testing: How to Run It With Five People",
    seoDescription:
      "A usability test needs no lab, no software and no budget. One person, one task, silence, and a notebook. Here's the script and the discipline that keeps the results honest.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Give someone a realistic task, ask them to think aloud, and do not help. Write down where they hesitate and what they ask. Five people find most problems; the first one finds the biggest. Then fix the interface, not the person.",
    excerpt:
      "The script, the silence and the note-taking. Why the most useful thing you can say during a usability test is nothing at all.",
    learningObjectives: [
      "Write a task that does not give away the solution",
      "Run a session without leading or rescuing the participant",
      "Record observations separately from interpretations",
      "Decide what to fix from five sessions",
    ],
    series: "Companion articles",
    order: 1130,
    author: AUTHOR,
    cover: "/images/blog/listening-to-customer-notebook.jpg",
    coverAlt: "A person listening to someone while taking notes in a notebook.",
    body: [
      p(
        "There is a version of usability testing that requires a lab, a budget and a specialist. There is also the version that produces most of the value for none of the cost, and it needs one person, twenty minutes and the willingness to keep quiet.",
      ),
      h2("The task, not the tour"),
      p(
        "A test is a task with a goal and no route. 'Find out whether your booking for Thursday is confirmed' is a task. 'Click on Bookings, then look at the status column' is a guided tour, and it tests whether the person can follow instructions rather than whether the interface works.",
      ),
      p(
        "Good tasks come from real reasons people use the product. If you cannot name a real reason, that is itself worth knowing before you build more of it.",
      ),
      h2("The script, short enough to memorise"),
      ul([
        "I am testing the interface, not you. Nothing you do here can be wrong.",
        "Please think aloud: say what you are looking for and what you expect.",
        "Ask me anything, but I may not answer, because I need to see what the interface does.",
        "Start when you are ready, and tell me when you think you have finished.",
      ]),
      p(
        "That last sentence matters. Without it, people stop early and say they are done, and you lose the most informative part: whether they knew they had succeeded.",
      ),
      h2("The discipline of silence"),
      p(
        "The urge to help arrives within thirty seconds. Someone hovers over the wrong link and you want to say 'no, the other one'. If you do, you have learned that the interface needed you, and then removed the evidence.",
      ),
      p(
        "The exception is a genuine dead end where the person freezes and apologises. Then you may say 'what would you do if I were not here?' and nothing more. Even that is a nudge, so prefer it to a rescue rather than to silence.",
      ),
      fig(
        "/images/blog/listening-to-customer-notebook.jpg",
        "A researcher taking notes while a participant speaks across a table.",
        "Write the behaviour and the words. Your interpretation can wait until after the session.",
      ),
      h2("Two columns in the notebook"),
      p(
        "Keep observations and interpretations apart, because they carry different weight. An observation is 'she clicked Settings twice, then went back to the home page'. An interpretation is 'she could not find the account option'.",
      ),
      p(
        "The observation is durable and checkable. The interpretation may be wrong — she may have been checking whether settings persisted — and a fix built on a wrong interpretation makes the interface worse in a way nobody can explain.",
      ),
      p(
        "So record the behaviour and the participant's own words, then interpret later, with all five sessions in front of you.",
      ),
      h2("Five is enough, and the first is the most valuable"),
      p(
        "Five participants from the intended audience will surface most of the serious problems, and the same few will recur. The first session typically reveals the largest one, which is why waiting until you can run a proper study is usually the expensive choice.",
      ),
      p(
        "What five cannot do is tell you proportions. If three of five hesitate at the same place, you have found a problem; you have not learned that sixty percent of users will hit it. That distinction keeps you honest when you report the result.",
      ),
      h2("If this went wrong"),
      p(
        "If every participant completed everything easily, you probably tested people too close to your own knowledge, or your task gave the route away. If participants failed in five different places, the interface may be internally inconsistent rather than specifically broken: check whether the same action is labelled and placed the same way throughout. If you left each session with strong opinions and no notes, run the next one with a second person observing and writing.",
      ),
    ],
  },
  {
    slug: "the-design-that-needs-you-to-lose",
    title: "The design that needs you to lose",
    seoTitle: "Dark Patterns: How to Spot Manipulation in Your Own Product",
    seoDescription:
      "Some interfaces are built to make leaving harder than joining. The seven patterns to expect, how to audit your own flows for them, and the question that settles the argument.",
    category: "graphic-ui-design",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "A dark pattern is a design that works against the person's interest while appearing to work for it. The test: would the person still consider this fair if they understood exactly how it was designed to influence them? Most cancellation flows fail it.",
    excerpt:
      "Seven patterns that cost users money or time without their informed consent, plus the audit that finds the ones you built without meaning to.",
    learningObjectives: [
      "Name the seven common manipulative patterns",
      "Audit your own flow for each",
      "Distinguish a persuasive design from a coercive one",
      "Apply the fairness test to a real decision",
    ],
    series: "Companion articles",
    order: 1131,
    author: AUTHOR,
    cover: "/images/blog/dispute-documents-table.jpg",
    coverAlt: "Documents spread across a table beside a pen and a pair of glasses.",
    body: [
      p(
        "Manipulative interface design is rarely the work of someone deciding to be dishonest. It is usually the accumulation of small choices, each made to improve one number, none examined as a whole. That is why auditing your own product finds more than auditing someone else's.",
      ),
      h2("The test that settles it"),
      p(
        "Would the person still consider this interaction fair if they understood exactly how it was designed to influence them? Not whether it works, and not whether it is legal. Fair.",
      ),
      p(
        "Most dark patterns are not illegal. That is why the question has to be about fairness rather than compliance, and why a compliance checklist will pass an interface that people resent.",
      ),
      h2("Seven to look for"),
      table(
        ["Pattern", "What it looks like", "The cost"],
        [
          ["Roach motel", "Joining takes one screen; leaving takes five", "Time and money"],
          ["Hidden cost", "Fees appear at the last step", "Money, after commitment"],
          ["Confirmshaming", "'No thanks, I prefer losing money'", "Dignity, and informed choice"],
          ["Preselection", "Add-ons ticked by default", "Money for the inattentive"],
          ["False urgency", "A countdown that resets", "A decision made under pressure"],
          ["Obstruction", "Cancellation by phone only", "Time, deliberately"],
          ["Privacy maze", "Ten toggles, all on, deeply buried", "Control over personal data"],
        ],
        "Seven patterns. Each one converts a person's inattention into a benefit for the business.",
      ),
      h2("The cancellation flow is the honest test"),
      p(
        "If you want to know an organisation's real position on this, cancel something. A flow that requires a phone call, during office hours, with a retention offer at each step, tells you what the sign-up page was really for.",
      ),
      p(
        "The symmetry rule is a good starting policy: leaving should cost no more effort than joining. Not identical screens, but comparable effort. If joining is two clicks and leaving is a phone call, the difference is the business model.",
      ),
      fig(
        "/images/blog/dispute-documents-table.jpg",
        "Paperwork spread across a table beside glasses and a pen.",
        "Fairness is easier to check on paper than in a working product. Draw the whole flow, including the exit.",
      ),
      h2("Auditing your own product"),
      p(
        "Draw one flow end to end: the decision, the commitment, the use, and the exit. Then check four things at each step.",
      ),
      ul([
        "Is the default option the one that benefits the person, or the one that benefits you?",
        "Is every cost visible before the commitment, in the same currency and the same unit?",
        "Is the declining option phrased neutrally, or is it made to feel like a mistake?",
        "Can the person undo this later, with the same effort it took to do?",
      ]),
      p(
        "The fourth is the one that finds the most. Reversibility is what separates a product people recommend from one they warn others about, and it is rarely designed deliberately — it is simply the thing nobody thought about.",
      ),
      h2("Persuasion is not the problem"),
      p(
        "There is a real difference between making a good thing attractive and making a bad choice hard to avoid. Recommending a product you believe in, ordering information so the useful option is easy to find, or explaining a benefit clearly are all legitimate.",
      ),
      p(
        "The distinction is whether the person ends up with an accurate understanding of what they agreed to. A design that leaves them surprised later, when they check their statement, has failed that test regardless of how it was justified internally.",
      ),
      h2("If this went wrong"),
      p(
        "If you have shipped something you now consider unfair, fix the flow before you write an apology, and say what changed rather than explaining the intention behind it. If a growth experiment improved a metric and made the exit harder, re-run it with effort-to-leave as a guardrail metric; the improvement usually disappears. If you cannot tell whether a pattern is manipulative, describe it out loud to someone outside the company and watch their face.",
      ),
    ],
  },
  {
    slug: "speed-is-part-of-the-design",
    title: "Speed is part of the design",
    seoTitle: "Core Web Vitals: Measuring and Fixing a Slow Page",
    seoDescription:
      "A beautiful page that takes eight seconds to appear is a bad page. LCP, INP and CLS, what each one measures, and the three fixes that usually win on a first project.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Measure three things on a real phone: how long until the main content appears, how quickly it responds to a tap, and whether the layout jumps while loading. Good is under 2.5 seconds, under 200 milliseconds, and under 0.1. Images and fonts are almost always the first fix.",
    excerpt:
      "What Core Web Vitals actually measure, how to read them on your own site, and why images are usually the whole problem.",
    learningObjectives: [
      "Explain what LCP, INP and CLS each measure",
      "Measure a page on a phone rather than a laptop",
      "Fix the three most common causes of slowness",
      "Set a budget rather than pursuing speed in general",
    ],
    series: "Companion articles",
    order: 1132,
    author: AUTHOR,
    cover: "/images/blog/analyst-monitor-grid.jpg",
    coverAlt: "A monitor showing a dashboard of charts and performance indicators.",
    body: [
      p(
        "'Make it faster' is not actionable. A page is a collection of separate delays, and most of them are invisible from the desk where you built it. Three numbers turn the vague complaint into a list.",
      ),
      h2("The three numbers"),
      table(
        ["Metric", "What it measures", "Good"],
        [
          ["LCP", "How long until the main content is visible", "2.5 seconds or less"],
          ["INP", "How long the page takes to respond to a tap", "200 milliseconds or less"],
          ["CLS", "How much the layout shifts while loading", "0.1 or less"],
        ],
        "Three numbers, three different complaints a user would make: it took forever, it ignored me, and it moved as I tapped.",
      ),
      p(
        "They are measured on real visits, at the seventy-fifth percentile, not on your machine. That distinction matters: your phone on your wifi is not the situation these thresholds describe.",
      ),
      h2("LCP: the image that arrives last"),
      p(
        "The largest element in the first screenful is usually a heading or a hero image, and the metric measures when it finishes appearing. On most slow sites the cause is an image far larger than it is displayed.",
      ),
      p(
        "A photograph resized to 400 pixels wide by the browser after downloading 4000 pixels of it is the single most common performance problem on the web. Serving a correctly sized image, and telling the browser the dimensions before it loads, fixes more than any code change.",
      ),
      ul([
        "Serve images at the size they are displayed, not the size they were photographed.",
        "Say how wide and tall each image is, so the space is reserved before it arrives.",
        "Load the first-screen image immediately and everything below it later.",
        "Compress photographs; a quality setting around eighty is usually invisible.",
      ]),
      h2("INP: the tap that does nothing"),
      p(
        "Interaction to Next Paint measures the delay between a tap and the screen changing. A page can load quickly and still feel broken, because the tap is waiting behind work the browser is doing.",
      ),
      p(
        "The usual cause is too much happening at once: a long script running on load, an enormous list rendered in full, or an event handler doing synchronous work that could wait. The fix is to do less at the moment of the tap, and to show something immediately so the person knows they were heard.",
      ),
      fig(
        "/images/blog/analyst-monitor-grid.jpg",
        "A monitor displaying multiple panels of charts and status figures.",
        "Measure on a phone, on a real connection. A laptop on office wifi measures a situation your users are not in.",
      ),
      h2("CLS: the page that moves"),
      p(
        "Layout shift is measured by how far visible elements move unexpectedly. The experience is familiar: you go to tap a link and the page reflows, so you tap something else.",
      ),
      p(
        "Almost every cause is content that arrived after the space for it was decided. An image without dimensions, a web font that swaps and changes the width of every line, or a banner injected above the content. Reserve the space and the shifting stops.",
      ),
      h2("Set a budget"),
      p(
        "Pursuing speed in general never ends. Deciding that the home page must load in under two and a half seconds on a mid-range phone, and that no image may exceed a stated size, gives you something to fail.",
      ),
      p(
        "A budget also changes design conversations. When the hero image must be under a certain weight, the decision becomes which image rather than whether to optimise it, and that is a decision made once, early, instead of an argument after launch.",
      ),
      h2("If this went wrong"),
      p(
        "If your desktop score is good and your phone score is bad, the difference is usually payload: the same page downloads more than a mobile connection can carry quickly. If the page scores well and still feels slow, the numbers are averaged across visits and your own connection is worse than the average, so test with the network throttled. If a fix improves one metric and worsens another, it is usually an image moved rather than resized, which trades loading time for layout stability.",
      ),
    ],
  },
  {
    slug: "a-colour-system-that-means-something",
    title: "A colour system that means something",
    seoTitle: "Semantic Colour Tokens: Naming Colours by Role, Not Hue",
    seoDescription:
      "Six buttons in six slightly different blues is what happens without tokens. Name colours by what they do, not what shade they are, and light and dark themes come almost free.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Name colours by role — primary action, surface, border, success, warning, error — not by hue. Each role points at a value, and light and dark themes become two sets of values for the same names. Never use colour alone to carry meaning.",
    excerpt:
      "Why 'blue-500' is a worse name than 'action-primary', how themes fall out of the naming, and the colour-only failures that catch most beginners.",
    learningObjectives: [
      "Name colour tokens by role rather than hue",
      "Build light and dark themes from one token set",
      "Identify colour-only meaning in your own interface",
      "Assign status colours consistently across a product",
    ],
    series: "Companion articles",
    order: 1133,
    author: AUTHOR,
    cover: "/images/blog/designer-colour-swatches.jpg",
    coverAlt: "Printed colour swatches fanned out beside a notebook and pen.",
    body: [
      p(
        "Most first projects accumulate colours the way drawers accumulate cables. A blue for the header, a slightly different blue for the button because the header blue looked wrong there, a third for a link, and by month three nobody can say which blue is the brand.",
      ),
      p(
        "The cause is naming. When a colour is called something like 'blue-500', every new use is a judgement call about whether to reuse it. When it is called 'action-primary', reuse is the obvious choice.",
      ),
      h2("Roles, not shades"),
      table(
        ["Role", "What it is for"],
        [
          ["primary action", "The one thing you most want done on a screen"],
          ["surface", "Cards, panels, sheets — anything layered"],
          ["border", "Separation that does not need a shadow"],
          ["text primary", "Reading, at the size and weight it appears"],
          ["text secondary", "Supporting information, captions"],
          ["success, warning, error", "Status, assigned consistently and never decorative"],
        ],
        "Six roles cover most interfaces. Each is a promise about meaning, not a description of a shade.",
      ),
      h2("Two sets of values, one set of names"),
      p(
        "This naming produces themes almost accidentally. A dark theme is not a second design; it is a second column of values for the same names. Everything that refers to 'surface' changes at once, and nothing that refers to 'surface' needs to know which theme is active.",
      ),
      p(
        "The reason to do this early is that retrofitting it later is a large, mechanical, error-prone job. The reason to do it at all is consistency: buttons that disagree about their blue make a product feel assembled from parts.",
      ),
      h2("The contrast trap, again"),
      p(
        "Semantic naming makes the contrast failure easier to see and easier to fix. A status badge is usually a pale tint of a colour with text in that same colour, and the tint pulls the background towards white while the text stays where it was.",
      ),
      p(
        "The fix belongs in the token rather than in each badge. Define a separate text value for use on a tint, darken it until it passes, and every badge inherits the correction. That is what a design system buys you: one decision, everywhere.",
      ),
      fig(
        "/images/blog/designer-colour-swatches.jpg",
        "Colour swatches arranged on a desk with a notebook nearby.",
        "A palette is a set of decisions about meaning. If two colours mean the same thing, one of them is a mistake.",
      ),
      h2("Never rely on colour alone"),
      p(
        "Roughly one in twelve men has some form of colour-vision difference, and far more people will view your interface in bright sunlight or on a screen with a badly calibrated display. A red dot and a green dot are the same dot to a meaningful number of people.",
      ),
      p(
        "So status needs a second channel: a word, an icon, a shape, a position. 'Overdue' as text is unambiguous; 'overdue' as a red dot is a guess.",
      ),
      ul([
        "Pair every status colour with a label.",
        "Do not use colour as the only sign that a field has an error.",
        "Do not rely on a coloured underline to show which tab is active.",
        "Check a chart in greyscale; if the series are indistinguishable, the chart needs more than colour.",
      ]),
      h2("How many colours you actually need"),
      p(
        "Fewer than you think. A usable interface often needs one accent for action, a background, a surface, two text values, a border, and three status colours. Everything else is a tint or a shade of one of those.",
      ),
      p(
        "The discipline that helps is refusing to add a colour until you can say which role it plays. 'It needed to stand out more' is not a role; it is a hierarchy problem, and the fix is usually size, weight or space rather than another hue.",
      ),
      h2("If this went wrong"),
      p(
        "If your interface has drifted into inconsistent colours, do not repaint it by hand. List every colour in use, group them by the job they do, pick the best value in each group, and then replace. If a success colour and a primary action colour are nearly identical, users will read one as the other; make the status colours distinct from the brand colour or move status onto an icon and a word instead.",
      ),
    ],
  },
  {
    slug: "designed-for-a-thumb",
    title: "Designed for a thumb, not a mouse",
    seoTitle: "Touch Targets and Android Conventions: What Changes on Mobile",
    seoDescription:
      "A mouse aims precisely; a thumb does not. What changes when the primary input is a finger — target size, placement, keyboard behaviour, and the Back button everyone forgets.",
    category: "graphic-ui-design",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Make every touch target at least 44 pixels on the web and 48 density-independent pixels on Android, put frequent actions within thumb reach, keep the keyboard from covering the field being typed in, and make the system Back button behave the way people expect.",
    excerpt:
      "Four differences that break a desktop design on a phone: target size, reach, the keyboard, and the Back button. Each has a specific fix.",
    learningObjectives: [
      "Measure and correct touch target size",
      "Place frequent actions within one-handed reach",
      "Handle the on-screen keyboard without hiding the field",
      "Make system Back behave predictably",
    ],
    series: "Companion articles",
    order: 1134,
    author: AUTHOR,
    cover: "/images/blog/customer-pointing-phone-camera-at-screen.jpg",
    coverAlt: "A person holding a phone and pointing a finger at the screen.",
    body: [
      p(
        "A design made on a laptop and squeezed onto a phone keeps the layout and loses the interaction. A mouse moves a cursor with precision and a finger is an oval that covers whatever it touches, so a control that was easy to hit becomes a test of aim.",
      ),
      h2("One: size the target, not the icon"),
      p(
        "The instruction is about the target, not the glyph. A twenty-pixel icon can sit inside a forty-eight pixel touch area, and that is usually the right answer: the icon stays visually light, the thing you can hit is generous.",
      ),
      p(
        "The failures are almost never the main button. They are the close icon in a corner, the delete action on a list row, the secondary link beside a primary one, and anything placed close enough to its neighbour that a slight miss triggers the wrong thing.",
      ),
      ul([
        "At least 44 pixels on the web, 48 density-independent pixels on Android.",
        "Leave space between adjacent targets; two large targets touching are still one ambiguous area.",
        "Extend a small icon's hit area with padding rather than making the icon bigger.",
        "Check the row actions in a list, where targets are smallest and closest.",
      ]),
      h2("Two: reach, not just size"),
      p(
        "A phone is mostly held in one hand, and the thumb sweeps an arc from the bottom corner. The top of the screen is the hardest place to reach and the bottom is the easiest, which is why frequent navigation sits at the bottom on Android and rarely at the top.",
      ),
      p(
        "The test costs nothing: use your own app one-handed, standing up, holding something in the other hand. Controls you could reach at a desk become a stretch, and the ones in the top corners become a two-handed operation.",
      ),
      fig(
        "/images/blog/customer-pointing-phone-camera-at-screen.jpg",
        "A hand holding a phone with a finger reaching toward the screen.",
        "The thumb covers what it touches. Size and spacing are about accuracy, not appearance.",
      ),
      h2("Three: the keyboard covers half the screen"),
      p(
        "When someone taps a field near the bottom of a form, the on-screen keyboard rises and covers it. If the page does not adjust, they type blind, guessing at what they have entered.",
      ),
      p(
        "The fix is to keep the focused field visible: scroll it into view above the keyboard, and do not use a fixed footer that sits under the keyboard and swallows the field. Test it on a real phone, because the keyboard height differs by device and by language.",
      ),
      h2("Four: Back is a system control"),
      p(
        "On Android, Back is part of the operating system, not your app. People press it without looking, and they expect it to undo the last navigation. If your app intercepts it, or if it exits when the person expected to go back one screen, that is a bug in their hands even if it is correct in your code.",
      ),
      p(
        "The two reliable rules: Back should return to the previous screen, and Back from the first screen should exit. Any exception needs a strong reason, such as an unsaved form, and even then it should ask rather than decide silently.",
      ),
      p(
        "There is a related habit worth adopting on the web: preserve scroll position and entered data when someone goes back, because a form that empties itself on Back is worse than one that never loaded.",
      ),
      h2("The check that finds all four"),
      p(
        "Install your own app on a cheap Android phone with a large system font setting, use it one-handed, with the keyboard open, and press Back repeatedly. Almost every mobile-specific problem appears in that five minutes, and none of them appear on a desktop browser window narrowed to phone width.",
      ),
      h2("If this went wrong"),
      p(
        "If people tap the wrong row action, the targets are too close together and the risky one should move rather than shrink. If a form seems to submit empty fields, the keyboard is probably covering the field and the person is typing into nothing; scroll the focused field into view. If users say the app exits unexpectedly, Back is being intercepted. If everything feels cramped, the layout was designed for a wider screen and the spacing scale has not been adapted for touch.",
      ),
    ],
  },
  {
    slug: "the-security-checks-that-matter-first",
    title: "The security checks that matter first",
    seoTitle: "Security for AI-Built Apps: Seven Checks Worth Doing Today",
    seoDescription:
      "AI tools optimise for a working demo, which is not the same as a safe one. Seven checks that catch the failures common in generated projects, in the order worth doing them.",
    category: "cybersecurity",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "Check seven things: secrets in shipped code, permission checks on the server, dependencies with known flaws, error messages that leak internals, input that reaches a query, rate limits on anything costly, and whether you can recover from a breach. None of them requires being a security specialist.",
    excerpt:
      "Seven checks, ordered by what they would cost you. Written for someone who built an app with AI and needs to know which risks are real and which can wait.",
    learningObjectives: [
      "Find secrets accidentally shipped to the browser",
      "Confirm a permission check runs server-side",
      "Read a dependency vulnerability report",
      "Decide which security work cannot wait",
    ],
    series: "Companion articles",
    order: 1135,
    author: AUTHOR,
    cover: "/images/blog/backup-codes-paper.jpg",
    coverAlt: "Recovery codes printed on a piece of paper beside a laptop.",
    body: [
      p(
        "A tool optimising for a working demo makes different choices than a tool optimising for a safe one. The demo needs to appear finished; the safe version needs to hold when someone tries to break it. Those are not the same objective, and the gap between them is where most incidents begin.",
      ),
      p(
        "This is not a security audit and cannot replace one. It is the seven checks that catch the failures common enough to be worth looking for on any app, in the order that reflects what they would cost you.",
      ),
      h2("One: secrets in the code that ships"),
      p(
        "Anything in the code sent to the browser is public. That includes a key written into a file that the bundler includes, an environment variable whose name begins in a way that makes it available to the client, and a credential pasted into a component.",
      ),
      p(
        "The test is quick. Open your live site, view the page source and the script bundles, and search for 'key', 'secret', 'token' and 'password'. Anything you find is already published. Then rotate it, because deleting it is not enough if it has been live.",
      ),
      h2("Two: permissions enforced where the data lives"),
      p(
        "A hidden button is an interface decision. If the request it would send is unguarded, anyone can send that request. The test is the two-account test: sign in as one, note a record's address, sign in as the other, request it directly.",
      ),
      h2("Three: dependencies with known flaws"),
      p(
        "Modern projects install hundreds of packages, each with its own history. Automated tools compare your list against published vulnerabilities and tell you which are affected, which saves reading release notes by hand.",
      ),
      p(
        "Treat the report by severity and by reachability. A flaw in something you never call is a lower priority than one in the code that reads user input. Update the ones that matter this week; schedule the rest.",
      ),
      table(
        ["Check", "What it prevents", "Time"],
        [
          ["Secrets in shipped code", "Full compromise of a service", "30 minutes"],
          ["Server-side permissions", "One user reading another's data", "1 hour"],
          ["Dependency review", "Exploits that already have a patch", "20 minutes"],
          ["Error message review", "Leaking table names and file paths", "20 minutes"],
          ["Input handling", "Injected queries and scripts", "1 hour"],
          ["Rate limits", "Costs and account enumeration", "30 minutes"],
          ["Recovery plan", "An incident becoming a permanent loss", "1 hour"],
        ],
        "Seven checks, ordered by cost. The top two are the ones that appear in real incidents.",
      ),
      h2("Four: error messages that leak"),
      p(
        "A raw database error on a public page tells an attacker the table names, the query shape and often the exact failure. It tells a normal user nothing useful.",
      ),
      p(
        "So error text should differ by audience: the person gets a sentence about what happened and what to do, and the detail goes to your logs. That is a change in one place, usually, and it fixes both the leak and the usability problem.",
      ),
      fig(
        "/images/blog/backup-codes-paper.jpg",
        "Printed recovery codes on paper beside a laptop keyboard.",
        "Recovery is part of security. A breach you can reverse is an incident; one you cannot is an ending.",
      ),
      h2("Five: input that reaches a query"),
      p(
        "The failure is old and still common: text from a form concatenated into a database query, so the text becomes part of the instruction. The defence is equally old: parameterised queries, which treat input as a value and never as code.",
      ),
      p(
        "You do not need to write these by hand if you use a database library, because it does this by default. You do need to check that generated code has not bypassed the library by building a query string itself.",
      ),
      h2("Six: rate limits on anything costly"),
      p(
        "Anything that costs money, sends a message, creates an account or can be tried repeatedly needs a limit. Without one, a login form becomes a place to test a list of passwords, and a sign-up form becomes a way to send a thousand emails on your account.",
      ),
      h2("Seven: a recovery plan you have tested"),
      p(
        "Decide what you would do if a credential leaked and whether you can restore data from yesterday. Then test the restore once, on a copy, because a backup nobody has restored is a hope rather than a capability.",
      ),
      h2("What this does not cover"),
      p(
        "Anything handling payments, health information or identity needs a proper review by someone who does that work. Passing these seven checks and a test suite is not evidence of security; it is evidence that the common mistakes have been looked for.",
      ),
      h2("If this went wrong"),
      p(
        "If you find a live secret, rotate it before investigating how it leaked, and check the service's logs for use you did not make. If a user can see another user's data, take the feature down rather than patching it in place, and tell the affected people honestly rather than waiting for certainty about the scope. If a dependency exploit is reported in something you use, the fastest safe move is usually to update, not to reason about whether you are affected.",
      ),
    ],
  },
  {
    slug: "how-to-keep-getting-better",
    title: "How to keep getting better without chasing every tool",
    seoDescription:
      "The field moves weekly and most of it does not concern you. A sustainable learning practice: one project, one log, one person to explain it to, and a quarterly review of what to ignore.",
    category: "career-workplace",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Improvement comes from finishing harder projects, not from watching more tutorials. Keep a log of decisions and failures, rebuild one old project each quarter, explain what you learned to one person, and ignore every tool you cannot yet justify needing.",
    excerpt:
      "A learning practice that survives a busy month: finish projects, write down what broke, teach one thing, and review what to ignore.",
    learningObjectives: [
      "Choose practice that builds capability rather than familiarity",
      "Keep a project log that is actually useful",
      "Evaluate a new tool against a need you can name",
      "Diagnose a plateau in your own progress",
    ],
    series: "Companion articles",
    order: 1136,
    author: AUTHOR,
    cover: "/images/blog/brightness-learner.jpg",
    coverAlt: "A learner adjusting the brightness of a laptop screen while reading.",
    body: [
      p(
        "There is a trap that catches most people who learn to build things: the field produces new tools faster than anyone can learn them, so learning starts to feel like keeping up. Following every announcement is a full-time activity that produces nothing you can show anyone.",
      ),
      p(
        "The alternative is unglamorous and works. Finish projects that are harder than the last one, write down what went wrong, explain it to someone, and review what you are deliberately ignoring.",
      ),
      h2("Capability comes from completed work"),
      p(
        "Watching someone build an app teaches you that it can be built. Building one teaches you where the difficulty actually is, and the difficulty is almost never in the part the tutorial spends time on.",
      ),
      p(
        "So the useful unit of practice is a finished, working thing that someone other than you has used. That constraint does more work than any curriculum, because it forces you to handle the unglamorous parts: the error nobody anticipated, the edge case, the deployment that fails at the moment you want to show someone.",
      ),
      h2("Keep a log"),
      p(
        "Four headings, written at the end of a session: what I decided, what works, what is broken, what is next. It takes three minutes and it saves the twenty-minute re-orientation at the start of the next session.",
      ),
      p(
        "It also accumulates into something more useful than memory. After a few months the log is a record of the mistakes you make repeatedly, which is the most actionable thing you can know about your own work.",
      ),
      table(
        ["Heading", "What goes there"],
        [
          ["Decided", "Choices and the reason, so you can revisit the reason"],
          ["Works", "What you verified, not what you built"],
          ["Broken", "Known issues, including the ones you are avoiding"],
          ["Next", "The one thing to start with, written for a tired person"],
        ],
        "Four headings. The third is the one people omit, and it is the one that keeps a project honest.",
      ),
      h2("Explaining is the test"),
      p(
        "Write a short explanation of something you learned, addressed to someone a step behind you. The places where the sentences will not form are the places the understanding is thin, and you will find them faster in writing than in conversation.",
      ),
      p(
        "It does not need an audience. The value is in the attempt, and consistency matters more than reach.",
      ),
      fig(
        "/images/blog/brightness-learner.jpg",
        "A person adjusting a laptop screen while reading from it.",
        "The tool is the least interesting variable. What you finish, and what you notice while finishing it, is the part that compounds.",
      ),
      h2("Judge a new tool against a need"),
      p(
        "Before adopting anything, finish the sentence: I need this because my current approach fails at a specific thing. If the sentence will not finish, the tool is entertainment, which is fine as long as it is not disguised as progress.",
      ),
      p(
        "The hedonic version of this is a useful discipline: pick one tool per category and revisit the choice quarterly rather than weekly. The category stays, the tool can change, and you stop re-learning the same layer of your stack every month.",
      ),
      h2("When progress stops"),
      p(
        "A plateau usually has one of three causes. You are doing work you can already do, in which case the next project needs to be harder rather than bigger. You are learning without producing, in which case the next thing should be finished and shown to someone. Or you are avoiding the part you find unpleasant, which is usually deployment, permissions or testing, and the avoidance is the ceiling.",
      ),
      p(
        "Rebuilding an old project is the cheapest diagnostic. It shows you what you now know that you did not, and it is often surprising in both directions.",
      ),
      h2("If this went wrong"),
      p(
        "If you have been learning for months and have nothing you can show, the projects are too large to finish; halve the scope until something ships. If you finish things and still feel unskilled, you may be building the same kind of project repeatedly, so change the problem rather than the tool. If you cannot remember why a decision was made, the log is the missing piece, and starting one today is enough.",
      ),
    ],
  },
  {
    slug: "what-free-actually-costs",
    title: "What free actually costs",
    seoTitle: "Free Tiers and Their Real Limits: What to Expect",
    seoDescription:
      "Every free plan has a ceiling, and the ceiling is usually in the terms rather than the pricing page. What to check before you build on a free tier, and when the upgrade is worth it.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Free tiers fail in four ways: they pause, they cap usage, they restrict commercial use, or they change terms. Read the terms before you build on one, choose tools whose limits you could live with, and expect to pay something once real people are using the thing.",
    excerpt:
      "Free is a real option and a temporary one. The four ceilings to check before you build on a free tier, and the point where paying becomes the cheaper choice.",
    learningObjectives: [
      "Identify the four ways a free tier limits you",
      "Read a pricing page for restrictions rather than price",
      "Estimate which limit you will hit first",
      "Decide when a paid plan is cheaper than the workaround",
    ],
    series: "Companion articles",
    order: 1137,
    author: AUTHOR,
    cover: "/images/blog/money-two-accounts.jpg",
    coverAlt: "Two accounts or budgets laid out side by side for comparison.",
    body: [
      p(
        "You can build and launch a working application without paying for hosting, a database or a domain, and that is genuinely remarkable. It is also temporary, and the way it ends is worth understanding before you depend on it.",
      ),
      p(
        "Free tiers are not charity. They are a customer acquisition cost, priced to convert you at the moment when switching is most expensive. Knowing that does not make them a trick; it makes them something to plan around.",
      ),
      h2("The four ceilings"),
      table(
        ["Ceiling", "How it appears", "When it bites"],
        [
          [
            "Pausing",
            "An idle database suspended after a quiet week",
            "The morning someone finally visits",
          ],
          ["Caps", "A usage allowance per month", "In the middle of a busy day"],
          ["Terms", "Personal or non-commercial use only", "When you invoice your first client"],
          ["Change", "The plan is revised at short notice", "Whenever it suits the company"],
        ],
        "Four ceilings. The first looks like an outage, the third like a legal problem.",
      ),
      h2("Pausing is the one that embarrasses you"),
      p(
        "Several free databases suspend a project after a period without activity. The suspension is not a crash and it is not data loss, but to the person visiting your link it is indistinguishable from the app being broken.",
      ),
      p(
        "If you are showing work to a client, a class or an employer, this matters more than the storage limit. Either keep the project awake, upgrade for the period you are showing it, or expect to explain a delay.",
      ),
      h2("Caps are predictable, so predict them"),
      p(
        "A monthly allowance is easy to reason about once you know your own numbers. A page visited a hundred times a day is three thousand visits a month; whether that fits depends on what the plan counts, which is usually requests or bandwidth rather than visits.",
      ),
      p(
        "The useful habit is to write the number down before launch: this plan allows X, I expect Y, therefore I have headroom. When you exceed it you will know whether the growth is good news or a problem to solve that day.",
      ),
      fig(
        "/images/blog/subscriptions-list.jpg",
        "A list of subscriptions displayed on a screen, each with a monthly cost.",
        "The total of the free tiers you eventually upgrade is the real cost of the stack. Add it up before you commit.",
      ),
      h2("The commercial-use clause"),
      p(
        "This is the ceiling beginners miss, because it is in the terms rather than on the pricing page. Some hosting plans are for personal projects only, which means a site that earns money is outside the plan, even if the plan technically supports it.",
      ),
      p(
        "Read the section on permitted use before you take a paying client onto a free tier. It is a short read and it prevents an awkward conversation later, either with the client or with the platform.",
      ),
      h2("When paying is the cheaper choice"),
      p(
        "The upgrade is worth it when the workaround costs more than the plan. Keeping a project awake by hand, splitting a workload across two free services, or rebuilding after a limit change are all real costs, paid in the currency you have least of.",
      ),
      p(
        "The other case is trust. If a client is paying you, a small monthly fee for stable hosting is not an expense; it is part of delivering what you sold. Charging for work and hosting it on something that may pause is the kind of economy that ends a relationship.",
      ),
      p(
        "There is a related economy worth resisting: collecting free accounts. Each service you sign up to is a thing to maintain, a set of terms to remember and a limit you may hit at an inconvenient moment. A stack of three services you understand beats a stack of nine you are trialling.",
      ),
      h2("What to actually budget for"),
      p(
        "If you are going to spend anything on a first project, the order that returns most is a domain, then stable hosting, then anything else. A domain is the one cost that never gets cheaper by waiting, because it is the thing people share and remember, and losing it means losing every link anyone saved.",
      ),
      p(
        "Everything else can wait until a specific limitation is stopping something specific. That condition is worth holding to, because the alternative is paying monthly for capability you have not yet used, which is how a side project acquires a bill before it has a user.",
      ),
      h2("If this went wrong"),
      p(
        "If your site has stopped responding and nothing changed, check the provider's dashboard before debugging the code, because a suspended project looks exactly like an application failure. If you have put client work on a personal-use plan, move it rather than hoping, and tell the client what changed. If a free tier has just been revised, work out whether you are inside or outside the new limits before deciding, since the announcement is usually about the eventual price rather than the immediate one.",
      ),
    ],
  },
  {
    slug: "quoting-for-your-first-piece-of-work",
    title: "Quoting for your first piece of work",
    seoTitle: "How to Price Your First Website or App Project",
    seoDescription:
      "The number you quote decides the project. How to scope before pricing, what to charge for changes, and the three mistakes that turn a profitable job into unpaid overtime.",
    category: "business-freelancing",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Price the scope, not the hours you hope it takes. Agree in writing what is included, what a change costs, and what happens if the client adds a requirement later. A quote without those three is an open-ended promise.",
    excerpt:
      "Scope first, then a number. The three things a quote must contain, and why the cheapest quote in the room usually becomes the most expensive project.",
    learningObjectives: [
      "Scope a project before naming a price",
      "State what changes cost and when",
      "Recognise an underpriced job before accepting it",
      "Put the agreement in writing without a lawyer",
    ],
    series: "Companion articles",
    order: 1138,
    author: AUTHOR,
    cover: "/images/blog/quote-message-phone.jpg",
    coverAlt: "A phone showing a message with a quoted price for work.",
    body: [
      p(
        "The first quote is usually wrong, and it is wrong in the same direction: too low. Not because the person is bad at estimating, but because they price the work they can imagine and forget the work they cannot.",
      ),
      p(
        "That forgotten work has a shape. It is the client changing their mind, the content that arrives late and incomplete, the third round of revisions nobody counted, and the deployment that reveals a problem on someone else's phone.",
      ),
      h2("Scope before price, always"),
      p(
        "A price is a statement about a defined thing. Without the definition, the number is an opinion, and the client will treat it as a ceiling while you treat it as a starting point.",
      ),
      p(
        "So write the scope first: the pages or screens, the features, the content you are supplying, the content they are supplying, and how many rounds of changes are included. That list is the contract, whether or not anyone calls it one.",
      ),
      table(
        ["In the quote", "Why it protects you"],
        [
          ["What is included, listed", "Stops the scope drifting one small favour at a time"],
          ["What is not included", "Turns a future request into a conversation, not an argument"],
          ["Rounds of revision", "Bounds the thing people most often want unlimited"],
          ["Cost of a change", "Makes additions a decision rather than a resentment"],
          ["Payment terms and dates", "Prevents the finished work becoming the leverage"],
        ],
        "Five lines. Each one exists because someone has been burned without it.",
      ),
      h2("The three mistakes"),
      p(
        "The first is quoting before scoping, which produces a number attached to a feeling. The second is quoting for the version you can build quickly, rather than the version that survives contact with a real user, which is usually two to three times the work.",
      ),
      p(
        "The third is the one that costs most: treating changes as included because the client is nice and the changes seem small. They are small individually and enormous in aggregate, and the person who accepts them teaches the client that they are free.",
      ),
      fig(
        "/images/blog/ledger-weekly.jpg",
        "A weekly ledger with handwritten figures and totals.",
        "Estimate in ranges, then quote at the top of the range. The difference is the work you have not imagined yet.",
      ),
      h2("How to name a number"),
      p(
        "Estimate the work in ranges rather than single figures: this part is two to three days, that part is one. Add them, then quote toward the top of the total, because the surprises are almost never pleasant ones.",
      ),
      p(
        "If you have no history to estimate from, say so and price the first phase only. A paid discovery stage, even a small one, is honest: it buys you the information to quote the rest properly, and it tests whether the client is serious before you have invested a week.",
      ),
      h2("Getting it in writing"),
      p(
        "It does not need to be a contract drafted by a lawyer. A message that lists the scope, the price, the number of revisions, the cost of extra work and the payment schedule, and that the client replies to confirming, is worth more than a vague verbal agreement and costs twenty minutes.",
      ),
      p(
        "The reply is the important part. An agreement that only exists on your side is easy to reinterpret later, politely and sincerely, by someone who remembers a different conversation.",
      ),
      p(
        "There is one more number worth knowing: what a day of your time is worth. Not what you hope to earn per hour, but what you would need to charge to make the project worth taking instead of the other things you could be doing. Without that figure you cannot tell whether a job is small or whether it is cheap.",
      ),
      h2("The cheapest quote is a warning"),
      p(
        "When several people quote for the same work and one number is far below the rest, that number usually means the work has been underestimated rather than that it will be done efficiently. The project then either runs out of money halfway or the person absorbs a month of unpaid evenings, and both outcomes are worse than a higher price agreed at the start.",
      ),
      p(
        "Saying this out loud to a client is uncomfortable and it builds the thing you actually need: a reputation for quotes that hold. A person who has been surprised once by your invoice will check every number you give them afterwards.",
      ),
      h2("If this went wrong"),
      p(
        "If you have already quoted too low, the honest move is to finish what you agreed and change the process next time, unless the scope has genuinely grown, in which case say so early and in writing rather than absorbing it silently. If a client keeps adding work, refer to the quote rather than your patience. If you are regularly underpricing, record the hours every project actually takes for three projects; the gap between estimate and reality is your correction factor, and it is usually more than you think.",
      ),
    ],
  },
  {
    slug: "invoicing-and-getting-paid",
    title: "Invoicing, and actually getting paid",
    seoTitle: "Freelance Invoicing Basics: Getting Paid Without Chasing",
    seoDescription:
      "The work is done and the money has not arrived. What an invoice must contain, why deposits exist, and the polite system that removes the need to chase anyone.",
    category: "business-freelancing",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Invoice the moment a milestone is met, not at the end. State what is being charged for, the amount, the due date and how to pay. Take a deposit before starting, and send a reminder on the due date rather than three weeks after it.",
    excerpt:
      "A polite, mechanical system for being paid: the five things an invoice needs, why a deposit is normal, and what to do when the date passes.",
    learningObjectives: [
      "Write an invoice that leaves no ambiguity",
      "Use a deposit to reduce the risk of non-payment",
      "Set terms that are easy to meet and easy to enforce",
      "Follow up without damaging the relationship",
    ],
    series: "Companion articles",
    order: 1139,
    author: AUTHOR,
    cover: "/images/blog/invoice-notebook-writing.jpg",
    coverAlt: "An invoice being written by hand in a notebook beside a laptop.",
    body: [
      p(
        "There is a stage in every freelance project where the work is finished, the client is delighted, and the money is somewhere else. Most of the difficulty in it is avoidable, and none of it requires being unpleasant.",
      ),
      h2("An invoice is a document, not a request"),
      p(
        "The difference matters. A request can be deferred politely. A document with a date and a reference can be processed, filed and paid, and it can be chased without embarrassment because the chasing is about the date rather than about the relationship.",
      ),
      table(
        ["On the invoice", "Why"],
        [
          ["A unique number", "So both sides can refer to the same thing"],
          [
            "What is being charged for",
            "So the person approving it can see what they are approving",
          ],
          ["The amount, in one currency", "Ambiguity here is where delays start"],
          ["The due date, stated as a date", "On receipt is an opinion; a date is a date"],
          ["How to pay, in specifics", "Account details, or a link, not a channel name"],
        ],
        "Five elements. A missing payment method is the most common cause of a slow payment.",
      ),
      h2("Take a deposit"),
      p(
        "A deposit is not a sign of distrust; it is standard practice, and it changes the shape of a project. It confirms the client is serious before you have spent a week, and it makes the final payment a smaller, easier conversation.",
      ),
      p(
        "Half at the start and half at delivery is common for small work. For a longer project, split it by milestone, so that payment accompanies something visible rather than a calendar date.",
      ),
      h2("Invoice at the milestone, not at the end"),
      p(
        "The habit of invoicing once at the very end concentrates all the financial risk in the moment when the client has least urgency and you have least leverage. Invoicing per milestone spreads the risk and gives you an early signal: a client who pays the first invoice promptly will pay the second.",
      ),
      fig(
        "/images/blog/invoice-delivery-document.jpg",
        "A printed invoice beside a delivery document on a desk.",
        "Send it on the day the milestone is met. An invoice that waits for a convenient moment reads as one that could have waited.",
      ),
      h2("On the due date, send the reminder"),
      p(
        "This is the part people avoid, and the avoidance is what turns a late payment into an awkward one. The remedy is to make the reminder unemotional and automatic: a short message on the due date saying the invoice is due today and asking whether anything is needed to process it.",
      ),
      p(
        "Most late payments are administrative rather than hostile: the invoice went to the wrong address, the approver was away, the payment run is monthly. A reminder on the day finds that out. A reminder three weeks later does too, with resentment added.",
      ),
      p(
        "There is a small administrative discipline that makes all of this work: keep the record in one place. A folder per client containing the quote, the invoice, the date it was sent, the date it was paid and the reference number. When someone asks a question about an invoice from four months ago, that folder answers it in a minute instead of an afternoon of searching messages.",
      ),
      h2("What to do about the awkward client"),
      p(
        "Some clients pay slowly, some pay when reminded, and a few need to be reminded every time. That is a fact about them rather than about your work, and the response that protects both the relationship and your income is consistency: the same terms, the same due date discipline, the same calm reminder on the day. Clients who know that the reminder always comes learn to pay before it does.",
      ),
      p(
        "The relationship that genuinely needs ending is the one where the delay is being used as leverage: payment held pending further work, or a final payment mysteriously tied to an unspecified list of improvements. That is not a late payment; it is a renegotiation after delivery, and the answer is to refer to the written scope rather than to absorb it.",
      ),
      h2("If this went wrong"),
      p(
        "If a payment is badly overdue, stop doing new work for that client and say so plainly, in writing, without accusation. If a client has paid nothing and the work is delivered, you have a decision rather than a system problem, and the honest lesson is that the deposit existed to prevent exactly this. If you are uncomfortable asking for money at all, put it in the written scope at the start, because agreeing terms while everyone is enthusiastic is far easier than raising them afterwards.",
      ),
    ],
  },
  {
    slug: "domain-names-dns-and-the-padlock",
    title: "Domain names, DNS and the padlock",
    seoTitle: "How Domains and HTTPS Work, in Plain Language",
    seoDescription:
      "What happens between someone typing your address and seeing your page. The three parts — the name, the directions, the certificate — explained without jargon.",
    category: "networking-hardware",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "A domain is the name you rent each year. DNS is the address book that turns the name into directions to a server. HTTPS is a certificate proving the server is who it claims, and it is now free. Three separate things, three separate expiry dates.",
    excerpt:
      "The name, the directions and the certificate: what each one is, what it costs, and which one you must never let lapse.",
    learningObjectives: [
      "Explain the difference between a domain, DNS and a certificate",
      "Point a domain at a host correctly",
      "Recognise the failure modes of each part",
      "Know which renewal you must never miss",
    ],
    series: "Companion articles",
    order: 1140,
    author: AUTHOR,
    cover: "/images/blog/domain-renewal-note.jpg",
    coverAlt: "A printed domain renewal notice beside a notebook and pen.",
    body: [
      p(
        "Three things sit between someone typing your address and seeing your page, and they are routinely confused with each other. Understanding the split makes every future problem much easier to place.",
      ),
      h2("The name you rent"),
      p(
        "A domain is a name leased from a registrar, usually annually. It is not bought, and it is not permanent: if it lapses, it becomes available to anyone, and losing it means losing every link anyone has saved and every email address built on it.",
      ),
      p(
        "That is why the renewal date is the single most important date in a small project's calendar. Turn on automatic renewal, keep the payment method current, and make sure the contact email is one you still read.",
      ),
      h2("The address book"),
      p(
        "DNS is what turns the name into directions. It is a set of records held in one place that say where requests for your name should go. Change the record, and the name points somewhere else.",
      ),
      p(
        "The practical consequence is that moving to a new host often does not mean moving the domain. You change one record and the name follows, which is why anyone advising you to transfer a domain when you only want to change hosting is creating work.",
      ),
      fig(
        "/images/blog/browser-address.jpg",
        "A web browser with the address bar visible at the top of the window.",
        "The address bar is the only place that tells you where you actually are. A link can say anything.",
      ),
      h2("The padlock"),
      p(
        "HTTPS means the connection is encrypted, so what passes between the browser and the server cannot be read in transit. The certificate that enables it is now free and automatic on most hosting, and its absence is a warning rather than a formality, because browsers mark unencrypted pages as not secure.",
      ),
      p(
        "The common misreading is that the padlock means the site is trustworthy. It means the connection is private and the certificate matches the name. A fraudulent site can have a padlock; what it cannot have is your name.",
      ),
      h2("The three failures"),
      table(
        ["Symptom", "Which part", "Typical cause"],
        [
          ["Name does not resolve at all", "DNS", "Record missing, or the domain lapsed"],
          [
            "Site loads on the host's address, not yours",
            "DNS",
            "Record not pointed, or not yet propagated",
          ],
          ["Certificate warning appears", "Certificate", "Expired, or issued for a different name"],
          ["Old site still shows after a move", "DNS caching", "The change has not propagated yet"],
        ],
        "Four symptoms and their part. Naming the part is usually the whole diagnosis.",
      ),
      p(
        "Two practical habits make the whole area less alarming. Keep the registrar account in a login you control, with the recovery email current, because the most common way people lose a domain is by losing access to the account that manages it rather than by forgetting to renew. And keep a note of which records you changed and why, since DNS is the part of a project that everyone touches once and then forgets.",
      ),
      h2("What a domain actually costs"),
      p(
        "The name itself is usually the cheapest recurring cost in a project, and it is worth paying a little more at a registrar that makes transfers and renewals easy. The renewal price matters more than the first-year price, because the first year is often a discount and the following ones are not.",
      ),
      p(
        "A certificate costs nothing on most hosting now, and paying for one is rarely necessary for a small site. If you are being charged for something described as an SSL certificate on a plan that already includes HTTPS, that is worth a question.",
      ),
      p(
        "One myth worth retiring: that a domain needs to be hosted where it was registered. It does not. The registrar holds the name, the records point elsewhere, and hosting and registration are independent choices. Being told otherwise is usually a sign that someone is trying to keep two parts of your project under one account for their convenience rather than yours.",
      ),
      h2("If this went wrong"),
      p(
        "If a change you made to DNS has had no effect, wait before changing it again: propagation takes time, and repeatedly editing records while waiting makes it impossible to tell which change did what. If your certificate has expired, renew it and check that automatic renewal is on, because a renewal that has to be remembered will eventually be forgotten. If you have lost a domain, contact the registrar quickly; there is often a grace period, and once it passes the name may be bought by someone else within days.",
      ),
    ],
  },
  {
    slug: "what-an-api-is",
    title: "What an API is, and how to use one without writing code",
    seoTitle: "APIs Explained for Non-Programmers",
    seoDescription:
      "An API is a defined way to ask another system for something. Once that lands, a huge amount of capability opens up. One concept, three examples, and how to read the documentation.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "An API is an agreed set of requests one system accepts from another, with a defined answer for each. You send a request to a specific address with specific inputs and get a structured answer back. That is the whole idea, and it unlocks services you could never build yourself.",
    excerpt:
      "The concept that unlocks the most capability per hour of learning: what an API is, why it exists, and what its documentation is telling you.",
    learningObjectives: [
      "Explain an API as an agreed set of requests and answers",
      "Read an endpoint description and identify its inputs",
      "Recognise what an API key is and why it is secret",
      "Decide when to use a service rather than build it",
    ],
    series: "Companion articles",
    order: 1141,
    author: AUTHOR,
    cover: "/images/blog/docs-browser.jpg",
    coverAlt: "A laptop screen showing technical documentation in a web browser.",
    body: [
      p(
        "Of everything in this series, the API concept returns the most capability per hour spent learning it. It is also explained badly almost everywhere, usually with a restaurant metaphor that leaves people able to repeat the analogy and unable to do anything.",
      ),
      h2("The plain version"),
      p(
        "An API is an agreed set of requests that one system accepts from another, with a defined answer for each. That is it. Not a language, not a library, not a product. An agreement about what you may ask for and what you will get back.",
      ),
      p(
        "The reason it exists is the same reason a menu exists. Without one, you would have to describe each dish to the kitchen and hope. With one, there is a fixed list, a fixed name for each item, and a predictable result.",
      ),
      h2("What a request looks like"),
      p(
        "A request has three parts: an address that names what you want, a method that says whether you are reading or writing, and sometimes inputs. The answer comes back structured, usually as text that a program can read directly.",
      ),
      table(
        ["Part", "Meaning", "Example in plain words"],
        [
          ["Address", "Which thing you mean", "The list of orders, or one order"],
          ["Method", "Reading or writing", "Fetch this, or create this"],
          ["Inputs", "What you are supplying", "A search word, an amount, a date"],
          ["Key", "Who is asking", "A secret that identifies your account"],
          ["Answer", "What comes back", "Data, or a status saying it worked"],
        ],
        "Five parts. Nearly every API documentation page is describing these five things.",
      ),
      h2("Keys are passwords with better manners"),
      p(
        "Most services give you a key so they can tell who is asking and bill or limit accordingly. A key is a credential and it is treated appallingly often, pasted into code that ships to a browser, committed to a public repository, or shared in a message thread.",
      ),
      p(
        "The rule is the one from every other part of security: a key that reaches the browser has been published. Keys belong on a server, or in a tool designed to hold them.",
      ),
      fig(
        "/images/blog/question-post-forum.jpg",
        "A question posted on a forum with several replies underneath.",
        "Most API problems are answered in the documentation. Reading it first is faster than asking, and teaches you to read the next one.",
      ),
      h2("How to read documentation"),
      p(
        "Documentation is usually organised the same way, and knowing the shape makes it navigable. There is a section on authentication, which tells you how to supply the key. There is a list of endpoints, each with its address, method and expected inputs. And there is a section on errors, which is the part people skip and the part that tells you what to do when it fails.",
      ),
      p(
        "Read the errors section before you build. It is short, and it converts a mysterious failure into a known response.",
      ),
      h2("When to use one rather than build"),
      p(
        "Anything you would otherwise build badly is a candidate. Payments, sending email, maps, file conversion, taking a card, verifying an identity: each is a system with years of edge cases behind it, and each is available as a request.",
      ),
      p(
        "The trade-off is dependency. Using a service means someone else's limits, prices and outages become part of your product. That is usually a good trade for a small team and a bad one for something central to your business, and knowing which you are choosing is the judgement.",
      ),
      p(
        "A useful habit is to treat an API as a series of questions you are allowed to ask. Before writing anything, list the questions: what are my orders, what is the status of this one, create a new one. Each of those maps to a documented endpoint, and the whole integration becomes a short list rather than a research project.",
      ),
      h2("Why this matters more than it sounds"),
      p(
        "Every app you admire is mostly other people's APIs. The map is not drawn by the app; the payment is not handled by the app; the message is not delivered by the app. What the app does is decide when to ask, what to do with the answer, and what to show when the answer is no.",
      ),
      p(
        "That is a genuinely useful thing to understand if you are building with AI, because it changes what you ask for. Instead of asking for a payment system, you ask to connect to one, and the work becomes a request, a confirmation and a failure case rather than a year of compliance.",
      ),
      h2("If this went wrong"),
      p(
        "If a request fails and the message is a number in the four hundreds, you are usually being told that something about the request was wrong: a missing key, a wrong address, a required input left out. A number in the five hundreds means the service failed rather than you. If you cannot tell which input is wrong, remove them one at a time; if the response is empty rather than an error, check whether you are reading the part of the answer you think you are.",
      ),
    ],
  },
  {
    slug: "backups-for-people-who-do-not-back-up",
    title: "Backups for people who do not do backups",
    seoTitle: "The Three-Copy Rule: A Backup Plan You Will Actually Follow",
    seoDescription:
      "Backups fail for one reason: nobody tests them. Three copies, one off-site, and a restore you have actually performed once. An hour now, against a permanent loss later.",
    category: "computer-basics",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Keep three copies of anything you cannot recreate: the working one, a copy on a different device, and a copy somewhere else. Then restore one of them once, deliberately, because a backup you have never restored is an assumption rather than a backup.",
    excerpt:
      "Three copies, one off-site, one tested restore. The minimum that survives theft, a dead drive, a corrupt file and a mistake you made yourself.",
    learningObjectives: [
      "Apply the three-copy rule to a real project",
      "Distinguish a sync from a backup",
      "Perform a test restore without risking live data",
      "Decide how often is often enough",
    ],
    series: "Companion articles",
    order: 1142,
    author: AUTHOR,
    cover: "/images/blog/backup-drives.jpg",
    coverAlt: "An external drive and a USB flash drive beside a laptop on a wooden desk.",
    body: [
      p(
        "Almost everyone who loses data had a backup plan. What they did not have was a backup. The distinction is the same one that matters in every other part of this series: the thing you assumed works is not the thing you tested.",
      ),
      h2("The three copies"),
      p(
        "Keep three copies of anything you could not recreate. The working copy, a copy on a different device, and a copy somewhere that is not your house. Each one covers a different failure.",
      ),
      table(
        ["Copy", "Survives", "Does not survive"],
        [
          ["Working copy", "Nothing on its own", "Disk failure, theft, deletion"],
          [
            "Local copy on another drive",
            "Disk failure, accidental deletion",
            "Theft, fire, flood",
          ],
          ["Off-site copy", "Theft, fire, flood, ransomware", "Your own neglect of it"],
          ["A tested restore", "Everything above", "Nothing, if you have actually done it"],
        ],
        "Three copies and one test. The fourth row is the one that turns a plan into a capability.",
      ),
      h2("A sync is not a backup"),
      p(
        "This is the misunderstanding that costs people the most. A folder that mirrors your work to another device is not a backup, because deleting a file deletes it in both places within seconds. Sync protects against a broken device; it does not protect against you.",
      ),
      p(
        "A backup is a version that persists after the original changed or disappeared. If the copy follows every change immediately, it will faithfully reproduce the mistake.",
      ),
      fig(
        "/images/blog/external-drive-copying-laptop.jpg",
        "An external drive connected to a laptop, copying files.",
        "Copy, do not move. A backup you created by cutting and pasting is just a relocation.",
      ),
      h2("Test the restore"),
      p(
        "Once, deliberately, restore a file from your backup to a different folder and open it. That one action answers every question the plan leaves open: is the copy readable, is it current, does it contain the thing you think, and do you know how to get it back.",
      ),
      p(
        "Do it on a copy rather than on live data, and do it now rather than during an emergency, because the emergency is not the moment to learn the interface.",
      ),
      h2("How often"),
      p(
        "As often as the amount of work you are willing to lose. If a day's work would hurt, back up daily, which for most people means automatic. The frequency matters less than the automation: a backup that depends on remembering is a backup that will stop in a busy week.",
      ),
      p(
        "The same rule applies to a database, with one addition: a dump that has never been restored is a file, not a backup. Most hosted databases will produce one on a schedule, and the question worth asking is not whether it exists but whether anyone has ever opened it.",
      ),
      h2("What is actually worth backing up"),
      p(
        "Not everything. Your code should already be somewhere else, which is what a remote repository is for. What genuinely needs a copy is the data that exists nowhere else: the database, the uploaded files, the configuration that took an evening to get right, and the credentials you cannot regenerate.",
      ),
      p(
        "Writing that list down is half the work, because it converts a vague anxiety into four items with locations. Most people discover, when they try, that they have three copies of the photographs and none of the thing that would actually be impossible to rebuild.",
      ),
      p(
        "There is one more failure worth naming: the backup that lives only on the device it is backing up. An external drive left permanently connected to the laptop is a second copy against disk failure and no protection at all against theft, a spilled drink, or ransomware that encrypts everything it can reach.",
      ),
      p(
        "Disconnecting it, or using one that copies over a network to somewhere else, is what makes the second copy do its job. It is a small habit and it is the whole difference between two copies and one.",
      ),
      h2("If this went wrong"),
      p(
        "If you have lost data and have no backup, stop writing to the drive. Deleted files are often recoverable until something overwrites them, and every further save reduces the chance. If your backup turns out to be empty or corrupt, the failure was in the monitoring rather than the copying, and the fix is a scheduled check that opens a restored file rather than one that reports success. If you have only a sync, treat it as no backup at all and add a version that keeps history.",
      ),
    ],
  },
  {
    slug: "reading-documentation-without-fear",
    title: "Reading documentation without fear",
    seoTitle: "How to Read Technical Documentation You Do Not Understand",
    seoDescription:
      "Documentation is not a book to be read in order. It is a reference with a shape, and once you know the shape you can find the one paragraph you need in a page you barely understand.",
    category: "web-development",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Do not read documentation front to back. Find the example first, work backwards to the description of the one thing you need, and check the errors section before you build. Skim the concepts section once so the vocabulary stops being a wall.",
    excerpt:
      "Four moves that turn an intimidating reference page into the one paragraph you needed: find the example, work backwards, read the errors, and skim the vocabulary.",
    learningObjectives: [
      "Navigate a reference page by example rather than by reading",
      "Extract the minimal usable snippet",
      "Use the errors section before writing code",
      "Recognise when documentation is genuinely bad and what to do",
    ],
    series: "Companion articles",
    order: 1143,
    author: AUTHOR,
    cover: "/images/blog/docs-learner.jpg",
    coverAlt: "A learner reading technical documentation on a laptop screen.",
    body: [
      p(
        "Documentation is the most underused free resource in software. It is also the most intimidating, because a reference page looks like it expects you to already know everything on it, and the beginning is usually a page of concepts before anything can be done.",
      ),
      p(
        "The mistake is reading it like a book. Documentation is not written to be read in order; it is written to be searched, and searching well is a skill with four moves.",
      ),
      h2("Move one: the example"),
      p(
        "Almost every well-written page has a code example, usually under a heading like Quickstart or Getting started. Go there first, before the prose, and copy it exactly. Getting something working teaches you more about a system in ten minutes than reading about it does in an hour.",
      ),
      p(
        "Working example in hand, you now have a reference point for every sentence that follows. The paragraph about configuration only makes sense once you have a thing that runs and stops running when you change the config.",
      ),
      h2("Move two: work backwards"),
      p(
        "You rarely need the whole page. Find the one line in the example that does the thing you want, then read only the description of that line and its inputs.",
      ),
      p(
        "Skimming the headings is part of this. Reference pages are usually organised by function, and a heading list tells you quickly which section you are in and how far you are from the one you want.",
      ),
      fig(
        "/images/blog/docs-learner.jpg",
        "Someone reading technical documentation on a laptop, with notes alongside.",
        "Copy the example first. Understanding is much easier once something runs.",
      ),
      h2("Move three: read the errors"),
      p(
        "Before building, find the errors section. It is usually short and it converts every future failure from a mystery into a known response.",
      ),
      table(
        ["Section", "Why it matters", "Read it when"],
        [
          ["Authentication", "Nothing works without it", "First, always"],
          ["Quickstart", "The fastest path to something running", "First"],
          ["Errors and limits", "Tells you what failure looks like", "Before you build"],
          ["Endpoints or reference", "The detail for each request", "As you need it"],
          [
            "Changelog",
            "What broke since the tutorial you followed",
            "When something that worked stops",
          ],
        ],
        "Five sections in the order a beginner should read them, which is not the order they appear.",
      ),
      h2("Move four: skim the vocabulary"),
      p(
        "One read of the concepts section, quickly, without trying to master it. The purpose is not comprehension; it is so the words stop being furniture. When you later meet the term in an error message, a single previous exposure makes it searchable.",
      ),
      p(
        "There is a related skill worth building alongside this one: recognising the difference between documentation and marketing. A landing page tells you a product is simple; the reference tells you what it does. When they disagree, the second is describing reality and the first is describing ambition.",
      ),
      h2("The one-minute reconnaissance"),
      p(
        "Before reading anything, spend a minute on the navigation. Find the search box, find the version selector, and find the table of contents. A documentation site with a version selector is telling you that behaviour changes between versions, which is why a tutorial written for last year's release sometimes fails silently.",
      ),
      p(
        "Then check the date on whatever you are reading. Undated references age invisibly, and a page describing a feature that has since been renamed is indistinguishable from one describing a feature that still exists.",
      ),
      p(
        "None of this requires understanding the subject. It is navigation, and it is the part that most people skip before concluding that the documentation makes no sense.",
      ),
      p(
        "One last thing: it is normal to read a documentation page three times and only understand it on the third, after you have broken something. That is not a sign of a bad reader; it is how reference material works. The first pass gives you vocabulary, the failure gives you a question, and the second pass answers it.",
      ),
      h2("If this went wrong"),
      p(
        "If the documentation seems to assume knowledge you do not have, it probably does, and the answer is usually one layer down: the thing you are using is built on something simpler, and the simpler documentation is more approachable. If a tutorial and the documentation disagree, believe the documentation, because tutorials age and references are maintained. If the documentation is genuinely bad, look for a working example in the project's own repository; real usage is often clearer than the prose about it.",
      ),
    ],
  },
  {
    slug: "when-the-ai-is-confidently-wrong",
    title: "When the AI is confidently wrong",
    seoTitle: "Checking AI Answers: How to Spot a Confident Mistake",
    seoDescription:
      "Wrong answers rarely announce themselves. A fluent explanation can be entirely false. Three checks that catch a plausible mistake before it reaches your project or your writing.",
    category: "ai-productivity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Check three things: whether the claim can be verified in a primary source, whether the explanation has a mechanism rather than only a description, and whether the specific numbers and names are real. Fluency, confidence and length are not evidence.",
    excerpt:
      "Why a wrong answer sounds exactly like a right one, and the three checks that separate them: primary source, mechanism, and specifics.",
    learningObjectives: [
      "Explain why wrong answers are stated confidently",
      "Verify a specific claim against a primary source",
      "Distinguish a description from a mechanism",
      "Know which claims must always be checked",
    ],
    series: "Companion articles",
    order: 1144,
    author: AUTHOR,
    cover: "/images/blog/verifying-with-two-sources.jpg",
    coverAlt: "Two sources open side by side for comparison while checking a claim.",
    body: [
      p(
        "A tool that produces language is not producing knowledge. It is producing text that fits the pattern of the question, and text that fits the pattern is indistinguishable, in tone, from text that is correct. That is the whole problem in one sentence.",
      ),
      h2("Why the tone does not help"),
      p(
        "Hedging is a rhetorical choice, not a signal of uncertainty. A model has no internal alarm that fires when it is wrong, because it is not checking against anything; it is continuing a passage that reads as though it were written by someone who knew.",
      ),
      p(
        "So the confidence you read is a property of the writing, not of the claim. This is why the most dangerous outputs are the plausible, detailed, well-organised ones about a topic where you cannot tell.",
      ),
      h2("Check one: can it be verified at the source?"),
      p(
        "A claim that matters must be traceable to something that exists: a specification, an official document, a statute, a manufacturer's manual. If the answer cites a source, open it. Citations are frequently invented or slightly wrong, and a reference that does not say what it is claimed to say is worse than no reference, because it looks like evidence.",
      ),
      p(
        "If there is no source, the claim is an opinion with good grammar. That is fine for advice and not fine for a fact someone will act on.",
      ),
      h2("Check two: is there a mechanism?"),
      p(
        "A description says what happens. A mechanism says why. 'This makes the page faster' is a description. 'This makes it faster because it removes a request that was blocking the first paint' is a mechanism, and a mechanism can be checked.",
      ),
      p(
        "The test is whether you can reason from the explanation to a case it did not mention. If the explanation only covers its own example, it is probably pattern-matching rather than understanding.",
      ),
      fig(
        "/images/blog/verifying-with-two-sources.jpg",
        "Two reference sources displayed side by side for cross-checking.",
        "Two independent sources, not one repeated. Agreement between copies of the same claim proves nothing.",
      ),
      table(
        ["Claim type", "How to check", "Risk if wrong"],
        [
          ["A number or price", "Primary source, dated", "High: budgets and plans"],
          ["A name or version", "Official listing", "High: instructions fail"],
          ["A procedure", "Try it on a copy", "High: damage or data loss"],
          ["A definition", "Authoritative reference", "Medium: misunderstanding"],
          ["A judgement", "Reason it out yourself", "Low, if labelled as advice"],
        ],
        "Numbers, names and procedures carry the most risk, and all three are the easiest things to invent.",
      ),
      h2("Check three: are the specifics real?"),
      p(
        "Invented detail concentrates in exactly the places that look most authoritative: a statistic, a quotation, a case reference, a section number, a version that never existed. These are cheap to generate and expensive to repeat.",
      ),
      p(
        "So a rule worth holding: any specific number, quotation or citation that you did not verify does not go into anything you publish, and does not become the basis of a decision. Describe the shape of the finding instead, or verify it.",
      ),
      p(
        "There is a second failure mode that looks like success: the answer that is correct in general and wrong for your situation. It describes how the thing usually works, in a version two releases old, on a platform that is not yours. Nothing about it is false and nothing about it applies.",
      ),
      h2("Where to put the check"),
      p(
        "The useful place for verification is not after the answer but before the action. A draft that gets checked costs a minute; a change that gets deployed on an unchecked draft costs whatever it breaks. So the rule that matters is not read carefully but verify before you act, because careful reading does not detect a well-written error.",
      ),
      p(
        "For writing, the equivalent is a source for every specific: every number, name, date and quotation either has one or is removed. That single discipline would prevent most of the corrections published across the web, and it is the reason the editorial rules for this site exist.",
      ),
      h2("If this went wrong"),
      p(
        "If you have published something wrong, correct it visibly rather than quietly, and say what changed, because a silent edit leaves every reader who saw the original still misinformed. If a mistake reached a live system, fix the system first and write the explanation second. If you keep being surprised by confident errors, the pattern to change is not the tool but the workflow: put a verification step between the answer and the action, and treat the answer as a draft rather than a result.",
      ),
    ],
  },
  {
    slug: "no-code-builder-or-real-code",
    title: "No-code, AI builder or real code",
    seoTitle: "Choosing Between No-Code, AI Builders and Hand-Written Code",
    seoDescription:
      "Three ways to build, three different ceilings. The decision is not about sophistication; it is about what you will need to change later, and who will be able to change it.",
    category: "web-development",
    articleType: "comparison",
    difficulty: "Beginner",
    quickAnswer:
      "Choose by what happens after launch. No-code suits fixed processes and non-technical owners. An AI builder suits a first working version you intend to own and edit. Hand-written code suits unusual requirements and long-term maintenance by someone who can read it.",
    excerpt:
      "A decision based on maintainability rather than trend: what each approach is genuinely good at, where each one stops, and the question that settles it.",
    learningObjectives: [
      "Match an approach to a requirement rather than to fashion",
      "Identify the exit cost of each option",
      "Recognise when a platform's limits will arrive",
      "Decide who will maintain the thing after you",
    ],
    series: "Companion articles",
    order: 1145,
    author: AUTHOR,
    cover: "/images/blog/apps-list.jpg",
    coverAlt: "A screen listing several applications with their icons.",
    body: [
      p(
        "The argument about these three approaches is usually conducted as a question of seriousness: real code for real engineers, tools for everyone else. That framing is unhelpful, because plenty of valuable software is built in tools and plenty of hand-written code is worse than the thing a tool would have produced.",
      ),
      p(
        "The useful question is not which is more advanced. It is what happens after launch, and more precisely what happens the first time something must change that the original approach did not anticipate.",
      ),
      h2("What each one is good at"),
      table(
        ["Approach", "Strong when", "Stops when"],
        [
          [
            "No-code",
            "The process is fixed and the owner is not a programmer",
            "A requirement falls outside the tool's model",
          ],
          [
            "AI builder",
            "You need a working version you can own and edit",
            "The behaviour needs precision the tool cannot express",
          ],
          [
            "Hand-written",
            "Requirements are unusual or long-lived",
            "You cannot read the code and must pay for every change",
          ],
        ],
        "Three strengths and three ceilings. All three are real and all three arrive eventually.",
      ),
      h2("The exit cost"),
      p(
        "Every approach has a cost to leave, and it is the number most comparisons omit. No-code platforms often hold your data and your logic together, so leaving means rebuilding rather than migrating. An AI builder that produces ordinary code has a low exit cost, because the code is the artefact. Hand-written code has a low exit cost in principle and a high one in practice if nobody else can read it.",
      ),
      p(
        "So ask, before choosing: if this has to move in two years, what moves and what is left behind? An answer of the data moves and the logic does not is worth knowing on day one rather than in year two.",
      ),
      fig(
        "/images/blog/website-preview-phone.jpg",
        "A website being previewed on a phone screen held in one hand.",
        "The prototype is the easy part. The question is who changes it in month six.",
      ),
      h2("Who maintains it"),
      p(
        "This is the question that settles most real decisions. A small business owner with a fixed booking process is well served by a tool they can adjust themselves; the same owner is badly served by hand-written code they must pay someone to touch.",
      ),
      p(
        "Conversely, a product with unusual logic and paying customers needs code that a developer can read. Being unable to change your own product because nobody understands it is a worse position than paying for a platform you could leave.",
      ),
      h2("The combination that usually works"),
      p(
        "Most sensible projects start in a tool to test whether anyone wants the thing, then move once the requirements have stopped moving. Building carefully for an audience that may not exist is the most common way effort is wasted; never moving because the prototype works is the second.",
      ),
      p(
        "The signal to move is specific rather than aspirational: you are paying for a workaround, you are refusing a customer because the platform cannot do it, or the tool's model no longer describes your product. Until one of those happens, the prototype is doing its job.",
      ),
      p(
        "One practical test of exit cost takes ten minutes: try to export your data before you need to. If the export is a spreadsheet you can open, the risk is low. If the export is a format only the platform reads, then leaving means reconstructing your records by hand, and that number belongs in the decision.",
      ),
      h2("The cost nobody prices"),
      p(
        "There is a hidden expense in every approach that does not appear on any pricing page: the cost of the change you cannot make. In no-code it is the requirement that falls outside the model. With an AI builder it is the behaviour that needs precision the tool keeps approximating. With hand-written code it is the developer you cannot find or afford.",
      ),
      p(
        "Naming that cost in advance makes the decision much less emotional. A business with a fixed process will never need the change that no-code cannot make, so the cost is zero and the platform is the right answer. A product that is likely to evolve will hit its ceiling within a year, and building there anyway is choosing to rebuild.",
      ),
      h2("If this went wrong"),
      p(
        "If you are stuck in a platform that cannot do what you now need, export the data first and confirm the export is complete before you start rebuilding, because that file is the only thing that definitely survives. If you built in code and cannot maintain it, the cheapest fix is documentation of the parts that matter rather than a rewrite. If you are choosing now and genuinely cannot decide, choose the option with the lowest exit cost; it is the decision you can most easily recover from.",
      ),
    ],
  },
  {
    slug: "testing-an-ai-tool-before-you-pay",
    title: "Testing an AI tool before you pay for it",
    seoTitle: "How to Evaluate an AI Coding Tool in One Hour",
    seoDescription:
      "Most tool comparisons are written by people who used each one for ten minutes. A one-hour test with your own real task tells you more than any review, and it costs nothing.",
    category: "ai-productivity",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Give the tool a real task from your own project, not a demo task. Watch four things: whether it asks a question before building, whether it can modify existing code without breaking it, what happens when it is wrong, and how much you can export.",
    excerpt:
      "A one-hour trial with your own work rather than the tool's example. Four things to watch, and the two that predict whether you will still be using it in a month.",
    learningObjectives: [
      "Design a trial task that represents real work",
      "Judge a tool by behaviour rather than by output quality alone",
      "Assess the cost of leaving",
      "Decide between a free tier and a paid plan honestly",
    ],
    series: "Companion articles",
    order: 1146,
    author: AUTHOR,
    cover: "/images/blog/learn-new-tool-screen.jpg",
    coverAlt: "A laptop screen showing a new software tool being learned.",
    body: [
      p(
        "Tool reviews are mostly useless for a specific reason: they test the tool on the tool's own example. Everyone's demo works. What you need to know is what happens when you bring your own mess, because that is the situation the tool will actually meet.",
      ),
      p(
        "The test below takes an hour, costs nothing, and produces a better answer than a week of reading comparisons. It also has a useful side effect: you learn what kind of tool you need, which narrows the field before you start.",
      ),
      h2("Use a real task"),
      p(
        "Pick something from your own work that you already understand and that is not a fresh start: adding a field to an existing form, fixing a layout that breaks on a phone, changing how a list is sorted. A tool that can extend working code is far more valuable than one that can generate a new project, because you will spend most of your time extending.",
      ),
      h2("Watch four things"),
      ul([
        "Does it ask before building, or produce a wall of code against a vague request?",
        "Can it change existing code without breaking what already worked?",
        "When it is wrong, does it diagnose or does it rewrite?",
        "Can you take the result somewhere else, or does the work live only inside?",
      ]),
      p(
        "The second and third are the ones that predict whether you will still be using it next month. Generating a first version is easy and most tools do it; changing something that already exists, and recovering from a mistake without destroying the project, is the work.",
      ),
      fig(
        "/images/blog/two-laptops-one-office.jpg",
        "Two laptops open side by side in a shared office.",
        "Run the same task in two tools and compare. The comparison is only meaningful if the task is yours.",
      ),
      h2("Judge the behaviour, not the demo"),
      table(
        ["Behaviour", "What it predicts", "Why it matters"],
        [
          [
            "Asks a clarifying question",
            "Will not build the wrong thing at scale",
            "Saves a rebuild",
          ],
          ["Reads before editing", "Can work on an existing project", "Most of your work"],
          ["Explains a failure", "You can learn from it", "Diagnosis versus guessing"],
          ["Exports plain code", "You can leave", "Your leverage later"],
        ],
        "Four behaviours. The first is the one people find annoying and later miss.",
      ),
      h2("The free tier is a real test"),
      p(
        "A free allowance is usually enough for one small project. That is genuinely sufficient to judge the four behaviours, and it is enough to find out whether the limits will annoy you: a daily message cap is fine for a weekend and intolerable for a week of steady work.",
      ),
      p(
        "What a free tier cannot tell you is how the tool behaves when a project is large, because large projects exceed the free allowance before they get large. If you are planning something substantial, budget for one paid month as the real test rather than judging from the free version and being surprised.",
      ),
      p(
        "There is a second test worth adding if you can: hand the tool a task it cannot do, and watch what it does. A tool that says it cannot, or that asks what you meant, is more useful than one that produces something plausible and wrong, because the first failure costs a minute and the second costs a day.",
      ),
      h2("What the price is really buying"),
      p(
        "Paid plans mostly buy three things: more messages, better models, and the ability to keep a project private. Of those, the third is the one that matters commercially, because a public project is a place where client work can leak. If you are working for anyone else, that is usually the reason to pay rather than the message limit.",
      ),
      p(
        "The message limit, by contrast, is usually a reason to work differently: fewer, larger, better-briefed requests rather than many small corrections. Learning that habit is worth more than the extra allowance, because it is what makes the output usable in the first place.",
      ),
      h2("If this went wrong"),
      p(
        "If you have already paid for something you do not use, cancel now and keep the export, because a subscription you have stopped using is a decision you have already made. If a tool worked well on demos and badly on your project, the difference is almost always the existing code: check whether it read the files before editing them. If two tools seem equal, choose the one whose output you could maintain by hand, because at some point you will have to.",
      ),
    ],
  },
  {
    slug: "reviewing-code-you-did-not-write",
    title: "Reviewing code you did not write",
    seoTitle: "How to Review AI-Generated Code as a Beginner",
    seoDescription:
      "Tidy code is not correct code. What to check first in generated code, in what order, and the four questions that find the problems a passing test suite will miss.",
    category: "web-development",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "Check four things in this order: where secrets live, where permission checks run, what happens on failure, and whether the code does what you asked rather than something adjacent. Formatting and style can wait forever.",
    excerpt:
      "Four checks in priority order for code you did not write. None requires reading every line, and all four find problems that a happy-path test will not.",
    learningObjectives: [
      "Prioritise what to review in unfamiliar code",
      "Locate credential handling and permission checks",
      "Read error handling for silent failures",
      "Compare the code against the request rather than against taste",
    ],
    series: "Companion articles",
    order: 1147,
    author: AUTHOR,
    cover: "/images/blog/crossed-out-draft-paper.jpg",
    coverAlt: "A printed page with corrections crossed out and notes written in the margin.",
    body: [
      p(
        "Generated code has a quality signal that misleads: it is usually consistent, formatted and commented, which reads as care. Consistency is produced by a language model as easily as correctness, and the two are unrelated.",
      ),
      p(
        "So the review needs to be aimed rather than thorough. You are not reading every line; you are checking the four things that go wrong invisibly, in an order that reflects what they would cost.",
      ),
      h2("One: where the secrets are"),
      p(
        "Search the whole project for the words key, secret, token and password. Then establish, for each hit, whether that file ships to the browser or runs on the server. Anything in the first group is public, whether or not it looks hidden.",
      ),
      p(
        "This check takes two minutes and it is first because the consequence is total: a leaked service key can cost money, expose data, or both, and no amount of correct code elsewhere compensates.",
      ),
      h2("Two: where the permission checks run"),
      p(
        "Find the places that decide what a person may do. Then ask of each: does it run where the data lives, or only where the interface is drawn? If the only check is a conditional that hides a button, there is no check.",
      ),
      p(
        "The code to look for is anything comparing a role or an owner near a data operation. If a request reads or writes a record and the obvious guard is somewhere else entirely, that is the finding.",
      ),
      fig(
        "/images/blog/suggesting-edits.jpg",
        "Tracked changes shown on a document with edits suggested in the margin.",
        "Compare the code with what you asked for. Taste is not the review; the brief is.",
      ),
      h2("Three: what happens on failure"),
      table(
        ["Pattern", "What it usually means"],
        [
          ["An empty catch block", "The failure is invisible and the user sees nothing"],
          ["A catch that logs and continues", "A partial write treated as success"],
          ["An error message built from the exception", "Internal detail shown to the person"],
          ["A fetch with no failure branch", "A spinner that never resolves"],
          ["A write with no confirmation", "A save the user cannot verify"],
        ],
        "Five patterns. All of them pass a test that only exercises the successful path.",
      ),
      h2("Four: does it do what you asked"),
      p(
        "This is the check people skip because it feels like it has been done. Re-read your own request and compare it to the code, item by item. Generated code frequently solves an adjacent problem: the right feature, a slightly different rule, a default nobody asked for.",
      ),
      p(
        "Those differences matter more than they look. A default sort that is not the one you specified is a product decision made by nobody, and it will be discovered by a user rather than by you.",
      ),
      h2("What you can ignore"),
      p(
        "Formatting, naming style, and comment density can wait indefinitely, because they cost readability rather than correctness. Debating them is a comfortable way to avoid the four checks above.",
      ),
      p(
        "A useful reading strategy for unfamiliar code: start at the edge and work inwards. Find the entry point for the feature, follow the request through the functions it touches, and stop when you reach the database. Reading in execution order is far faster than reading file by file, and it leaves you with a mental model of the flow rather than a memory of the syntax.",
      ),
      h2("Ask one question of every generated block"),
      p(
        "For each substantial piece, ask what would have to be true for this to be wrong. It is a small prompt that produces large findings: a check that assumes a field is always present, a loop that assumes a list is never empty, a date that assumes the same timezone.",
      ),
      p(
        "Those assumptions are where generated code fails in production, because the happy path was the only path in the request that produced it. You do not need to fix them all. You need to know which ones exist, so that when something breaks in a week you have a shortlist rather than a mystery.",
      ),
      h2("If this went wrong"),
      p(
        "If you have merged something you cannot explain, the fastest safe response is to reproduce its behaviour deliberately: run it, change one input, see what happens. Understanding a feature by observation is legitimate and much faster than reading unfamiliar code line by line. If a review finds nothing at all, you probably checked style; go back to the first two checks, which are where the expensive findings live.",
      ),
    ],
  },
  {
    slug: "when-to-stop-building-and-charge",
    title: "When to stop building and start charging",
    seoTitle: "When to Charge for Your Project Instead of Improving It",
    seoDescription:
      "There is a point where more building is avoidance. The four signals that you are ready to charge, and the uncomfortable truth that the first customer teaches you more than the next feature.",
    category: "business-freelancing",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Charge when one person can complete the main task without you explaining it, data survives a refresh, and you would be embarrassed rather than endangered if a stranger used it. Waiting for it to feel finished is waiting for a feeling that never arrives.",
    excerpt:
      "Four signals that the thing is ready to be sold or handed over, and why the next feature is usually a way of postponing the conversation with a customer.",
    learningObjectives: [
      "Judge readiness against criteria rather than confidence",
      "Recognise building as avoidance",
      "Set the smallest credible price",
      "Handle the first customer's disappointment without rebuilding",
    ],
    series: "Companion articles",
    order: 1148,
    author: AUTHOR,
    cover: "/images/blog/small-shop-owner-laptop.jpg",
    coverAlt: "A small shop owner working at a laptop behind a counter.",
    body: [
      p(
        "There is a stage in every project where the work stops being building and becomes postponement. It is comfortable, it looks like diligence, and it can last a year. The signs are specific: you are adding a fourth thing nobody asked for, polishing a screen with no users, or rewriting something that works because the code offends you.",
      ),
      p(
        "The cost is not the wasted hours. It is that the only information that would make the product good is held by people who have not used it yet, and they cannot use it while you are still building.",
      ),
      h2("Four signals of readiness"),
      table(
        ["Signal", "The test"],
        [
          ["A stranger can finish the main task", "Hand it over and say nothing"],
          ["Data survives", "Refresh, sign out, come back tomorrow"],
          ["Failure is explained", "Disconnect and read what it says"],
          ["You can recover", "You have a backup and know how to restore"],
        ],
        "Four signals. None is about completeness, and all four are about trust.",
      ),
      h2("The first one is the whole test"),
      p(
        "If someone in the intended audience can complete the main task without your narration, you have a product. If they cannot, you have a demo, and no amount of added features will change that, because the problem is in the explanation and the flow rather than in the feature list.",
      ),
      p(
        "Running that test costs an afternoon and produces a specific list of fixes. Building for another month produces a longer feature list and no information.",
      ),
      fig(
        "/images/blog/small-shop-owner-laptop.jpg",
        "A shop owner using a laptop at the counter of a small business.",
        "The first customer is the only reviewer whose opinion changes the product. Everyone else is guessing with you.",
      ),
      h2("What to charge the first time"),
      p(
        "The first price is rarely the right price, and it should still be a price. Something small and definite is better than free, because free attracts users who are not the customer and teaches you nothing about willingness to pay.",
      ),
      p(
        "A useful structure for a first engagement is a small fixed fee for a defined outcome, with the option to continue. It is easy to say yes to, it does not require you to predict a year, and it establishes that the work has a value before the relationship has a shape.",
      ),
      h2("Building is a way of avoiding the conversation"),
      p(
        "The reason postponement feels safe is that code has no opinions. A feature either works or it does not, and you control the test. A customer has opinions, some of them about things you built carefully, and hearing them is the uncomfortable part of the work.",
      ),
      p(
        "The reframe that helps: the customer's disappointment is the product specification you could not write yourself. Nobody can tell you what is wrong with an app they have never used, which is why the awkward conversation is the cheapest research available.",
      ),
      p(
        "There is a version of readiness that is worth explicitly rejecting: the version where everything is finished. Nothing you build will ever feel finished, because the last ten percent of any product is a list that grows while you work through it. Waiting for that feeling is not a strategy; it is a way of never having to be judged.",
      ),
      h2("What the first paying customer actually buys"),
      p(
        "They buy the thing, and you get three things worth more than the fee. A real set of expectations, which differ from the ones you invented. A real usage pattern, which is almost always narrower and stranger than you assumed. And a reason to stop guessing, because a bug that affects someone who paid is a bug you fix today rather than next month.",
      ),
      p(
        "That is why the first customer is worth chasing even at a price that feels too low. The point is not the revenue; it is that the conversation stops being hypothetical.",
      ),
      h2("If this went wrong"),
      p(
        "If the first customer is unhappy, resist the urge to rebuild immediately. Ask what they were trying to do and where it stopped, and fix that specific thing; most first complaints are about a missing explanation rather than a missing feature. If nobody will pay anything at all, that is information about the problem rather than the price, and the honest next step is to talk to the people you thought had it.",
      ),
    ],
  },
  {
    slug: "a-spec-a-developer-can-build-from",
    title: "A spec a developer can build from",
    seoTitle: "How to Write a Software Spec Without a Technical Background",
    seoDescription:
      "Most disagreements between clients and developers are specification failures. One page covering the flow, the data, the rules and the edge cases prevents most of them.",
    category: "business-freelancing",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "Write the user's journey step by step, the data the system must remember, and the rules that must always hold. Then add a list of what happens when things go wrong. That fourth section is the one developers are usually forced to guess.",
    excerpt:
      "Four sections, one page, no jargon. What a developer actually needs in order to build the thing you meant rather than the thing you described.",
    learningObjectives: [
      "Write a user journey a developer can follow",
      "List data and rules without technical vocabulary",
      "Specify failure behaviour before it is built",
      "Use the spec to settle disagreements later",
    ],
    series: "Companion articles",
    order: 1149,
    author: AUTHOR,
    cover: "/images/blog/writing-brief-notebook-laptop.jpg",
    coverAlt: "A notebook with a written brief beside an open laptop.",
    body: [
      p(
        "When a project disappoints, the conversation afterwards is almost always about a sentence that was never written. Not a technical failure, and rarely a disagreement about quality: a gap in what was agreed, filled by whoever was building.",
      ),
      p(
        "A spec closes that gap and does not require technical knowledge. It requires describing four things precisely, and the fourth is the one that is usually missing.",
      ),
      h2("One: the journey, step by step"),
      p(
        "Write what a person does, in order, in the present tense. Open the app, see a list of slots, choose one, enter a name, confirm, see a receipt. Each step is a sentence and each sentence is testable.",
      ),
      p(
        "The value is in the steps you would otherwise skip. What does the person see if there are no slots? What happens between choosing and confirming? When the receipt appears, what is in it?",
      ),
      h2("Two: the data"),
      p(
        "List the things the system must remember: the people, the bookings, the payments. For each one, list what must be recorded and what must never be lost. No field types, no table design, just the nouns and their facts.",
      ),
      p(
        "Add one sentence per thing about what it relates to: a booking belongs to a person and a slot. That sentence is often the difference between an afternoon and a fortnight, because relationships are the hardest thing to add later.",
      ),
      fig(
        "/images/blog/writing-brief-notebook-laptop.jpg",
        "A written project brief in a notebook beside a laptop keyboard.",
        "One page, in your own words. If it needs jargon to make sense, it is not yet clear.",
      ),
      h2("Three: the rules that must always hold"),
      p(
        "These are the promises the system makes regardless of what anyone types. Two bookings cannot take the same slot. A booking cannot be cancelled inside two hours. Only the owner sees the full list.",
      ),
      p(
        "Write them as sentences because they will be implemented as checks, and a sentence someone else can read is one they can implement correctly. This is also where security decisions live, which is why it is worth spending time here rather than on the layout.",
      ),
      h2("Four: what happens when it fails"),
      table(
        ["Failure", "What the spec should say"],
        [
          ["Wrong input", "The message shown, and whether entered data is kept"],
          ["Slot taken by someone else", "How the person is told and what they can do next"],
          ["No connection", "Whether the action queue or fails, and what is shown"],
          ["No permission", "Whether the item is hidden or shown as locked"],
          ["Payment declined", "What remains true afterwards, and where they go"],
        ],
        "Five failures. Left unspecified, each becomes a developer's guess and a client's complaint.",
      ),
      h2("What not to put in"),
      p(
        "Skip the technology, unless you have a genuine constraint such as an existing system it must talk to. Skip the colours. Skip the timeline for each item, which belongs in a plan rather than a specification.",
      ),
      p(
        "Also skip the phrase make it intuitive. It means something to you and nothing to the person building, and it will be resolved by their taste rather than yours.",
      ),
      h2("Using it afterwards"),
      p(
        "The spec's second job begins when something is questioned. Refer to the section rather than to memory, and when something genuinely was not specified, say so and decide it together. A spec that turns out to be wrong in one place is far more useful than one that was never written.",
      ),
      p(
        "There is one more section worth adding if the work involves other people's data: who may see what. Not the interface, the data. Two sentences covering who can read, write and delete each kind of record prevent the single most common security problem in small projects, and they belong in the specification rather than in a conversation after launch.",
      ),
      h2("How long it should be"),
      p(
        "One page for a small project, two for something substantial. Length is not the virtue; precision is. A four-page specification that describes the technology and leaves the failure states blank is less useful than a single page that does the opposite.",
      ),
      p(
        "Write it before the quote rather than after, because the scope of the spec is what you are pricing. Doing it in that order also reveals the parts you had not thought about while there is still time to ask, which is the entire reason to write anything down before anyone starts.",
      ),
      h2("If this went wrong"),
      p(
        "If the build does not match what you meant, check whether the spec described the outcome or the method; methods get reinterpreted and outcomes do not. If you are the developer and the client keeps changing their mind, the missing section is usually the failure behaviour, so write it now and confirm it. If nobody can agree on what is finished, the acceptance criteria were never written, and that is the section to add.",
      ),
    ],
  },
  {
    slug: "working-with-a-designer",
    title: "Working with a designer when you are not one",
    seoTitle: "Briefing a Designer: What to Ask For and What to Pay For",
    seoDescription:
      "A designer cannot fix an unclear product. What to bring to the conversation, what to ask for first, and the three artefacts worth paying for before you commission screens.",
    category: "business-freelancing",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Bring the problem, the users and the constraints, not a description of the screens. Ask for a flow and a layout before visuals. Pay for the small piece first — one screen or one flow — and only commission the whole thing once you trust the judgement.",
    excerpt:
      "What a designer needs from you, what to commission first, and why one paid screen teaches you more than three proposals.",
    learningObjectives: [
      "Brief a designer with problems rather than screens",
      "Sequence the work from structure to surface",
      "Judge a proposal by reasoning rather than by taste",
      "Avoid the redesign that fixes nothing",
    ],
    series: "Companion articles",
    order: 1150,
    author: AUTHOR,
    cover: "/images/blog/two-people-at-laptop-pointing.jpg",
    coverAlt: "Two people at a laptop, one pointing at the screen while explaining.",
    body: [
      p(
        "The commonest way a design commission disappoints is that the brief asked for screens. A designer given a list of screens produces attractive versions of the same wrong flow, and everyone concludes that design does not help.",
      ),
      p(
        "Design work goes in an order, and the order is what most people get wrong. Structure before appearance, flow before layout, layout before visual style. Commissioning the last one first produces something beautiful that nobody can use.",
      ),
      h2("What to bring"),
      ul([
        "Who uses this and what they are trying to finish",
        "What they do today instead, including the workaround",
        "The constraints: platform, budget, content you must include",
        "The three things that must be obvious on arrival",
        "What already exists, including the parts you like",
      ]),
      p(
        "That last item matters more than it sounds. A designer who knows what you already respect is working with your taste rather than against it, and the result is far likelier to be something you can maintain.",
      ),
      h2("The order to commission it in"),
      table(
        ["Stage", "What you get", "What it settles"],
        [
          ["Flow", "The steps and the decisions", "Whether the task is possible at all"],
          [
            "Wireframe",
            "Structure and content placement",
            "Whether anything belongs on the screen",
          ],
          ["Visual design", "Type, colour, spacing, components", "How it feels and reads"],
          ["Specification", "States, behaviour, edge cases", "Whether it can be built as drawn"],
        ],
        "Four stages. Each one is cheaper than the one after it and more expensive to skip.",
      ),
      h2("Why a flow first"),
      p(
        "A flow is usually a few boxes and arrows and it costs very little. Its value is that it exposes the decisions nobody wanted to make: what happens if the person has no account, what happens if the slot is taken, where does the confirmation go.",
      ),
      p(
        "Most of those questions are product questions rather than design questions, and they are much easier to answer on a page with arrows than in a finished screen with a deadline.",
      ),
      fig(
        "/images/blog/portfolio-design-spread.jpg",
        "A sketchbook showing several rough layout drawings for the same page.",
        "Rough work first. Three sketched layouts cost less than one polished screen and answer more.",
      ),
      h2("Judge the reasoning"),
      p(
        "When you are shown work, ask why each choice was made. A good answer connects the decision to a user, a task or a constraint. A weak one refers to current practice or to how it looks.",
      ),
      p(
        "You are not looking for a designer who agrees with you. You are looking for one who can explain a decision you initially disliked, because that is the person who will tell you when something you want is a mistake.",
      ),
      h2("What is worth paying for"),
      p(
        "Pay for the thinking, not the pixels. Anyone can produce a template; the value is in the structure and the states. If a proposal contains only finished screens and no flow or behaviour, you are buying decoration.",
      ),
      p(
        "And commission small first. One flow or one screen, paid properly, tells you how someone works, how they respond to a note, and whether their judgement suits your product. That is a much better trial than three free proposals.",
      ),
      p(
        "There is a second reason to start with the flow: it is the cheapest point at which to discover that the feature should not exist. A screen drawn for a step that turns out to be unnecessary costs a day; a flow diagram that reveals it costs ten minutes and a conversation.",
      ),
      h2("What to send with the brief"),
      p(
        "Three things make a brief usable. Examples of products whose clarity you admire, with a note about what specifically you like, since I like how this looks is not transmissible. Your real content, because placeholder text produces placeholder layouts. And the constraint that cannot move, which may be a brand colour, a platform, a form that must be filled on paper as well.",
      ),
      p(
        "Send all three before the work starts rather than during the review. Every piece of information that arrives late becomes a change, and changes are where both schedules and goodwill are lost.",
      ),
      h2("If this went wrong"),
      p(
        "If the work is beautiful and hard to use, the flow was skipped; go back to that stage rather than asking for changes to screens. If you cannot get what you want from a designer, check whether your brief described the outcome or your preferred solution, because the second leaves nothing to design. If the result does not feel like your product, that is usually a tone and vocabulary problem rather than a layout one, and it is fixed by sharing examples of language you already use.",
      ),
    ],
  },
  {
    slug: "getting-your-first-ten-users",
    title: "Getting your first ten users",
    seoTitle: "Finding Your First Users Without a Launch Strategy",
    seoDescription:
      "Ten users is not a marketing problem, it is a conversation problem. Where they come from, what to ask them, and why a launch announcement produces nothing at this stage.",
    category: "business-freelancing",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Get them one at a time, from the group you built it for, by asking directly. Watch the first session if you can, write down where they stop, and fix that before looking for the eleventh. A launch reaches nobody at this size; a message to one person reaches them.",
    excerpt:
      "Direct, unglamorous and effective: where the first ten users actually come from, and what to do in the thirty minutes after they arrive.",
    learningObjectives: [
      "Find users one at a time rather than in a launch",
      "Ask for use without begging for praise",
      "Record what breaks in the first session",
      "Decide whether ten users justify continuing",
    ],
    series: "Companion articles",
    order: 1151,
    author: AUTHOR,
    cover: "/images/blog/referral-handshake-bench.jpg",
    coverAlt: "Two people shaking hands on a bench outside, having been introduced.",
    body: [
      p(
        "The instinct at this stage is to prepare a launch: a post, a page, an announcement. It is a comfortable activity that produces almost nothing, because a product with no users has no audience, and an announcement to nobody is a formality you perform for yourself.",
      ),
      p("Ten users is a conversation problem, and conversations happen one at a time."),
      h2("Where they come from"),
      p(
        "The people you spoke to when you were deciding what to build. The group you described in your one-page plan. One or two people who complained about the problem in public. A message to each of them, separately, saying what you built and asking whether they would try it.",
      ),
      p(
        "Not a broadcast, and not a favour. A specific request to a specific person about a problem you know they have. The reply rate to that is orders of magnitude higher than any announcement, and the quality of the feedback is different in kind.",
      ),
      h2("How to ask"),
      table(
        ["Weak ask", "Better ask"],
        [
          [
            "Check out my app",
            "You said booking slots was painful. Would you try this for one week?",
          ],
          ["What do you think?", "Where did you get stuck?"],
          ["Any feedback welcome", "Did the confirmation make sense?"],
          ["Let me know if it breaks", "Tell me what you expected to happen"],
        ],
        "Each question on the right produces something you can act on. The left column produces politeness.",
      ),
      h2("Watch the first session"),
      p(
        "If you can be present for the first five minutes, do. The information is not in the answers people give afterwards, because by then they have rationalised their experience. It is in where they hesitate, what they click first, and the sentence they say to themselves when something does not work.",
      ),
      fig(
        "/images/blog/referring-customer-to-shop.jpg",
        "One person pointing another toward a shop entrance.",
        "One person telling another is the whole mechanism at this size. There is no shortcut that reaches ten people faster.",
      ),
      h2("Record what breaks"),
      p(
        "Keep a list of what stopped each person, in their words, with the date. After five or six, the list stops being five complaints and becomes three problems, and the three problems are your actual roadmap.",
      ),
      p(
        "That list is also the answer to a question that will arrive soon: is this worth continuing? If the blockers are all things you can fix, yes. If the blockers are that people do not have the problem, that is a finding rather than a setback, and it is better to know at six users than at sixty.",
      ),
      p(
        "There is a version of this that scales slightly better once you have five: ask each of the first five whether they know one other person with the same problem. Not a referral scheme, just a question. It produces introductions to people you could not otherwise reach, and it arrives with a small amount of borrowed trust.",
      ),
      h2("What ten users is for"),
      p(
        "Ten is not a number that matters in itself. It is enough to stop guessing: enough to see which feature nobody touches, which one everybody uses, and which step loses people. It is not enough to tell you proportions, and treating ten people's behaviour as a market signal is how a project starts optimising the wrong thing.",
      ),
      p(
        "The honest use of ten users is to answer one question: does the thing solve the problem well enough that people come back without being reminded? Everything else, including growth, is a later problem and one that this answer decides.",
      ),
      p(
        "And keep the ten, whoever they turn out to be. A list of people who used the thing early is the cheapest source of honest feedback you will ever have, and it is much easier to ask them a second question than to find ten new people for the next version.",
      ),
      h2("If this went wrong"),
      p(
        "If everyone says it is nice and nobody comes back, they were being kind and the product did not earn a second visit; ask what they did instead the next time the task came up. If people use it but nobody will pay, that is a different problem and worth knowing early. If you cannot find ten people who have the problem at all, the honest conclusion is that the problem was assumed rather than observed, and the next step is a conversation rather than a feature.",
      ),
    ],
  },
  {
    slug: "maintaining-what-you-built",
    title: "Maintaining what you built",
    seoTitle: "After Launch: Keeping an App Alive Without Rebuilding It",
    seoDescription:
      "Launch is the middle, not the end. The small maintenance habits that keep a project healthy, and the specific warning signs that it is quietly rotting.",
    category: "web-development",
    articleType: "checklist",
    difficulty: "Beginner",
    quickAnswer:
      "Check four things monthly: that it still works, that backups restore, that dependencies have no critical holes, and that the logs show no new errors. Update security fixes promptly and everything else rarely. A working project should be boring.",
    excerpt:
      "The unglamorous half: what to check monthly, what to update and what to leave alone, and the four signs a working project is quietly decaying.",
    learningObjectives: [
      "Set a maintenance rhythm that fits a small project",
      "Decide what to update and what to freeze",
      "Recognise decay before users report it",
      "Know when a rewrite is genuinely warranted",
    ],
    series: "Companion articles",
    order: 1152,
    author: AUTHOR,
    cover: "/images/blog/support-logbook-and-phone.jpg",
    coverAlt: "A support logbook open beside a phone on a desk.",
    body: [
      p(
        "The end of a project is not the launch. It is the point where the work changes from building something to keeping something alive, and it is the part nobody teaches because it is not interesting until it fails.",
      ),
      p(
        "Maintenance on a small project is genuinely small: a monthly check, prompt attention to security updates, and a record of what changed. What kills projects is not the volume of work; it is that nobody is watching.",
      ),
      h2("The monthly check"),
      ul([
        "Open the app and complete the main task yourself",
        "Restore one file from backup and open it",
        "Run the dependency audit and read the critical items",
        "Look at the logs for errors you did not cause",
        "Confirm the domain and certificate are not near expiry",
      ]),
      p(
        "Fifteen minutes. Almost everything that goes wrong in a small project announces itself in one of those five places weeks before a user notices.",
      ),
      h2("Update what is dangerous, leave the rest"),
      table(
        ["Change", "When to act", "Why"],
        [
          ["Security fix in something you use", "Immediately", "It is exploitable now"],
          [
            "Bug fix in something you use",
            "Soon, if it affects you",
            "It solves a problem you have",
          ],
          ["Major version upgrade", "Rarely, deliberately", "It is a project, not a task"],
          ["New framework release", "Almost never, on a working app", "Nothing is broken"],
        ],
        "Four kinds of change. The bottom two are how a stable project becomes an unfinished one.",
      ),
      fig(
        "/images/blog/support-logbook-and-phone.jpg",
        "A logbook of support notes open beside a phone.",
        "Keep the log. Six months later it is the only record of what was already tried.",
      ),
      h2("The four signs of decay"),
      p(
        "First, no one has logged in for a month, which may mean the project is finished rather than broken, and it is worth deciding which. Second, an error appears in the logs that nobody looks at, which is the most common and the most preventable. Third, the backup has not been restored since it was set up, which is an assumption wearing the costume of a plan. Fourth, the person who understands it has stopped being available, which includes you if the code has become unfamiliar.",
      ),
      p(
        "The fourth is the serious one. A project nobody understands cannot be fixed, only replaced, and the cost of replacement is much higher than the cost of a monthly check.",
      ),
      h2("When a rewrite is actually warranted"),
      p(
        "Rarely, and for specific reasons: the platform is being withdrawn, the security model is broken in a way that cannot be patched, or the requirements have changed so completely that the structure fights every change.",
      ),
      p(
        "Liking newer tools is not on that list. The most expensive mistake in maintenance is rewriting a working system because the technology feels old, and discovering halfway through that the old one had accumulated a decade of decisions nobody wrote down.",
      ),
      p(
        "There is one maintenance habit worth more than the rest: make small changes, one at a time, and deploy them separately. The projects that become fragile are the ones where six unrelated updates arrive together, something breaks, and nobody can tell which of the six did it. One change per deployment keeps that question answerable.",
      ),
      h2("Write down what you know"),
      p(
        "A single page, kept with the project, listing where it is hosted, where the database lives, what the environment variables are for, how to deploy, and how to restore a backup. It takes an afternoon to write and it is the difference between a project someone else can rescue and one that has to be rebuilt.",
      ),
      p(
        "This is not documentation for its own sake. It is the answer to the question you will ask in six months, when you have forgotten everything and the person who needs it most is you.",
      ),
      h2("If this went wrong"),
      p(
        "If the app has broken and you do not know why, read the logs before touching code, because the answer is usually there and the instinct to start changing things destroys the evidence. If you cannot remember how something works, you are at the stage where a short written record of the system is worth an afternoon. If a dependency is dangerously out of date, patch it alone, test the main flow, and deploy that change by itself rather than bundling it with anything else.",
      ),
    ],
  },
  {
    slug: "explaining-technical-work-to-a-client",
    title: "Explaining technical work to someone who does not want the details",
    seoTitle: "How to Explain Technical Work to Non-Technical Clients",
    seoDescription:
      "A client does not need to understand how it works. They need to know what it does, what it costs, what could go wrong, and what you need from them. Four sentences that cover it.",
    category: "career-workplace",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Answer four questions in plain language: what will this do for you, what does it cost in money and time, what could go wrong, and what do I need from you. Leave the mechanism out unless it changes one of those four answers.",
    excerpt:
      "Explain the outcome, the cost, the risk and the ask. Anything else is usually you demonstrating competence to someone who is buying a result.",
    learningObjectives: [
      "Explain an outcome without describing the mechanism",
      "State a technical risk in terms of consequence",
      "Ask for a decision rather than for understanding",
      "Recognise when detail is reassurance-seeking",
    ],
    series: "Companion articles",
    order: 1153,
    author: AUTHOR,
    cover: "/images/blog/older-man-listening-phone-call.jpg",
    coverAlt: "An older person listening carefully during a phone conversation.",
    body: [
      p(
        "The temptation when explaining technical work is to demonstrate that you understand it. That instinct is understandable and it is usually counterproductive, because the person across the table is not buying understanding. They are buying a result and trying to work out whether they can rely on you.",
      ),
      p(
        "So the useful structure answers their questions rather than yours, and it is shorter than most explanations people give.",
      ),
      h2("The four sentences"),
      table(
        ["Question", "What to say", "What not to say"],
        [
          [
            "What will this do for you?",
            "The outcome, in their words",
            "The stack, the architecture",
          ],
          ["What does it cost?", "Money and your time, with a range", "That it depends"],
          ["What could go wrong?", "The consequence, not the cause", "Error names and mechanisms"],
          [
            "What do I need from you?",
            "A specific decision or a deliverable",
            "Your approval in principle",
          ],
        ],
        "Four sentences. Anything beyond them is usually reassurance rather than information.",
      ),
      h2("Risks are consequences"),
      p(
        "A risk described technically is not a risk to the person hearing it. The database may need a migration means nothing; if we change how bookings are stored, existing bookings may disappear unless we spend an extra day moving them means everything.",
      ),
      p(
        "So translate upward: from the cause to the effect, and from the effect to what they will experience. A person who understands the consequence can make a decision, and a decision is the only thing you actually need from them.",
      ),
      fig(
        "/images/blog/older-man-listening-phone-call.jpg",
        "Someone listening attentively during a phone call, taking in what is said.",
        "Watch for the question behind the question. Usually it is whether this is safe and whether you are sure.",
      ),
      h2("Ask for the decision, not the agreement"),
      p(
        "Vague approval feels comfortable and is worth nothing. We need your sign-off means the client says yes and remembers nothing. Choose between these two options, and I need the answer by Thursday so the launch date holds means the client has to engage with the difference.",
      ),
      p(
        "State what happens if the answer does not arrive, in terms of consequence rather than threat. Saying the launch moves by a week is information; saying the project is at risk is a mood.",
      ),
      h2("When to go into detail"),
      p(
        "Go deeper when the person asks a second question about the same thing, because a second question is a genuine interest. Go deeper when the detail changes a decision they are about to make. And go deeper when they are the one who will maintain it, in which case they are not really a non-technical audience.",
      ),
      p(
        "Otherwise, brevity is not condescension. It is a recognition that their attention is the scarcest thing in the conversation, and spending it on the mechanism rather than on the decision is a poor trade for both of you.",
      ),
      p(
        "There is a useful test for any sentence you are about to say: would it change what the person does next? If the answer is no, it is context for your own benefit rather than information for theirs, and it belongs in a document they can read later rather than in the conversation.",
      ),
      h2("Writing it down instead"),
      p(
        "Some clients want the detail and cannot absorb it verbally, which is not the same as wanting it now. Offer a short written summary they can read at their own pace, and keep the conversation for the four questions. That respects both the person who wants less and the person who wants more, without making the meeting longer.",
      ),
      p(
        "The written version also has a second use: it is the record of what was agreed. A sentence in a message saying the bookings will be moved on Tuesday, with a two-hour window, is worth more than a recollection of having discussed it.",
      ),
      h2("If this went wrong"),
      p(
        "If a client keeps asking whether something is safe, they have not received a clear answer and are asking again in different words; say plainly what is protected, what is not, and what remains uncertain. If they seem disengaged, you are probably explaining rather than asking, and the fix is to end with a question they have to answer. If a misunderstanding has already caused a problem, describe the consequence first and the cause second, because that is the order in which it matters to them.",
      ),
    ],
  },
  {
    slug: "designing-for-expensive-data",
    title: "Designing for expensive data and old phones",
    seoTitle: "Low-Data Design: Building for Slow Connections and Cheap Devices",
    seoDescription:
      "Most of the world does not use your app the way you test it. What changes when bandwidth costs money, the phone is three years old, and the connection drops mid-task.",
    category: "graphic-ui-design",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "The page weight is the cost, and it is paid in money as well as time. Send fewer, smaller images, avoid video that plays itself, keep the interface usable before everything loads, and test on a cheap phone on a metered connection rather than your own.",
    excerpt:
      "Weight, not features, is the design decision that matters most to most of the world. A practical look at the constraints a fast connection hides.",
    learningObjectives: [
      "Estimate the real cost of a page to the person loading it",
      "Reduce weight without losing the task",
      "Design for a mid-range device rather than a flagship",
      "Test under the conditions your users actually have",
    ],
    series: "Companion articles",
    order: 1154,
    author: AUTHOR,
    cover: "/images/blog/data-saver-toggle.jpg",
    coverAlt: "A phone settings screen showing a data saver option switched on.",
    body: [
      p(
        "A large part of the world experiences the web as a metered service on a mid-range phone. Data is bought in bundles, the connection is variable, and storage fills up. A site designed on a fast connection in a well-covered city is optimised for a situation most of its potential users are not in.",
      ),
      p(
        "This is not an ethical footnote. It is the practical difference between an app that gets used and one that gets abandoned at the loading screen.",
      ),
      h2("Weight is money"),
      p(
        "Every kilobyte is transferred over a connection somebody paid for. A page with three megabytes of images costs a visible fraction of a data bundle, and a person who notices that will not return, however good the content is.",
      ),
      p(
        "So the first measurement is not speed but size: how much does this page download, and what is the largest single item in it. In most projects the answer is an image the browser never needed at that resolution.",
      ),
      h2("What to cut, in order"),
      table(
        ["Item", "Typical saving", "Cost to the experience"],
        [
          ["Oversized images", "Largest single win", "None if served at display size"],
          ["Autoplaying video", "Multi-megabyte", "None: a poster frame works"],
          ["Web fonts beyond two weights", "Hundreds of kilobytes", "Slight, if chosen carefully"],
          ["Third-party scripts", "Variable, often large", "Analytics can be lighter"],
          ["Decorative illustration", "Moderate", "Real, so choose deliberately"],
        ],
        "Five cuts in order of return. The top two are almost always free wins.",
      ),
      fig(
        "/images/blog/data-saver-toggle.jpg",
        "A phone settings screen with a data saving toggle switched on.",
        "Check your own page with data saving on. It is what a careful user will do, and it is a fair test.",
      ),
      h2("Old phones are slower, not just smaller"),
      p(
        "A three-year-old mid-range phone renders the same page with much less headroom: less memory, a slower processor, an older browser. JavaScript that runs comfortably on a new device can take a visible second on an old one, and memory-heavy pages can cause the browser to discard the tab.",
      ),
      p(
        "The relevant test is therefore not a narrow window on your laptop. It is the cheapest phone you can borrow, on a connection throttled to slow, with the browser cache cleared. That combination finds problems no desktop test will.",
      ),
      h2("Design so the task survives"),
      p(
        "The important principle is that the core task should be possible before everything has loaded. Text before images, the form before the illustration, the button before the font. A page that shows a placeholder until a megabyte of decoration arrives has decided that decoration is the priority.",
      ),
      p(
        "This is also what makes an app usable when the connection is poor, because the same decisions that reduce weight also reduce the amount that has to arrive before anything works.",
      ),
      p(
        "There is a specific habit worth forming: check the total size of a page before checking whether it looks right. Size is measurable, it has a direct effect on the people you are building for, and it is far easier to fix early than after a design has settled around large assets.",
      ),
      h2("The features that cost the most"),
      p(
        "Autoplaying video is the worst offender in ordinary use, because it downloads whether or not anybody watches. Carousels are second, since they typically load every slide to show one. And a chat widget or analytics bundle can weigh more than the entire page it sits on, which is a strange trade for a feature nobody asked to install.",
      ),
      p(
        "None of these is forbidden. Each is a decision with a cost, and the useful discipline is to name the cost out loud before accepting it, because the default in a template is to include all three.",
      ),
      p(
        "There is a rough number worth keeping in mind: a page that stays under about a megabyte is comfortable for most people on most connections, and one that reaches several megabytes is asking for a meaningful fraction of a prepaid bundle. That figure is not a standard, but it is a useful ceiling to design against when the alternative is arguing about kilobytes.",
      ),
      h2("If this went wrong"),
      p(
        "If your analytics show people leaving immediately, measure the page size before assuming a design problem, because a slow first load looks exactly like disinterest in the data. If images are the cause, resize them at the source rather than trusting the browser to do it. If the app works for you and not for a colleague on a cheaper phone, that device is your test device from now on, and testing there will find more in an hour than a month of desktop work.",
      ),
    ],
  },
  {
    slug: "when-the-connection-drops",
    title: "When the connection drops",
    seoTitle: "Offline-First Basics for Unreliable Networks",
    seoDescription:
      "Mobile networks fail in the middle of a task, not before it. What to design so a dropped connection costs a retry rather than a lost afternoon.",
    category: "web-development",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "Save what the person typed before sending it, keep it until the server confirms, retry automatically when the request fails for a temporary reason, and never show success for something the server did not acknowledge.",
    excerpt:
      "Three questions for every form: can it be retried, can it be resumed, and can the person tell what happened. Most apps answer none of them.",
    learningObjectives: [
      "Design a form that survives a dropped connection",
      "Distinguish retryable failures from real ones",
      "Preserve entered data across failures",
      "Tell the person the truth about what was saved",
    ],
    series: "Companion articles",
    order: 1155,
    author: AUTHOR,
    cover: "/images/blog/airplane-mode.jpg",
    coverAlt: "A phone in airplane mode, showing the connectivity icon in the status bar.",
    body: [
      p(
        "Connections do not fail politely before you start. They fail in the middle, after eight fields have been filled and just before the button was pressed. The difference between an app that handles this and one that does not is the difference between a retry and a lost afternoon.",
      ),
      h2("Three questions for every form"),
      ul([
        "If the request fails, can the person try again without retyping?",
        "If the app is closed, is what they typed still there?",
        "Can they tell whether it was saved, not saved, or unknown?",
      ]),
      p(
        "The third is the one that causes the most damage, because unknown is the state that produces duplicate submissions: the person taps again because they cannot tell, and now there are two records.",
      ),
      h2("Keep the draft until the server agrees"),
      p(
        "The pattern is simple and it is worth building into every form with more than three fields: store what has been entered locally as it is typed, send it when submitted, clear the local copy only when the server confirms, and keep it if anything else happens.",
      ),
      p(
        "Local storage of a draft is not a substitute for a database and should never be presented as one. It is a safety net for the ninety seconds between typing and confirmation.",
      ),
      fig(
        "/images/blog/airplane-mode.jpg",
        "A phone showing airplane mode enabled in its settings.",
        "Turn the connection off deliberately and try your own flow. Everything you discover is a real defect, not an edge case.",
      ),
      h2("Which failures are worth retrying"),
      table(
        ["Situation", "What to do"],
        [
          ["No connection at all", "Keep the draft, say so plainly, offer to retry"],
          ["Timeout", "Retry once automatically, then ask"],
          ["Server error", "Retry with a delay, then show a message"],
          ["Rejected input", "Do not retry; show what to fix"],
          ["Refused by permission", "Do not retry; say what is needed"],
        ],
        "Five situations. Retrying the bottom two makes things worse and hides the real cause.",
      ),
      h2("Tell the truth about what happened"),
      p(
        "An optimistic interface shows success before the server has answered, which feels fast and lies when the request fails. A pessimistic one waits, which is honest and slow. The reasonable middle is to show that the action is being sent, then confirm or correct when the answer arrives.",
      ),
      p(
        "What matters is that the final state is accurate. A person who is told their booking was saved, and later finds it absent, has lost something more valuable than the booking.",
      ),
      p(
        "There is one more case worth handling explicitly: the person who submits, loses connection, and closes the app. When they return, they should be able to see what happened to their action rather than guess. A short list of recent submissions with their state is cheap to build and removes the ambiguity that causes duplicates.",
      ),
      h2("Test it by breaking it"),
      p(
        "The way to find out how your app behaves is not to reason about it but to switch the connection off in the middle of a flow and watch. Do it on a real phone, on mobile data rather than wifi, and do it twice: once while typing and once after pressing the button.",
      ),
      p(
        "Almost everything you find will be a missing sentence rather than a missing feature. The architecture is often fine; it simply does not tell the person what happened, and an unexplained failure is experienced as a lost action.",
      ),
      p(
        "The last thing worth saying is that none of this requires building an offline application. Full offline support is a large piece of work and it is rarely what a first project needs. What most projects need is far smaller: a form that does not lose its contents, a retry that is safe, and a sentence that tells the person the truth.",
      ),
      h2("If this went wrong"),
      p(
        "If you have duplicate records from retried submissions, the fix is on the server: make the operation safe to repeat so a second identical request does not create a second record. If people report losing long forms, the draft was only in memory and a page reload erased it. If the app shows errors during brief outages, distinguish temporary failures from real ones and stop treating a lost packet as a rejected form.",
      ),
    ],
  },
  {
    slug: "handling-other-peoples-data",
    title: "Handling other people's data",
    seoTitle: "Data Protection Basics for Small Apps and Websites",
    seoDescription:
      "If you collect a name, a phone number or a payment, you have obligations. What data protection law generally asks of a small app, in plain language, and where to check the current rules.",
    category: "cybersecurity",
    articleType: "explainer",
    difficulty: "Beginner",
    quickAnswer:
      "If you store something that identifies a person, you are handling personal data and you have obligations. The four habits that satisfy most of them: collect only what you need, say plainly why, protect it, and delete it when it is no longer needed.",
    excerpt:
      "Collect less, say why, keep it safe, delete it when done. The four habits most data protection rules come down to, and where to read the actual requirements.",
    learningObjectives: [
      "Identify when you are handling personal data",
      "Apply data minimisation to a real form",
      "Write a plain explanation of what you collect and why",
      "Know where to check the current legal requirements",
    ],
    series: "Companion articles",
    order: 1156,
    author: AUTHOR,
    cover: "/images/blog/nda-signing-desk.jpg",
    coverAlt: "A confidentiality agreement being signed at a desk with a pen.",
    body: [
      p(
        "The moment your app stores a name, a phone number, an address or a payment reference, you are holding information about a person, and nearly every jurisdiction now has rules about that. This article explains the shape of those rules. It is not legal advice, and the specific requirements for your situation should be checked against your regulator's current guidance.",
      ),
      h2("When this applies to you"),
      p(
        "Sooner than most people assume. It is not only banks and hospitals. A booking form that takes a name and a phone number qualifies. So does a staff list, a mailing list, a comments section, and an app that logs an IP address.",
      ),
      p(
        "The useful test is whether a record could be connected to a real person, alone or with one other piece of information. If it could, the rules about personal data apply to it.",
      ),
      h2("Four habits"),
      table(
        ["Habit", "What it means in practice"],
        [
          ["Collect less", "Remove every field you do not act on"],
          ["Say why", "A plain sentence at the point of collection"],
          ["Protect it", "Limited access, encrypted in transit, not in logs"],
          ["Delete it", "A defined point at which records go"],
        ],
        "Four habits. Most of the detailed rules are elaborations of these.",
      ),
      h2("Collect less is the strongest move"),
      p(
        "Every field you do not collect is a field you cannot lose, leak, or be asked to explain. A date of birth collected because a form had space for it becomes a liability with no benefit, and the honest question for each field is what decision it changes.",
      ),
      p(
        "The same logic applies to retention. Records kept indefinitely because deleting them felt like losing something are the most common source of unnecessary risk in small systems, and they usually have no owner.",
      ),
      fig(
        "/images/blog/nda-signing-desk.jpg",
        "A confidentiality document being signed with a pen at a desk.",
        "Write down what you hold and why. Most of the obligations become obvious once the list exists.",
      ),
      h2("Saying why, plainly"),
      p(
        "People are entitled to a clear explanation of what is collected and what it is for, and most privacy notices fail by being long rather than by being dishonest. A short, specific paragraph is both more compliant in spirit and more likely to be read.",
      ),
      p(
        "If you share data with anyone else — a payment provider, an email service, an analytics tool — that belongs in the explanation too, because the person is entitled to know where their information goes.",
      ),
      h2("Protecting it, practically"),
      p(
        "Three things cover most of it: restrict who can read the data to those who need it, ensure it travels encrypted, and keep it out of logs. That last one is broken constantly by well-meaning debugging, because the fastest way to find a problem is to print the request, and the request contains the person's details.",
      ),
      h2("Where to check the actual rules"),
      p(
        "For a Nigerian context, the Nigeria Data Protection Commission publishes guidance for organisations of different sizes, and the Nigeria Data Protection Act sets out the principles. Elsewhere, the equivalent regulator publishes its own. Read the version for small organisations if one exists, because the requirements are often scaled.",
      ),
      p(
        "If you handle payments, health information or children's data, get proper advice rather than relying on a summary like this one. The consequences are not only regulatory; they are the loss of trust of people who gave you something personal.",
      ),
      p(
        "There is a practical exercise worth doing once: write down every place personal data exists in your project. The database, the backups, the logs, your own inbox, a spreadsheet someone exported, a message thread where a customer sent their details. The list is usually longer than expected, and each item is somewhere the rules apply.",
      ),
      h2("Passwords and payment details"),
      p(
        "Two categories deserve special care because the consequences are severe. Passwords should never be stored in a form you can read; use a system that stores a one-way transformation instead, which is what an authentication service does for you. And card details should never touch your own server at all; a payment provider exists precisely so that they do not.",
      ),
      p(
        "If you have built either of these by hand, that is the highest-value thing to change in the whole project, ahead of any feature.",
      ),
      h2("If this went wrong"),
      p(
        "If you discover that personal data has been exposed, close the exposure first, then find out what was taken, then tell the affected people clearly and quickly; most rules also require notifying the regulator within a set period. If you have been keeping records you do not need, delete them deliberately and note that you did. If you cannot tell whether your app collects personal data, look at the database schema and read the field names; the answer is in the columns.",
      ),
    ],
  },
  {
    slug: "taking-payments-in-nigeria",
    title: "Taking payments as a small builder",
    seoTitle: "Accepting Payments for a Small App: What to Compare",
    seoDescription:
      "The options a small builder in Nigeria actually has for taking money online, what each one costs you in effort, and the questions to ask a provider before integrating.",
    category: "business-freelancing",
    articleType: "comparison",
    difficulty: "Beginner",
    quickAnswer:
      "Choose by how your customers actually pay, not by which integration looks modern. Cards suit some buyers, bank transfers suit others, and a manual confirmation suits a small business at low volume. Whatever you choose, design the failed-payment path first.",
    excerpt:
      "Card, transfer, USSD, and cash on delivery, compared by effort rather than by fee. Plus the five questions to ask a provider before you write any code.",
    learningObjectives: [
      "Compare payment options by integration effort",
      "Ask a provider the questions that matter before building",
      "Design a flow that survives a failed payment",
      "Recognise the reconciliation work nobody budgets for",
    ],
    series: "Companion articles",
    order: 1157,
    author: AUTHOR,
    cover: "/images/blog/bank-app-confirm.jpg",
    coverAlt: "A banking application on a phone showing a payment confirmation screen.",
    body: [
      p(
        "Payment choice is usually discussed as a fee comparison, which is the least important part at small scale. The differences that matter are who your customers are, how much integration work each option costs you, and how much manual reconciliation you are willing to do.",
      ),
      p(
        "This is a map of the decision rather than a recommendation, because the right answer depends on whether you are selling to businesses or individuals, and whether your volume justifies an integration.",
      ),
      h2("The options, by effort"),
      table(
        ["Option", "Effort", "Suits"],
        [
          ["Manual transfer and confirmation", "Nearly none", "Low volume, trusted customers"],
          ["Payment link from a provider", "A link, not code", "Simple products, quick start"],
          ["Hosted checkout in your app", "A day or two", "A proper storefront"],
          ["Direct API integration", "A week or more", "Subscriptions, complex orders"],
          ["Cash on delivery", "Logistics rather than code", "Physical goods, local delivery"],
        ],
        "Five options. The first two are legitimate for a long time and are often skipped in favour of the last two.",
      ),
      h2("Start with what your customer does"),
      p(
        "A small business selling to people who already know it can take a transfer and confirm by message, and this is not a failure of ambition. It is a working system with no integration risk, and it teaches you what your customers actually need before you spend a week on a checkout.",
      ),
      p(
        "A storefront selling to strangers cannot work that way, because trust is the problem the hosted checkout solves. The provider's brand on the payment page is doing work for you, and that is worth the fee.",
      ),
      h2("Five questions before you integrate"),
      ul([
        "What happens to a payment that succeeds but never reaches my app?",
        "Can I verify a payment server-side rather than trusting the page?",
        "What are the settlement times and the refund process?",
        "What is the minimum, and is there a monthly charge as well as a fee?",
        "What does the failure message say, and can I test it?",
      ]),
      p(
        "The first and second are the ones that matter technically. A payment confirmation that arrives in the browser can be forged or lost; the reliable pattern is to receive notification from the provider on your server and check it against their records before marking anything as paid.",
      ),
      fig(
        "/images/blog/verify-payment-seller.jpg",
        "A seller checking a payment confirmation before releasing goods.",
        "Verify before you fulfil. A confirmation shown in the browser is a claim, not proof.",
      ),
      h2("Design the failure path first"),
      p(
        "Most payment integrations are built for the successful case and then surprised by everything else: a card declined, a transfer that arrives a day later, a payment made twice, a customer who abandons after paying. Each of these needs a defined behaviour, and each is cheaper to decide now than to discover later.",
      ),
      p(
        "The most important rule is that your record of what was paid should never depend on the customer's browser telling you so. The provider's notification, verified server-side, is the authority; the browser is a prompt to check it.",
      ),
      p(
        "One more consideration that is easy to miss: the record you keep. Whatever the provider, you will eventually need to match a payment to an order, and the identifier that works is the provider's reference rather than a customer's name or a screenshot. Store it at the moment of payment and the reconciliation problem mostly disappears.",
      ),
      h2("Fees are the least interesting difference"),
      p(
        "Fees matter once volume exists, and every provider publishes them, so comparing them is the easy part. What is harder to compare is support when a payment is stuck, the clarity of the documentation, and whether the sandbox behaves like the live system. Those three decide whether integration takes a day or a fortnight.",
      ),
      p(
        "A useful habit before committing: ask a provider's support a real question during evaluation, and note how long the answer takes and whether it is specific. You are testing the relationship at the moment you have the most leverage, which is before you have integrated.",
      ),
      h2("If this went wrong"),
      p(
        "If you have taken a payment and cannot find the order, look for the provider's reference rather than the customer's name, because that is the only identifier both systems share. If customers are paying twice, the retry button is firing after a successful payment; make the action safe to repeat and show the outcome. If reconciliation is consuming hours a week, that is the signal that manual confirmation has reached its limit, and it is a better reason to integrate than any comparison table.",
      ),
    ],
  },
  {
    slug: "a-twelve-week-plan-that-works",
    title: "A twelve-week plan you will actually follow",
    seoTitle: "How to Structure 12 Weeks of Learning to Build Apps",
    seoDescription:
      "A week-by-week plan built around finished work rather than watched hours, with what to skip, what to repeat, and how to tell at week six whether it is working.",
    category: "career-workplace",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Four blocks of three weeks, each ending in something finished and shown to one person. Weeks 1-3 a page, 4-6 a small app that saves data, 7-9 accounts and permissions, 10-12 a deployed project with a real user. Check at week six rather than week twelve.",
    excerpt:
      "Twelve weeks, four finished things, and a checkpoint at week six. Built for one to two hours a day by someone with a job.",
    learningObjectives: [
      "Sequence learning around shipped work",
      "Set a weekly finish line rather than a topic list",
      "Use a mid-point check to change course",
      "Decide what to deliberately skip",
    ],
    series: "Companion articles",
    order: 1158,
    author: AUTHOR,
    cover: "/images/blog/study-plan-on-wall-chart.jpg",
    coverAlt: "A study plan chart pinned to a wall with a weekly schedule.",
    body: [
      p(
        "Most learning plans are lists of topics with dates attached, and they fail for the same reason most diets fail: the unit of progress is invisible. Nobody can tell whether they are on schedule, so the plan quietly stops being consulted.",
      ),
      p(
        "The plan below has a different unit. Each block of three weeks ends in something finished, shown to one other person, and the week is done when that thing exists rather than when the topic has been covered.",
      ),
      h2("The four blocks"),
      table(
        ["Weeks", "What you finish", "What it teaches"],
        [
          ["1 to 3", "A page about something you know", "Layout, text, publishing, finishing"],
          ["4 to 6", "A small app that saves something", "Forms, data, states, debugging"],
          ["7 to 9", "The same app with accounts", "Identity, permissions, testing"],
          ["10 to 12", "A deployed project with one user", "Deployment, launch checks, feedback"],
        ],
        "Four blocks. Each ends in an artefact rather than a topic.",
      ),
      h2("How a week actually runs"),
      p(
        "One to two hours a day, five days. Monday is for the next small thing and the reading it needs. Tuesday to Thursday is building. Friday is for the part everyone skips: testing it, fixing one thing, saving a version, and writing three lines about what happened.",
      ),
      p(
        "The Friday habit is what makes the twelve weeks work. Without it, weeks blur and progress becomes a feeling rather than a record.",
      ),
      fig(
        "/images/blog/study-plan-on-wall-chart.jpg",
        "A wall chart showing a study plan with weeks marked and progress noted.",
        "Put the finish line on the wall. A plan whose progress is invisible stops being consulted within a month.",
      ),
      h2("What to skip"),
      p(
        "Do not learn a second language or framework in these twelve weeks. Do not read about architecture. Do not do algorithm exercises. Do not start a fifth project. None of these is worthless; all of them displace the thing that produces capability, which is finishing.",
      ),
      p(
        "Do learn to read an error message, use version control, and test a permission rule. Those three appear in every block and are the ones that compound.",
      ),
      h2("The week six check"),
      p(
        "At the end of week six ask three questions. Did I finish two things? Did anyone else see them? Do I understand what I built well enough to change it?\n\nTwo yeses means continue. One yes means the blocks are too large, so halve the next one. No yeses means the plan has become watching rather than building, and the fix is to shrink the next artefact until it could be finished in three days.",
      ),
      p(
        "One structural note: the four blocks are deliberately the same project getting harder rather than four unrelated projects. Continuity is what turns a set of exercises into a body of work you can show someone, and it means the boring parts, hosting and deployment, only have to be learned once.",
      ),
      h2("Why the weeks are uneven on purpose"),
      p(
        "The first block is easier than the second, and the second is harder than people expect. That is intentional, because the first three weeks exist to prove to yourself that you finish things, and finishing is a separate skill from building.",
      ),
      p(
        "If you find the first block trivially easy, do not skip ahead into the third. Do the first block faster and use the spare week to make the second one better, because the second block is where the real learning is and it benefits from extra time.",
      ),
      p(
        "And keep the four artefacts. At the end of twelve weeks you will have a page, an app, a version of that app with accounts, and a deployed project someone used. That is a portfolio, and it is the only kind that survives a question beginning with why did you do it that way.",
      ),
      h2("If this went wrong"),
      p(
        "If you are on week nine with nothing finished, the scope was set for an audience rather than for your actual hours; cut the current block to a single screen and finish that. If you finish everything and still feel unskilled, you are probably repeating the same kind of project, so change the problem rather than the tool. If you miss a week, do not restart the plan; continue from where you are, because a plan that punishes interruption is a plan that will be abandoned.",
      ),
    ],
  },
  {
    slug: "four-headings-in-a-notebook",
    title: "Four headings in a notebook",
    seoTitle: "Keeping a Project Log That Actually Helps You",
    seoDescription:
      "Decisions, working features, known issues, next task. Four headings, three minutes a session, and a record that turns your own mistakes into a map of what to learn next.",
    category: "career-workplace",
    articleType: "tutorial",
    difficulty: "Beginner",
    quickAnswer:
      "At the end of each session, write four headings: what I decided, what works, what is broken, what is next. Three minutes. The third heading is the one that keeps a project honest, and the fourth is the one that lets a tired person start again tomorrow.",
    excerpt:
      "The cheapest habit in this series. Four headings that save twenty minutes a session and turn a year of work into a list of your own repeated mistakes.",
    learningObjectives: [
      "Keep a log that is fast enough to survive a busy week",
      "Separate what is verified from what is merely built",
      "Use known issues as a working list rather than a worry",
      "Read a month of logs for patterns",
    ],
    series: "Companion articles",
    order: 1159,
    author: AUTHOR,
    cover: "/images/blog/notebook-job-notes-handwriting.jpg",
    coverAlt: "Handwritten work notes in a notebook with dated entries.",
    body: [
      p(
        "This is the smallest habit in the whole series and it returns more per minute than anything else here. It costs three minutes at the end of a session, and it prevents the twenty-minute reorientation at the start of the next one, which is a good trade before counting what it does over a year.",
      ),
      p(
        "It is also the thing that turns scattered experience into knowledge, because a log is the only place your own mistakes become visible as a pattern rather than as bad luck.",
      ),
      h2("The four headings"),
      table(
        ["Heading", "What goes there", "Why"],
        [
          [
            "Decided",
            "A choice and the reason for it",
            "So you can revisit the reason, not just the choice",
          ],
          [
            "Works",
            "What you verified, on a device, by doing it",
            "So you can tell progress from activity",
          ],
          [
            "Broken",
            "Known issues, including ones you are avoiding",
            "So nothing is lost by forgetting",
          ],
          ["Next", "The one thing to start with", "So a tired person can begin"],
        ],
        "Four headings. Three of them take one line each; the fourth decides tomorrow.",
      ),
      h2("Decided, with the reason"),
      p(
        "Write the reason, not just the decision. Chose a hosted database because managing a server was more than I wanted to run is useful in six months; chose a hosted database is not, because it does not tell you what would have to change for a different answer.",
      ),
      p(
        "Reasons age differently from decisions. A decision made for a good reason may still be right when the reason has changed, and reading old reasoning is the fastest way to notice that it has not.",
      ),
      h2("Works, and what verified means"),
      p(
        "The distinction that makes this heading useful is between built and verified. Built means the code exists. Verified means you did the thing on a device and it behaved. Writing verified next to a feature is a claim you are making to your future self, and it should be true.",
      ),
      fig(
        "/images/blog/four-part-note-card.jpg",
        "A card divided into four sections with handwritten notes in each.",
        "Four headings, one page. The point is speed, not completeness.",
      ),
      h2("Broken, including what you are avoiding"),
      p(
        "Most people keep a list of things they know are wrong, and it lives in their head, which means it works as a low-level worry rather than a task list. Writing it down does two things: it stops the worry consuming attention, and it makes the avoidance visible.",
      ),
      p(
        "The avoided item is worth marking. A noted issue that has survived four sessions is telling you something: it is harder than you thought, or you do not know how to start, or it is not actually important. All three are useful to know.",
      ),
      h2("Next, written for a tired person"),
      p(
        "The last line decides the next session. Today I will continue the booking work is useless at nine in the evening. Open the booking form and add the empty state is a thing you can start in thirty seconds, and starting is the hard part.",
      ),
      p(
        "This line is also a natural place to record a question you cannot answer yet, because a written question is far easier to return to than a remembered one.",
      ),
      h2("Reading a month of it"),
      p(
        "Once a month, read the log rather than adding to it. Look for issues that recur, decisions you reversed, and things you verified that later broke. That reading is where the log stops being a diary and becomes a diagnosis, and it is usually more informative than any course you could take that month.",
      ),
      p(
        "Where it lives matters less than you would think. A text file in the project folder is better than a system, because it travels with the work, it is searchable, and it cannot be lost by a service being discontinued. Several separate documents is worse than one, since the value comes from reading them in sequence.",
      ),
      h2("Two mistakes worth avoiding"),
      p(
        "The first is writing it as a diary, full of how the session felt. Feelings are real but they do not help in six months, and a page of them makes the useful lines hard to find. Keep the entry to four short lines and put anything longer in a separate file.",
      ),
      p(
        "The second is treating the log as a promise. An entry saying next I will fix the login does not oblige you to fix the login; it obliges you to start there. The distinction matters, because a log that produces guilt will be abandoned within a fortnight.",
      ),
      h2("If this went wrong"),
      p(
        "If the log has stopped, it is too long; reduce it to one line per heading and keep it beside where you work. If it is full of entries but nothing gets finished, the Next line is too vague. If you keep re-reading the same broken item, that item has become the project's real blocker and deserves a session of its own rather than another mention.",
      ),
    ],
  },
  {
    slug: "learning-in-public-without-performing",
    title: "Learning in public without performing",
    seoTitle: "Documenting Your Work Honestly as You Learn",
    seoDescription:
      "Writing about what you are learning works best when it is for you first. What to record, what to leave out, and why an honest note-age beats a polished thread.",
    category: "career-workplace",
    articleType: "career-guide",
    difficulty: "Beginner",
    quickAnswer:
      "Write short notes about what you did, what broke and what you would do differently, dated, for yourself first. Publish the ones that would have helped you a month ago. Failure notes are more useful than success notes, and both are more useful than a summary written afterwards.",
    excerpt:
      "A practice that helps you learn and happens to build a record others can use, without turning study into content production.",
    learningObjectives: [
      "Write a working note that helps you more than an audience",
      "Record failures as well as results",
      "Keep an honest record of what you verified",
      "Decide what is worth publishing and what is not",
    ],
    series: "Companion articles",
    order: 1160,
    author: AUTHOR,
    cover: "/images/blog/portfolio-printed-works.jpg",
    coverAlt: "Printed examples of work laid out for review on a table.",
    body: [
      p(
        "There are two versions of learning in public. One is content production: a performance of progress, written for an audience, where the interesting parts are omitted because they are not flattering. The other is a working record, kept for yourself, which happens to be useful to other people.",
      ),
      p(
        "The second is worth doing. It is also much less work and much more honest, and the honesty is what makes it valuable rather than merely present.",
      ),
      h2("What to write"),
      ul([
        "What I was trying to do, in one sentence",
        "What I did, including the thing that did not work",
        "What broke, and what the error actually said",
        "What I would do differently",
        "What I verified, and how",
      ]),
      p(
        "Five lines is enough. The value is in the specificity: the actual error message, the actual version, the actual device. A note that says I fixed a database problem is worth nothing in a month, to you or anyone.",
      ),
      h2("Write it while it is still annoying"),
      p(
        "The best time to write is the moment after the problem is solved, because that is when you still remember what you thought was wrong. A day later you will describe the solution as though it were obvious, and the description will help nobody, including yourself.",
      ),
      fig(
        "/images/blog/portfolio-printed-works.jpg",
        "Several printed pieces of work laid out side by side for review.",
        "A body of dated notes is a portfolio of judgement. Nobody can fake having been confused in March.",
      ),
      h2("Failure notes earn their place"),
      p(
        "Success notes attract attention and teach little, because the path that worked is usually one of several and the reader cannot tell which parts mattered. Failure notes are specific, memorable and rare, and they are the ones people return to.",
      ),
      p(
        "There is a limit worth respecting: do not publish anything that embarrasses a client, exposes their data, or identifies a person who did not agree. Describe the situation in a form that teaches without disclosing.",
      ),
      h2("Deciding what to publish"),
      p(
        "A reasonable filter: would this have helped me a month ago? If yes, it will help someone behind you, and it is already written. If no, it is a diary entry and it can stay private without any loss.",
      ),
      p(
        "That filter also removes most of the pressure. You are not producing content on a schedule; you are documenting work you were doing anyway, and publishing the subset that passes a simple test.",
      ),
      h2("What it does over a year"),
      p(
        "It produces a dated record of things you actually did, which is a far stronger answer to what have you built than any list. It shows judgement, because the decisions and the reversals are both visible. And it shows the thing employers and clients find hardest to assess, which is how you behave when something does not work.",
      ),
      p(
        "Two practical formats work well. A dated note of a few hundred words, published as it is, and a short explanation of one concept written for someone a step behind you. The second is the better test of understanding, and it is the format most likely to be read by someone who needs it.",
      ),
      h2("The version that is not for an audience"),
      p(
        "There is a case for keeping all of it private and treating the practice purely as a study method, which is enough reason to do it. The public version adds two things that are hard to get otherwise: a record that survives your own forgetting, and the occasional message from someone who found it useful.",
      ),
      p(
        "What it does not need is a publishing schedule, a personal brand, or a following. Those turn a study habit into a job, and the moment the notes are written for an audience they stop containing the parts that would have helped you.",
      ),
      h2("If this went wrong"),
      p(
        "If writing has become the work, cut it to five lines and stop publishing for a month; the practice is meant to support building rather than replace it. If you cannot bring yourself to publish anything, keep the notes private for now, since the private version has most of the value. If a note turns out to be wrong, correct it visibly and say what changed, because a public record that quietly revises itself is worth less than one that admits the error.",
      ),
    ],
  },
];
