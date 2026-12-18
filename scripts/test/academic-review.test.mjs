import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const course = join(root, "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics");
const read = (path) => readFileSync(join(root, path), "utf8");

function sumMinuteRanges(text) {
  const ranges = [...text.matchAll(/\|\s*(\d+)–(\d+)\s*\|/g)];
  return ranges.reduce((total, [, start, end]) => total + Number(end) - Number(start), 0);
}

test("the master lesson sequence totals 105 minutes", () => {
  const template = read("academic/00-framework/CEA-Academic-Master-Template.md");
  const schedule = template.match(/`0–10[\s\S]*?`/);
  assert.ok(schedule, "expected the standard lesson sequence");
  const ranges = [...schedule[0].matchAll(/(\d+)–(\d+)/g)];
  assert.equal(
    ranges.reduce((total, [, start, end]) => total + Number(end) - Number(start), 0),
    105,
  );
});

test("each revised lesson note has the required 14 parts and a 105-minute plan", () => {
  const lessonDir = join(course, "03-lesson-notes");
  const notes = readdirSync(lessonDir).filter((name) => name.endsWith(".md"));
  assert.equal(notes.length, 4);
  for (const name of notes) {
    const text = readFileSync(join(lessonDir, name), "utf8");
    for (let section = 1; section <= 14; section += 1) {
      assert.match(
        text,
        new RegExp(`^## ${section}\. `, "m"),
        `${name} is missing part ${section}`,
      );
    }
    assert.equal(sumMinuteRanges(text), 105, `${name} schedule must total 105 minutes`);
    assert.match(text, /Version\s+\|\s+1\.1 \(proposed\)/);
    assert.match(text, /Status\s+\|\s+Draft/);
  }
});

test("assessment weights total 100 percent", () => {
  const assessment = read(
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/09-assessments/CEA-OFF-001-assessments.md",
  );
  const expected = [
    ["Knowledge checks 1–4", 10],
    ["Practical workbook", 25],
    ["Assignments A1–A3", 15],
    ["Final practical project", 40],
    ["Demonstration and explanation", 10],
  ];
  let total = 0;
  for (const [label, weight] of expected) {
    assert.match(assessment, new RegExp(`\\|\\s*${label}\\s*\\|\\s*${weight}%\\s*\\|`));
    total += weight;
  }
  assert.equal(total, 100);
});

test("critical practical gates are consistent across specification, assessment and rubric", () => {
  const documents = [
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/01-course-specification/CEA-OFF-001-course-specification.md",
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/02-course-manual/CEA-OFF-001-course-manual.md",
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/09-assessments/CEA-OFF-001-assessments.md",
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/10-final-project/CEA-OFF-001-final-project.md",
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/11-marking-rubrics/CEA-OFF-001-marking-rubrics.md",
  ];
  for (const path of documents) {
    const text = read(path);
    for (const gate of ["P3", "P7", "P8"]) {
      assert.ok(text.includes(gate), `${path} is missing gate ${gate}`);
    }
  }
});

test("practice assets are local-only and contain no credential or network submission", () => {
  const assetDir = "public/files/computer-basics";
  const email = read(`${assetDir}/email-practice.html`);
  const form = read(`${assetDir}/practice-form.html`);
  const attachment = read(`${assetDir}/practice-attachment.txt`);

  assert.match(email, /does not send or store email/i);
  assert.match(email, /example\.test/);
  assert.match(email, /preventDefault\(\)/);
  assert.match(form, /does not send or store information/i);
  assert.match(form, /preventDefault\(\)/);
  assert.match(attachment, /fictional file/i);

  for (const [name, html] of [
    ["email simulator", email],
    ["form simulator", form],
  ]) {
    assert.doesNotMatch(
      html,
      /\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/i,
      `${name} must not call a network API`,
    );
    assert.doesNotMatch(
      html,
      /\b(?:localStorage|sessionStorage)\b/i,
      `${name} must not persist learner data`,
    );
    assert.doesNotMatch(html, /<form\b[^>]*\baction\s*=/i, `${name} must not submit to a server`);
    assert.doesNotMatch(
      html,
      /<(?:script|link|img)\b[^>]*\b(?:src|href)\s*=\s*["']https?:\/\//i,
      `${name} must not load remote assets`,
    );
  }

  const localAttachment = email.match(/href="([^"]*practice-attachment\.txt)"/);
  assert.ok(localAttachment, "email simulator should link the local practice attachment");
  assert.equal(readFileSync(join(root, assetDir, localAttachment[1]), "utf8"), attachment);
});

test("review register separates authoring reconciliation from independent review and queued packages", () => {
  const register = read("academic/00-framework/CEA-Curriculum-Review-Register.md");
  assert.match(
    register,
    /CEA-OFF-001 — Typing & Computer Basics \| Authoring desk review completed 2026-12-16/,
  );
  assert.match(register, /not an independent\s+academic review, pilot, or approval/i);
  assert.match(register, /CEA-OFF-002 — Microsoft Office.*proposed v1\.1 corrections applied/s);
  const off003Row = register.split("\n").find((line) => line.startsWith("| CEA-OFF-003 — Data Entry"));
  assert.ok(off003Row, "OFF-003 should have an explicit register entry");
  assert.match(off003Row, /authoring source\/document reconciliation/i);
  assert.match(off003Row, /proposed v1\.1/i);
  assert.match(off003Row, /independent review outstanding/i);
  assert.match(off003Row, /fee confirmation/i);
  assert.match(off003Row, /Not done/);
  assert.equal((register.match(/Not reviewed/g) ?? []).length, 19);
  assert.match(register, /no quality conclusion/);
  assert.match(register, /no current delivery\s+approval is implied/i);
  assert.match(read("academic/README.md"), /other 19 packages have not yet entered/i);
});

test("public Session 1 matches the proposed classroom note and avoids unsupervised equipment steps", () => {
  const publicLesson = read("src/data/academy/lessons/computer-basics-understanding.ts");
  const academicNote = read(
    "academic/02-office-and-data/CEA-OFF-001-typing-computer-basics/03-lesson-notes/SESSION-01-understanding-the-computer.md",
  );
  const register = read("academic/00-framework/CEA-Curriculum-Review-Register.md");

  for (const phrase of [
    "monitor",
    "computer body",
    "keyboard",
    "pointing device",
    "Start",
    "sign out",
    "shut down",
    "screen stays dark",
  ]) {
    assert.ok(
      publicLesson.toLowerCase().includes(phrase.toLowerCase()),
      `public Session 1 is missing ${phrase}`,
    );
    assert.ok(
      academicNote.toLowerCase().includes(phrase.toLowerCase()),
      `academic Session 1 is missing ${phrase}`,
    );
  }
  assert.match(publicLesson, /105 minutes/);
  assert.match(publicLesson, /authorised practice computer/i);
  assert.match(publicLesson, /fictional word `Practice`/);
  assert.match(publicLesson, /no shutdown or home practice is required/i);
  assert.match(academicNote, /No home computer is required/i);
  assert.match(register, /follow-up\s+comparison has reconciled public Session 1/i);
  assert.doesNotMatch(
    publicLesson,
    /unsupervised return|type your first name|write how many seconds the boot took/i,
  );
  assert.doesNotMatch(publicLesson, /ports\.jpg|power-choices\.jpg/);

  const referencedImages = [
    ...publicLesson.matchAll(/src: "(\/images\/classes\/computer-basics\/[^"]+)"/g),
  ];
  assert.equal(referencedImages.length, 5);
  for (const [, imagePath] of referencedImages) {
    assert.ok(existsSync(join(root, "public", imagePath.slice(1))), `${imagePath} must exist`);
  }
});

test("OFF-002 proposed lesson schedules each total 105 minutes", () => {
  const lessonDir = join(
    root,
    "academic/02-office-and-data/CEA-OFF-002-microsoft-office/03-lesson-notes",
  );
  const notes = readdirSync(lessonDir).filter((name) => name.startsWith("SESSION-") && name.endsWith(".md"));
  assert.equal(notes.length, 6);
  for (const name of notes) {
    const text = readFileSync(join(lessonDir, name), "utf8");
    assert.equal(sumMinuteRanges(text), 105, `${name} schedule must total 105 minutes`);
    assert.match(text, /Version\s+\|\s+1\.1 \(proposed\)/);
    assert.match(text, /Draft — not approved for delivery|Draft — pilot and independent review pending/);
  }
});

test("OFF-002 assessment map and critical gates agree across course documents", () => {
  const base = "academic/02-office-and-data/CEA-OFF-002-microsoft-office";
  const spec = read(`${base}/01-course-specification/CEA-OFF-002-course-specification.md`);
  const manual = read(`${base}/02-course-manual/CEA-OFF-002-course-manual.md`);
  const assessment = read(`${base}/09-assessments/CEA-OFF-002-assessments.md`);
  const rubric = read(`${base}/11-marking-rubrics/CEA-OFF-002-marking-rubrics.md`);
  const lms = read(`${base}/13-lms-structure/CEA-OFF-002-lms-structure.md`);
  for (const text of [spec, manual, assessment, rubric]) {
    assert.match(text, /raw \/ 30 × 10/);
    assert.match(text, /completed \/ 26 × 25/);
    assert.match(text, /raw \/ 16 × 40/);
    assert.match(text, /P2/);
    assert.match(text, /P4/);
  }
  assert.match(lms, /KC \/10 · workbook \/25 · A1\+A2 \/15 · final P1–P8 \/40 · show-and-tell \/10 = 100/);
  assert.match(rubric, /14–16 = exceeds; 10–13 = competent; 0–9 = not yet competent/);
  assert.match(assessment, /P2 and P4 are critical/);
  assert.match(assessment, /show-and-tell.*not P8/s);
  assert.doesNotMatch(spec, /typing ≥ 15 WPM/);
});

test("OFF-002 fictional practice inputs and paper scenario card are present", () => {
  const pack = "academic/02-office-and-data/CEA-OFF-002-microsoft-office/07-practice-files";
  const files = [
    "README.md",
    "about-me.docx",
    "sample-business-letter.docx",
    "sample-applicant-cv.docx",
    "sample-certificate.docx",
    "GraceStores-sales.xlsx",
    "GraceStores-inventory.xlsx",
    "GraceStores-expenses.xlsx",
    "fictional-assessment-scenario-card.docx",
    "fictional-assessment-scenario-card.md",
  ];
  for (const file of files) {
    const path = join(root, pack, file);
    assert.ok(existsSync(path), `${file} should exist in the fictional practice pack`);
    assert.ok(readFileSync(path).length > 1000, `${file} should not be an empty placeholder`);
  }
  const readme = read(`${pack}/README.md`);
  const card = read(`${pack}/fictional-assessment-scenario-card.md`);
  assert.match(readme, /invented training data/i);
  assert.match(readme, /not an Office starter file/i);
  assert.match(card, /Line Total \(NGN\)/);
  assert.equal((card.match(/\| \d{2}-Dec-2026 \|/g) ?? []).length, 8);
});

test("OFF-002 public and academic Word practice use the supplied profile and safe output names", () => {
  const base = "academic/02-office-and-data/CEA-OFF-002-microsoft-office";
  const publicWord = read("src/data/academy/lessons/microsoft-office.ts");
  const s1 = read(`${base}/03-lesson-notes/SESSION-01-word-fundamentals.md`);
  const s2 = read(`${base}/03-lesson-notes/SESSION-02-document-formatting.md`);
  const readme = read(`${base}/07-practice-files/README.md`);

  assert.match(publicWord, /supplied `about-me\.docx` practice sample/);
  assert.match(publicWord, /Session-01_Profile_PracticeLearner\.docx/);
  assert.match(publicWord, /Make a working copy of the supplied fictional `about-me\.docx`/);
  assert.match(publicWord, /Session-02_Formatted_PracticeLearner\.docx/);
  assert.match(s1, /supplied `about-me\.docx` practice sample/);
  assert.match(s1, /Session-01_Profile_PracticeLearner\.docx/);
  assert.match(s2, /supplied fictional `about-me\.docx` from the practice pack/);
  assert.match(s2, /correct the seeded `adn` typo/);
  assert.match(readme, /one seeded `adn` typo/i);
});

test("OFF-002 PDF guidance describes layout preservation without promising identical output", () => {
  const base = "academic/02-office-and-data/CEA-OFF-002-microsoft-office";
  const documents = [
    read("src/data/academy/lessons/microsoft-office.ts"),
    read("src/data/academy/lessons/microsoft-office-documents.ts"),
    read("src/data/academy/lessons/microsoft-office-excel.ts"),
    read(`${base}/03-lesson-notes/SESSION-01-word-fundamentals.md`),
    read(`${base}/03-lesson-notes/SESSION-03-professional-documents.md`),
    read(`${base}/04-instructor-guide/CEA-OFF-002-instructor-guide.md`),
    read(`${base}/06-practical-workbook/CEA-OFF-002-practical-workbook.md`),
  ];
  const joined = documents.join("\n");
  assert.match(joined, /designed to preserve page layout/i);
  assert.match(joined, /inspect the export before sharing/i);
  assert.doesNotMatch(
    joined,
    /fixed for sharing|fidelity everywhere|layout must never move|confirm nothing moved|verify nothing moved|never send a stale version/i,
  );
});

test("public course data explains simulation limits and does not promise typing speed", () => {
  const catalog = read("src/data/academy/catalog.ts");
  const courseStart = catalog.indexOf("export const computerBasicsTyping: AcademyCourse = {");
  const nextCourse = catalog.indexOf("export const dataEntry: AcademyCourse = {", courseStart);
  assert.ok(courseStart >= 0 && nextCourse > courseStart);
  const courseRecord = catalog.slice(courseStart, nextCourse);
  assert.match(courseRecord, /local simulation/i);
  assert.match(courseRecord, /No personal email account/i);
  assert.match(courseRecord, /practice target, not a pass\/fail rule/i);

  const publicLesson = read("src/data/academy/lessons/computer-basics-typing.ts");
  assert.match(
    publicLesson,
    /\[local email practice page\]\(\/files\/computer-basics\/email-practice\.html\)/,
  );
  assert.match(
    publicLesson,
    /\[CEA form practice page\]\(\/files\/computer-basics\/practice-form\.html\)/,
  );
});

test("OFF-003 academic and public lesson plans are proposed 105-minute sessions", () => {
  const base = "academic/02-office-and-data/CEA-OFF-003-data-entry";
  const notesDir = join(root, base, "03-lesson-notes");
  const notes = readdirSync(notesDir).filter((name) => name.startsWith("SESSION-") && name.endsWith(".md"));
  assert.equal(notes.length, 4);
  for (const name of notes) {
    const text = readFileSync(join(notesDir, name), "utf8");
    const ranges = [...text.matchAll(/^##\s+(\d+)–(\d+)\b/gm)];
    assert.equal(
      ranges.reduce((total, [, start, end]) => total + Number(end) - Number(start), 0),
      105,
      `${name} should retain a 105-minute sequence`,
    );
    assert.match(text, /Version\s+\|\s+1\.1 \(proposed\)/);
    assert.match(text, /Status\s+\|\s+Draft/);
  }

  const spec = read(`${base}/01-course-specification/CEA-OFF-003-course-specification.md`);
  const manual = read(`${base}/02-course-manual/CEA-OFF-003-course-manual.md`);
  const guide = read(`${base}/04-instructor-guide/CEA-OFF-003-instructor-guide.md`);
  const finalProject = read(`${base}/10-final-project/CEA-OFF-003-final-project.md`);
  for (const text of [spec, manual, guide, finalProject]) {
    assert.match(text, /105[ -]min(?:ute)?s?/i);
  }
  const catalog = read("src/data/academy/catalog.ts");
  const course = catalog.slice(
    catalog.indexOf('export const dataEntry: AcademyCourse = {'),
    catalog.indexOf('export const graphicDesign: AcademyCourse = {'),
  );
  assert.match(catalog, /function s\([\s\S]*?minutes = 105/);
  assert.equal((course.match(/s\([1-4],/g) ?? []).length, 4);
  for (const lesson of [
    read("src/data/academy/lessons/data-entry.ts"),
    read("src/data/academy/lessons/data-entry-b.ts"),
  ]) {
    assert.match(lesson, /proposed 105-minute session/i);
    assert.match(lesson, /Proposed v1\.1 content remains subject to independent review, pilot and approval/i);
  }
});

test("OFF-003 fixed accuracy gate, report-only speed and separate portfolio agree", () => {
  const base = "academic/02-office-and-data/CEA-OFF-003-data-entry";
  const spec = read(`${base}/01-course-specification/CEA-OFF-003-course-specification.md`);
  const manual = read(`${base}/02-course-manual/CEA-OFF-003-course-manual.md`);
  const s4 = read(`${base}/03-lesson-notes/SESSION-04-accuracy-speed-practical.md`);
  const guide = read(`${base}/04-instructor-guide/CEA-OFF-003-instructor-guide.md`);
  const workbook = read(`${base}/06-practical-workbook/CEA-OFF-003-practical-workbook.md`);
  const readme = read(`${base}/07-practice-files/README.md`);
  const assessments = read(`${base}/09-assessments/CEA-OFF-003-assessments.md`);
  const finalProject = read(`${base}/10-final-project/CEA-OFF-003-final-project.md`);
  const rubrics = read(`${base}/11-marking-rubrics/CEA-OFF-003-marking-rubrics.md`);
  const lms = read(`${base}/13-lms-structure/CEA-OFF-003-lms-structure.md`);
  const publicA = read("src/data/academy/lessons/data-entry.ts");
  const publicB = read("src/data/academy/lessons/data-entry-b.ts");
  const catalog = read("src/data/academy/catalog.ts");
  const catalogCourse = catalog.slice(
    catalog.indexOf('export const dataEntry: AcademyCourse = {'),
    catalog.indexOf('export const graphicDesign: AcademyCourse = {'),
  );

  for (const [name, text] of [
    ["specification", spec],
    ["manual", manual],
    ["S4 lesson note", s4],
    ["instructor guide", guide],
    ["workbook", workbook],
    ["practice README", readme],
    ["assessment sheet", assessments],
    ["final project", finalProject],
    ["rubrics", rubrics],
    ["public Session 1/2", publicA],
    ["public Session 3/4", publicB],
    ["public catalogue", catalogCourse],
  ]) {
    assert.match(text, /196/, `${name} must state the minimum correct count`);
    assert.match(text, /200/, `${name} must state the fixed denominator`);
  }

  for (const [name, text] of [
    ["specification", spec],
    ["manual", manual],
    ["S4 lesson note", s4],
    ["instructor guide", guide],
    ["workbook", workbook],
    ["practice README", readme],
    ["assessment sheet", assessments],
    ["final project", finalProject],
    ["rubrics", rubrics],
    ["LMS map", lms],
    ["public catalogue", catalogCourse],
    ["public Session 4", publicB],
  ]) {
    assert.match(text, /500/, `${name} must identify the portfolio size`);
    assert.match(text, /non[- ]timed|not timed/i, `${name} must keep the portfolio separate from the timed test`);
    assert.match(text, /seven\s+days|7\s+days/i, `${name} must state the portfolio deadline`);
  }

  for (const [name, text] of [
    ["specification", spec],
    ["manual", manual],
    ["S4 lesson note", s4],
    ["assessment sheet", assessments],
    ["final project", finalProject],
    ["practice README", readme],
    ["public catalogue", catalogCourse],
    ["public Session 4", publicB],
  ]) {
    assert.match(text, /no (?:WPM|speed|throughput)|speed (?:is )?(?:reported|recorded).*not gated|no speed pass threshold/i, `${name} must not gate speed`);
  }

  assert.match(assessments, /F1–F7 final assessment package: 40%/);
  assert.match(assessments, /separate show-and-tell: 10%/i);
  assert.match(assessments, /guided fictional\s+practice \(not the scored Block A source\)/);
  const pointValues = [...assessments.matchAll(/^\|\s*F[1-7]\s*\|.*?\|\s*(\d+)\s*\|/gm)].map((match) => Number(match[1]));
  assert.deepEqual(pointValues, [2, 10, 6, 6, 6, 6, 4]);
  assert.equal(pointValues.reduce((total, points) => total + points, 0), 40);
  assert.match(spec, /\|\s*Knowledge checks \(4 × 5 questions\)\s*\|\s*10%\s*\|/);
  assert.match(spec, /\|\s*Workbook practicals \(S1–S4\)\s*\|\s*25%\s*\|/);
  assert.match(spec, /\|\s*Assignment A1 — cleaned register \+ short report\s*\|\s*15%\s*\|/);
  assert.match(spec, /\|\s*Final assessment package F1–F7 \(Block A\/B \+ 500-record portfolio checks\)\s*\|\s*40%\s*\|/);
  assert.match(spec, /\|\s*Show-and-tell — error report walk-through\s*\|\s*10%\s*\|/);
  assert.match(s4, /one reassessment is available within two weeks/i);
  assert.match(publicB, /one reassessment is available within two weeks/i);
  assert.match(s4, /show-and-tell is a separate 10-point component/i);
  assert.match(publicB, /Cap a station at five learners/i);
  assert.match(lms, /final F1–F7 \/40.*F2 gate/);
});

test("OFF-003 public course prerequisites, fee caveat and draft status match the academic draft", () => {
  const base = "academic/02-office-and-data/CEA-OFF-003-data-entry";
  const spec = read(`${base}/01-course-specification/CEA-OFF-003-course-specification.md`);
  const catalog = read("src/data/academy/catalog.ts");
  const catalogCourse = catalog.slice(
    catalog.indexOf('export const dataEntry: AcademyCourse = {'),
    catalog.indexOf('export const graphicDesign: AcademyCourse = {'),
  );
  const publicLessons = read("src/data/academy/lessons/data-entry.ts") + read("src/data/academy/lessons/data-entry-b.ts");
  const versionHistory = read(`${base}/version-history.md`);

  assert.match(spec, /basic keyboard\/mouse and file confidence/i);
  assert.match(spec, /CEA-OFF-001 is recommended but not mandatory/i);
  assert.match(catalogCourse, /CEA-OFF-001 is recommended but not mandatory/i);
  assert.match(spec, /no minimum WPM/i);
  assert.match(catalogCourse, /no WPM threshold applies/i);
  assert.match(spec, /academic-lead confirmation outstanding/i);
  assert.match(catalogCourse, /fee:\s*20000/);
  assert.match(catalogCourse, /current catalogue displays ₦20,000/i);
  assert.doesNotMatch(publicLessons, /₦10,000/);
  assert.match(publicLessons, /proposed v1\.1/i);
  assert.match(publicLessons, /not secure live-assessment material/);
  assert.match(versionHistory, /Historical owner-directed approval to pilot/);
  assert.match(versionHistory, /Not independently reviewed, pilot-tested or approved/);
  assert.match(spec, /Not effective — proposed draft/);
  assert.match(read(`${base}/02-course-manual/CEA-OFF-003-course-manual.md`), /Not effective — proposed draft/);
});

test("OFF-003 public homework never requires real records or personal files", () => {
  const publicLessons = read("src/data/academy/lessons/data-entry.ts") + read("src/data/academy/lessons/data-entry-b.ts");
  const catalog = read("src/data/academy/catalog.ts");
  const catalogCourse = catalog.slice(
    catalog.indexOf('export const dataEntry: AcademyCourse = {'),
    catalog.indexOf('export const graphicDesign: AcademyCourse = {'),
  );

  assert.match(publicLessons, /all exercises use the supplied fictional practice files/i);
  assert.match(publicLessons, /do not bring, photograph, upload or submit personal/i);
  assert.match(catalogCourse, /all exercises use fictional practice records/i);
  assert.doesNotMatch(
    publicLessons,
    /task:\s*"(?:Clean a real dataset|Transcribe a genuinely handwritten source|Design a register for something real|Enter fifty records from a messy source)"/i,
  );
  assert.doesNotMatch(publicLessons, /Adebayo Okafor|0803[ -]?456[ -]?7890|08034567890/i);
  assert.doesNotMatch(catalogCourse, /Typing & Computer Basics first will make the timed practical/i);
});

test("OFF-003 generated practice assets have the documented fictional row, defect and score counts", () => {
  const pack = "academic/02-office-and-data/CEA-OFF-003-data-entry/07-practice-files";
  const parseCsv = (name) => {
    const input = read(`${pack}/${name}`);
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    for (let index = 0; index < input.length; index += 1) {
      const char = input[index];
      if (quoted) {
        if (char === '"' && input[index + 1] === '"') {
          field += '"';
          index += 1;
        } else if (char === '"') {
          quoted = false;
        } else {
          field += char;
        }
      } else if (char === '"' && field === "") {
        quoted = true;
      } else if (char === ",") {
        row.push(field);
        field = "";
      } else if (char === "\n") {
        row.push(field.replace(/\r$/, ""));
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += char;
      }
    }
    if (field !== "" || row.length > 0) {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
    }
    return rows;
  };
  const dataRows = (rows) => rows.slice(1);
  const blankRow = (row) => row.every((value) => value.trim() === "");
  const duplicateRows = (rows) => rows.length - new Set(rows.map((row) => JSON.stringify(row))).size;

  const s1Source = parseCsv("S1-register-source.csv");
  const s1Errors = parseCsv("S1-register-errors.csv");
  const s1Rows = dataRows(s1Errors).filter((row) => !blankRow(row));
  assert.equal(s1Source.length - 1, 12);
  assert.equal(s1Rows.length, 12);
  assert.equal(dataRows(s1Errors).filter(blankRow).length, 1);
  assert.equal(s1Rows.filter((row) => row[2] === "").length, 2);
  assert.equal(s1Rows.filter((row) => row[5].includes("/")).length, 1);
  assert.equal(s1Rows.filter((row) => row[1] === row[1].toUpperCase()).length, 1);
  assert.equal(s1Rows.filter((row) => row[4].startsWith("NGN")).length, 1);
  const s1IdCounts = new Map();
  for (const row of s1Rows) s1IdCounts.set(row[0], (s1IdCounts.get(row[0]) ?? 0) + 1);
  assert.equal([...s1IdCounts.values()].filter((count) => count > 1).length, 1);
  const s1DuplicateId = [...s1IdCounts].find(([, count]) => count > 1)?.[0];
  assert.ok(s1DuplicateId);
  const cleanSourceById = new Map(dataRows(s1Source).map((row) => [row[0], row]));
  const s1DuplicateRows = s1Rows.filter((row) => row[0] === s1DuplicateId);
  assert.equal(s1DuplicateRows.length, 2);
  assert.ok(s1DuplicateRows.every((row) => JSON.stringify(row) === JSON.stringify(cleanSourceById.get(s1DuplicateId))));

  const s2 = dataRows(parseCsv("S2-customers-200-messy.csv"));
  assert.equal(s2.length, 200);
  assert.equal(s2.every((row) => row.length === 6), true);
  assert.equal(duplicateRows(s2), 12);
  assert.equal(40 - new Set(s2.slice(0, 40).map((row) => JSON.stringify(row))).size, 5);
  assert.equal(s2.filter((row) => row[4].includes("/")).length, 4);
  assert.equal(s2.filter((row) => row[2].includes(" ")).length, 6);
  assert.equal(s2.filter((row) => row[5].startsWith("NGN")).length, 3);

  const s3Source = dataRows(parseCsv("S3-practice-records-source.csv"));
  const s3Gauntlet = dataRows(parseCsv("S3-practice-records-gauntlet.csv"));
  assert.equal(s3Source.length, 12);
  assert.equal(s3Gauntlet.length, 12);
  assert.equal(
    s3Source.reduce((count, row, rowIndex) => count + row.reduce((rowCount, value, columnIndex) => rowCount + Number(value !== s3Gauntlet[rowIndex][columnIndex]), 0), 0),
    10,
  );

  const s4Source = parseCsv("S4-accuracy-test-source.csv");
  const s4Key = parseCsv("S4-accuracy-test-key.csv");
  assert.equal(s4Source.length - 1, 40);
  assert.equal(s4Source[0].length, 5);
  assert.equal((s4Source.length - 1) * s4Source[0].length, 200);
  assert.deepEqual(s4Key, s4Source);

  const portfolio = dataRows(parseCsv("GraceStores-dump-500.csv"));
  assert.equal(portfolio.filter(blankRow).length, 1);
  const portfolioRecords = portfolio.filter((row) => !blankRow(row));
  assert.equal(portfolioRecords.length, 500);
  assert.equal(duplicateRows(portfolioRecords), 15);
  assert.equal(portfolioRecords.filter((row) => row[4].includes("/")).length, 5);

  const readme = read(`${pack}/README.md`);
  assert.match(readme, /five in the first 40 data rows/i);
  assert.match(readme, /500 nonblank fictional practice records \(485 distinct plus 15 duplicate rows\) and one planted blank row/i);
  assert.match(readme, /not a secure live assessment bank/i);
  assert.match(read(`${pack}/S3-supplier-form.md`), /Every supplier, item and placeholder is invented/i);
  assert.match(read(`${pack}/accuracy-report-template.md`), /Do not add a legal name, phone number, address, employer or client record/i);
});
