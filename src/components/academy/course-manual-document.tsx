import Image from "next/image";
import type { ResolvedCourse, ResolvedSession } from "@/data/academy/index";
import { PageShell } from "@/components/marketing/shell";
import { CourseManualActions } from "./course-manual-actions";
import type { SessionLecture } from "@/data/academy/types";

function safeHref(href: string): boolean {
  return (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("https://");
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Render the small inline-markdown subset used in authored academy lectures. */
function renderInline(value: string): string {
  const escaped = escapeHtml(value);
  return escaped
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label: string, href: string) => {
      if (!safeHref(href)) return match;
      const external = href.startsWith("https://");
      const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeAttribute(href)}"${target}>${label}</a>`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function Inline({ text }: { text: string }) {
  return <span dangerouslySetInnerHTML={{ __html: renderInline(text) }} />;
}

function LectureCode({
  sample,
}: {
  sample: { filename?: string; language: string; source: string; caption?: string };
}) {
  return (
    <figure className="manual-code my-5 overflow-hidden rounded-xl border border-foreground/15">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-foreground/10 bg-muted/30 px-4 py-2 text-xs">
        <span className="font-mono font-semibold">{sample.filename ?? sample.language}</span>
        <span className="text-muted-foreground uppercase">{sample.language}</span>
      </figcaption>
      <pre className="overflow-x-auto bg-muted/20 p-4 text-xs leading-relaxed">
        <code>{sample.source}</code>
      </pre>
      {sample.caption && (
        <figcaption className="border-t border-foreground/10 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          {sample.caption}
        </figcaption>
      )}
    </figure>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="manual-list mt-3 space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
        >
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>
            <Inline text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function LearningObjectives({ lecture }: { lecture: SessionLecture }) {
  return (
    <section className="manual-section mt-7">
      <h3 className="font-display text-lg font-semibold">Learning objectives</h3>
      <p className="text-muted-foreground mt-1 text-xs">
        By the end of the session, practise until you can:
      </p>
      <Bullets items={lecture.objectives} />
    </section>
  );
}

function SessionChapter({ courseSlug, session }: { courseSlug: string; session: ResolvedSession }) {
  const lecture = session.lecture;
  const chapterId = `manual-${courseSlug}-session-${session.number}`;
  return (
    <details
      id={chapterId}
      className="manual-session group scroll-mt-24 rounded-xl border border-foreground/12 bg-card/60"
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 sm:px-7 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="text-primary block font-mono text-xs font-semibold tracking-[0.14em] uppercase">
            Week {session.week} · Session {String(session.number).padStart(2, "0")} ·{" "}
            {session.minutes} minutes
          </span>
          <span className="font-display mt-2 block text-xl font-semibold tracking-tight sm:text-2xl">
            {session.title}
          </span>
          {lecture && (
            <span className="text-muted-foreground mt-2 block max-w-3xl text-sm leading-relaxed">
              {lecture.summary}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-foreground/10 text-lg text-primary transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      {lecture ? (
        <div className="manual-chapter-content border-t border-foreground/10 px-5 py-6 sm:px-7 sm:py-8">
          <LearningObjectives lecture={lecture} />

          {lecture.learningPath && (
            <section className="manual-section mt-8 rounded-xl border border-primary/20 bg-primary/[0.035] p-5">
              <h3 className="font-display text-lg font-semibold">Where this lesson fits</h3>
              <p className="mt-3 text-sm leading-relaxed">
                <Inline text={lecture.learningPath.fits} />
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Before you start
                  </h4>
                  <Bullets items={lecture.learningPath.prerequisites} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    What this unlocks
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed">
                    <Inline text={lecture.learningPath.unlocks} />
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Focused practice
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed">
                    {lecture.learningPath.practiceTime}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Assumed environment
                  </h4>
                  <Bullets items={lecture.learningPath.assumptions} />
                </div>
              </div>
              <div className="mt-5 border-t border-primary/15 pt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Done when
                </h4>
                <Bullets items={lecture.learningPath.definitionOfDone} />
              </div>
            </section>
          )}

          <section className="manual-section mt-8">
            <h3 className="font-display text-xl font-semibold">Taught content</h3>
            <div className="mt-5 space-y-8">
              {lecture.blocks.map((block) => (
                <section key={block.heading} className="manual-block">
                  <h4 className="font-display text-lg font-semibold">{block.heading}</h4>
                  <div className="mt-3 space-y-3">
                    {block.body.map((paragraph, index) => (
                      <p
                        key={`${block.heading}-${index}`}
                        className="text-sm leading-[1.8] text-foreground/85"
                      >
                        <Inline text={paragraph} />
                      </p>
                    ))}
                  </div>
                  {block.code?.map((sample, index) => (
                    <LectureCode key={`${block.heading}-code-${index}`} sample={sample} />
                  ))}
                  {block.remember && (
                    <p className="mt-4 border-l-2 border-primary bg-primary/[0.04] px-4 py-3 text-sm leading-relaxed">
                      <strong>Remember:</strong> <Inline text={block.remember} />
                    </p>
                  )}
                  {lecture.figures
                    ?.filter((figure) => figure.afterHeading === block.heading)
                    .map((figure) => (
                      <figure
                        key={figure.id}
                        className="manual-figure my-5 overflow-hidden rounded-xl border border-foreground/12"
                      >
                        <Image
                          src={figure.src}
                          alt={figure.alt}
                          width={1200}
                          height={750}
                          sizes="(max-width: 768px) 100vw, 768px"
                          className="h-auto w-full"
                        />
                        <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                          {figure.caption}
                        </figcaption>
                      </figure>
                    ))}
                </section>
              ))}
            </div>
          </section>

          <section className="manual-section mt-8 rounded-xl border border-foreground/12 p-5 sm:p-6">
            <h3 className="font-display text-xl font-semibold">Instructor demonstration</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {lecture.demonstration.intro}
            </p>
            <ol className="manual-list mt-5 space-y-4">
              {lecture.demonstration.steps.map((step, index) => (
                <li key={step.step} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-semibold text-sm">{step.step}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                      <Inline text={step.detail} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="manual-section mt-8 rounded-xl border border-primary/20 bg-primary/[0.035] p-5 sm:p-6">
            <h3 className="font-display text-xl font-semibold">Guided practice</h3>
            <h4 className="mt-4 text-sm font-semibold">{lecture.practice.title}</h4>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              <Inline text={lecture.practice.brief} />
            </p>
            <ol className="manual-list mt-4 space-y-2.5">
              {lecture.practice.steps.map((step, index) => (
                <li
                  key={`${index}-${step}`}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <Inline text={step} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-primary/15 pt-4 text-sm leading-relaxed">
              <strong>Quality standard:</strong> <Inline text={lecture.practice.standard} />
            </p>
          </section>

          {lecture.exercises && lecture.exercises.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">
                Independent practice and self-check
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Try each prompt before opening its answer. Write or perform your own solution first;
                the explanation is for checking your thinking, not copying.
              </p>
              <div className="mt-4 space-y-3">
                {lecture.exercises.map((exercise, index) => (
                  <details
                    key={`${exercise.title}-${index}`}
                    className="manual-exercise rounded-xl border border-foreground/10 p-4"
                  >
                    <summary className="cursor-pointer text-sm font-semibold">
                      {exercise.title}{" "}
                      <span className="text-muted-foreground font-normal">· {exercise.kind}</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed">
                      <strong>Try:</strong> <Inline text={exercise.prompt} />
                    </p>
                    {exercise.hint && (
                      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                        <strong>Hint:</strong> <Inline text={exercise.hint} />
                      </p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed">
                      <strong>Expected result:</strong> <Inline text={exercise.expected} />
                    </p>
                    <details className="mt-3 rounded-lg bg-muted/35 p-3">
                      <summary className="cursor-pointer text-xs font-semibold">
                        Open the worked solution
                      </summary>
                      <p className="mt-2 text-sm leading-relaxed">
                        <Inline text={exercise.solution} />
                      </p>
                    </details>
                  </details>
                ))}
              </div>
            </section>
          )}

          {lecture.pitfalls.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Common mistakes and recovery</h3>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {lecture.pitfalls.map((pitfall) => (
                  <article
                    key={pitfall.problem}
                    className="rounded-xl border border-foreground/10 p-4"
                  >
                    <h4 className="text-sm font-semibold">{pitfall.problem}</h4>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      <Inline text={pitfall.fix} />
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {lecture.troubleshooting && lecture.troubleshooting.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Troubleshooting by symptom</h3>
              <div className="mt-4 space-y-3">
                {lecture.troubleshooting.map((item) => (
                  <article
                    key={item.symptom}
                    className="rounded-xl border border-foreground/10 p-4"
                  >
                    <h4 className="font-semibold text-sm">{item.symptom}</h4>
                    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                      {[
                        ["Likely cause", item.likelyCause],
                        ["Check", item.check],
                        ["Fix", item.fix],
                        ["Prevent", item.prevention],
                        ...(item.whenToStop ? [["Stop and ask", item.whenToStop]] : []),
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-xs font-semibold text-primary">{label}</dt>
                          <dd className="mt-1 text-sm leading-relaxed text-foreground/80">
                            <Inline text={value} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                ))}
              </div>
            </section>
          )}

          {lecture.safetyNotes && lecture.safetyNotes.length > 0 && (
            <section className="manual-section mt-8 rounded-xl border border-amber-500/35 bg-amber-500/[0.04] p-5">
              <h3 className="font-display text-xl font-semibold">
                Safety, privacy and shared equipment
              </h3>
              <Bullets items={lecture.safetyNotes} />
            </section>
          )}

          {lecture.expertNotes.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">
                Instructor notes and professional habits
              </h3>
              <Bullets items={lecture.expertNotes} />
            </section>
          )}

          {lecture.vocabulary.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Key vocabulary</h3>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {lecture.vocabulary.map((entry) => (
                  <div key={entry.term} className="rounded-xl border border-foreground/10 p-4">
                    <dt className="font-semibold text-sm">{entry.term}</dt>
                    <dd className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                      {entry.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {lecture.homework.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Between-class practice</h3>
              <div className="mt-4 space-y-3">
                {lecture.homework.map((item) => (
                  <article key={item.task} className="rounded-xl border border-foreground/10 p-4">
                    <h4 className="text-sm font-semibold">{item.task}</h4>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          {lecture.mastery && lecture.mastery.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Mastery check</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Close the notes and demonstrate each item. A "not yet" means practise and ask for
                feedback; it is not a judgement of ability.
              </p>
              <Bullets items={lecture.mastery} />
            </section>
          )}

          {lecture.rubric.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Assessment rubric</h3>
              <div className="mt-4 overflow-x-auto rounded-xl border border-foreground/10">
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                  <thead className="bg-muted/35">
                    <tr>
                      {["Criterion", "Meets the expected standard", "Strong evidence"].map(
                        (heading) => (
                          <th
                            key={heading}
                            scope="col"
                            className="border-b border-foreground/10 px-4 py-3 text-xs font-semibold uppercase tracking-wide"
                          >
                            {heading}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {lecture.rubric.map((row) => (
                      <tr
                        key={row.criterion}
                        className="border-b border-foreground/10 last:border-0"
                      >
                        <th scope="row" className="px-4 py-3 align-top font-semibold">
                          {row.criterion}
                        </th>
                        <td className="px-4 py-3 align-top text-foreground/80">{row.passing}</td>
                        <td className="px-4 py-3 align-top text-foreground/80">{row.excellent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {lecture.faqs.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Questions students often ask</h3>
              <div className="mt-3 divide-y divide-foreground/10">
                {lecture.faqs.map((faq) => (
                  <details key={faq.q} className="manual-faq py-4">
                    <summary className="cursor-pointer text-sm font-semibold">{faq.q}</summary>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      <Inline text={faq.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {lecture.sources && lecture.sources.length > 0 && (
            <section className="manual-section mt-8">
              <h3 className="font-display text-xl font-semibold">Sources and verification notes</h3>
              <ul className="mt-4 space-y-3">
                {lecture.sources.map((source) => (
                  <li key={source.url} className="text-sm leading-relaxed">
                    <a
                      href={safeHref(source.url) ? source.url : undefined}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="font-semibold text-primary underline underline-offset-2"
                    >
                      {source.title}
                    </a>
                    <p className="text-muted-foreground mt-1">{source.note}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className="manual-section mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 pt-5">
            <a
              href={`/classes/${courseSlug}/${session.slug}`}
              className="text-sm font-semibold text-primary underline underline-offset-2"
            >
              Open the accessible online lesson
            </a>
            <span className="text-muted-foreground text-xs">
              Session {session.number} · {session.minutes} minutes
            </span>
          </footer>
        </div>
      ) : (
        <div className="border-t border-foreground/10 px-5 py-6 sm:px-7">
          <p className="text-sm text-muted-foreground">
            This session currently has a topic outline, not a complete lesson note. Ask the
            instructor for the current class plan before relying on it for self-study.
          </p>
          <Bullets items={session.topics} />
        </div>
      )}
    </details>
  );
}

function InstructorGuide({ course }: { course: ResolvedCourse }) {
  const example = course.sessions[0]?.minutes ?? 105;
  const standard = [
    ["0–10 min", "Welcome and retrieval practice"],
    ["10–25 min", "Teach one key idea and check understanding"],
    ["25–45 min", "Demonstrate the task while narrating decisions"],
    ["45–75 min", "Guided practice with prompts gradually removed"],
    ["75–95 min", "Independent task; observe process, not only result"],
    ["95–105 min", "Feedback, exit check and next practice brief"],
  ];
  const factor = example / 105;
  const timing = standard.map(([span, label]) => {
    const [start, end] = span.replace(" min", "").split("–").map(Number);
    const duration = Math.round((end - start) * factor);
    return { duration, label };
  });
  const finalDuration = example - timing.slice(0, -1).reduce((sum, item) => sum + item.duration, 0);
  if (timing.length) timing[timing.length - 1].duration = finalDuration;

  return (
    <section
      id="instructor-start"
      className="manual-instructor mt-12 rounded-xl border border-primary/20 bg-primary/[0.035] p-5 sm:p-8"
    >
      <p className="font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase">
        Facilitator guide
      </p>
      <h2 className="font-display mt-2 text-2xl font-semibold sm:text-3xl">
        Teach for independent performance, not note-taking.
      </h2>
      <p className="text-muted-foreground mt-3 max-w-3xl text-sm leading-relaxed">
        Use the lesson notes as a teaching script, not as a lecture to read aloud. Model the task,
        let each learner practise, correct one misconception at a time, then ask them to repeat the
        task without prompts. This aligns with CEA's Learn → Practice → Create → Correct → Repeat →
        Demonstrate loop.
      </p>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-foreground/10 bg-background/70 p-5">
          <h3 className="font-display text-lg font-semibold">Example {example}-minute run sheet</h3>
          <p className="text-muted-foreground mt-1 text-xs">
            Adjust to the confirmed session timetable; this example does not add independent
            practice to contact hours.
          </p>
          <ol className="mt-4 space-y-3">
            {timing.map((item, index) => (
              <li key={item.label} className="grid grid-cols-[2rem_1fr_auto] gap-3 text-sm">
                <span className="font-mono text-xs text-primary">0{index + 1}</span>
                <span>{item.label}</span>
                <strong className="font-mono text-xs tabular-nums">{item.duration} min</strong>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-foreground/10 bg-background/70 p-5">
          <h3 className="font-display text-lg font-semibold">Before learners arrive</h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground/80">
            <li>
              □ Open and test the software, accounts and classroom files on the actual machines.
            </li>
            <li>
              □ Prepare a fictional practice example; remove any real customer or student data.
            </li>
            <li>
              □ Check power, network, accessibility, screen visibility and a low-bandwidth
              alternative.
            </li>
            <li>
              □ For hardware/security labs, inspect the equipment and confirm the authorized
              practice boundary.
            </li>
            <li>
              □ Decide what observable evidence will show each learner can perform the task alone.
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          [
            "Model",
            "Show the full task once, then repeat more slowly. Say why you make each decision; do not hide recovery steps.",
          ],
          [
            "Fade support",
            "Start with a worked example, guide a shared attempt, then give a similar but not identical task without prompts.",
          ],
          [
            "Check understanding",
            "Use retrieval questions, a short teach-back, an exit ticket and a live practical—not attendance alone.",
          ],
          [
            "Differentiate",
            "Offer a smaller first step and extra repetition to learners who need it; give extension constraints to faster learners.",
          ],
          [
            "Give actionable feedback",
            "Name the observed behaviour, the expected standard and the next repeat. Let the learner correct and try again.",
          ],
          [
            "Protect learners",
            "Ask before sharing work, avoid shaming errors, protect private data and never promise a job, income or external accreditation.",
          ],
        ].map(([title, detail]) => (
          <article
            key={title}
            className="rounded-xl border border-foreground/10 bg-background/70 p-4"
          >
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="text-muted-foreground mt-2 text-xs leading-relaxed">{detail}</p>
          </article>
        ))}
      </div>
      <p className="text-muted-foreground mt-5 border-t border-primary/15 pt-4 text-xs leading-relaxed">
        The current listed timetable and tuition policy remain the source of truth for dates and
        learner terms. This manual does not add new contact hours, fees, accreditation, placement or
        income claims.
      </p>
    </section>
  );
}

export function CourseManualDocument({ course }: { course: ResolvedCourse }) {
  const lessons = course.sessions.filter((session) => session.lecture).length;
  const guidedHours = (course.totalMinutes / 60).toLocaleString("en-NG", {
    maximumFractionDigits: 1,
  });
  return (
    <PageShell hideAssistant>
      <article className="course-manual container-page max-w-5xl pt-10 pb-16 md:pt-16 md:pb-24">
        <nav
          className="cea-no-print flex flex-wrap items-center gap-2 text-sm"
          aria-label="Breadcrumb"
        >
          <a href="/manuals" className="text-muted-foreground hover:text-foreground font-semibold">
            Course manuals
          </a>
          <span className="text-muted-foreground/50">/</span>
          <a
            href={`/classes/${course.slug}`}
            className="text-muted-foreground hover:text-foreground font-semibold"
          >
            {course.title}
          </a>
        </nav>

        <header className="manual-cover mt-8 border-b border-foreground/15 pb-8">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Cyber Elias Academy · learner and facilitator manual
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {course.title}
          </h1>
          <p className="text-muted-foreground mt-4 max-w-3xl text-lg leading-relaxed">
            {course.hook}
          </p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Level", course.level],
              ["Duration", `${course.weeks} weeks`],
              ["Sessions", `${course.sessions.length} lessons`],
              ["Listed guided time", `${guidedHours} hours`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-foreground/10 bg-muted/20 p-3">
                <dt className="text-muted-foreground text-[10px] font-semibold uppercase tracking-wide">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <CourseManualActions />
          <p className="manual-print-only mt-5 hidden text-xs">
            Print-ready course manual · Current CEA catalogue companion · Generated 16 December 2026
          </p>
        </header>

        <section className="manual-overview mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold">Welcome and course purpose</h2>
            <div className="mt-4 space-y-3">
              {course.goal.map((paragraph, index) => (
                <p key={`goal-${index}`} className="text-sm leading-[1.8] text-foreground/80">
                  {paragraph}
                </p>
              ))}
            </div>
            <h3 className="font-display mt-8 text-xl font-semibold">
              What you should be able to do
            </h3>
            <Bullets items={course.outcomes} />
            <div className="mt-7 rounded-xl border border-primary/20 bg-primary/[0.035] p-5">
              <h3 className="font-display text-lg font-semibold">Course evidence</h3>
              <p className="mt-2 text-sm font-semibold">{course.deliverable.title}</p>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                {course.deliverable.detail}
              </p>
            </div>
          </div>
          <aside className="space-y-5">
            <div className="rounded-xl border border-foreground/10 p-5">
              <h3 className="font-display text-lg font-semibold">Before the first class</h3>
              <Bullets items={course.requirements} />
            </div>
            <div className="rounded-xl border border-foreground/10 p-5">
              <h3 className="font-display text-lg font-semibold">Who this course is for</h3>
              <Bullets items={course.audience} />
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.035] p-5">
              <h3 className="font-display text-lg font-semibold">How to use this manual</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Read one session before class, practise its task, then return to the mastery check
                after class. Ask the instructor to watch you perform the task without prompts.
                Expand one chapter at a time online; use Print / Save as PDF to create a copy with
                all chapters expanded.
              </p>
            </div>
          </aside>
        </section>

        <section className="manual-sequence mt-12" aria-labelledby="manual-sequence-title">
          <h2 id="manual-sequence-title" className="font-display text-2xl font-semibold">
            Course sequence
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            The chapter order mirrors the current published course outline. Session time is the
            listed classroom duration; personal practice between classes is separate.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-foreground/10">
            <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
              <thead className="bg-muted/35">
                <tr>
                  {["Week", "Session", "Topic", "Time", "Online note"].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="border-b border-foreground/10 px-3 py-3 text-xs font-semibold uppercase tracking-wide"
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {course.sessions.map((session) => (
                  <tr key={session.slug} className="border-b border-foreground/10 last:border-0">
                    <td className="px-3 py-3">{session.week}</td>
                    <td className="px-3 py-3">{session.number}</td>
                    <th scope="row" className="px-3 py-3 font-semibold">
                      {session.title}
                    </th>
                    <td className="px-3 py-3 tabular-nums">{session.minutes} min</td>
                    <td className="px-3 py-3">
                      {session.lecture ? "Complete lesson" : "Outline only"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <InstructorGuide course={course} />

        <section className="manual-sessions mt-12" aria-labelledby="manual-sessions-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                Complete class notes
              </p>
              <h2
                id="manual-sessions-title"
                className="font-display mt-2 text-2xl font-semibold sm:text-3xl"
              >
                Session-by-session teaching and practice
              </h2>
              <p className="text-muted-foreground mt-2 max-w-3xl text-sm leading-relaxed">
                Each chapter contains the concept notes, objectives, demonstration sequence, guided
                and independent work, common mistakes, safety information where relevant, homework
                and an observable rubric.
              </p>
            </div>
            <p className="text-muted-foreground font-mono text-xs">
              {lessons}/{course.sessions.length} complete lesson packages
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {course.sessions.map((session) => (
              <SessionChapter key={session.slug} courseSlug={course.slug} session={session} />
            ))}
          </div>
        </section>

        <section className="manual-assessment mt-12 rounded-xl border border-foreground/12 p-5 sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Course completion and feedback</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold">What good evidence looks like</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                A learner can explain the goal, perform the relevant task on their own, correct a
                reasonable mistake and produce the course deliverable. Attendance supports learning
                but is not a substitute for demonstrating the skill.
              </p>
              <Bullets
                items={[
                  "Save a dated copy of work in a folder you control.",
                  "Use a rubric before submission and improve the weakest item.",
                  "Ask for feedback on one observable behaviour, then repeat the task.",
                  "Remove private details before sharing work in a portfolio.",
                ]}
              />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">
                Responsible AI and academic integrity
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                Use AI only when your instructor or the task permits it. Do not upload confidential,
                personal, student, health, financial or security-sensitive information. Verify
                claims, disclose assistance when required, cite source material and be ready to
                explain every part of your submitted work. Human instructors make assessment
                decisions.
              </p>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                This course manual supports practice; it does not represent external accreditation,
                a job guarantee, a business-income promise or a claim that every learner will reach
                the same result.
              </p>
            </div>
          </div>
        </section>

        {course.faqs.length > 0 && (
          <section className="manual-course-faq mt-12">
            <h2 className="font-display text-2xl font-semibold">Course questions</h2>
            <div className="mt-3 divide-y divide-foreground/10">
              {course.faqs.map((faq) => (
                <details key={faq.q} className="py-4">
                  <summary className="cursor-pointer text-sm font-semibold">{faq.q}</summary>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <footer className="manual-footer mt-12 border-t border-foreground/15 pt-6">
          <p className="text-xs font-semibold">
            Cyber Elias Academy · {course.title} learner and facilitator manual
          </p>
          <p className="text-muted-foreground mt-2 max-w-4xl text-xs leading-relaxed">
            Prepared from the current CEA course catalogue and its published session lectures. The
            manual is a classroom companion, not an external qualification or substitute for
            instructor supervision. Confirm current dates, software access, equipment and learner
            policies before the cohort. Course content should be checked against the software and
            safety conditions used in class.
          </p>
          <p className="text-muted-foreground mt-2 text-[10px]">
            © Cyber Elias Academy. For personal study and course delivery. Do not redistribute or
            resell without permission.
          </p>
          <p className="cea-no-print mt-5 flex flex-wrap gap-4 text-sm">
            <a href="/manuals" className="font-semibold text-primary underline underline-offset-2">
              All course manuals
            </a>
            <a
              href={`/classes/${course.slug}`}
              className="font-semibold text-primary underline underline-offset-2"
            >
              Course details
            </a>
            <a
              href={`/tools/courses/${course.slug}`}
              className="font-semibold text-primary underline underline-offset-2"
            >
              Practice workbench
            </a>
          </p>
        </footer>
      </article>
    </PageShell>
  );
}
