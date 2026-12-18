"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "@/lib/next-compat/router";
import {
  ArrowUpRight,
  Bot,
  Check,
  ExternalLink,
  GraduationCap,
  Loader2,
  MessageCircle,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTurnstile } from "@/components/turnstile";
import { cn } from "@/lib/utils";
import {
  askAssistant,
  fetchAssistantIntro,
  whatsappHref,
  type AssistantIntro,
  type AssistantSource,
  type AssistantTurn,
} from "@/lib/api/assistant";
import { ApiError } from "@/lib/errors";

const STORAGE_KEY = "cea-assistant-thread-v2";
const LEGACY_STORAGE_KEY = "cea-assistant-thread";
const MAX_MESSAGES = 8;
const MAX_MESSAGE_CHARS = 1000;
const MAX_TOTAL_CHARS = 4000;
const SESSION_TTL_MS = 30 * 60 * 1000;

const FALLBACK_INTRO: AssistantIntro = {
  enabled: true,
  greeting:
    "Hi, I’m the CEA assistant. Ask about courses, get a plain-language study explanation, or find a free practice tool. For current dates or a personal case, I’ll point you to a person.",
  suggestions: [
    "How much is the web development course?",
    "Which course should I start with if I'm a beginner?",
    "How do I write a one-page CV with no experience?",
    "What does a CVSS score actually measure?",
    "Which free tool can help me practise Excel?",
  ],
  whatsapp: "2349058628386",
  helpEmail: "help@cea.ng",
};

type ChatTurn = AssistantTurn & { sources?: AssistantSource[] };
type StoredThread = { turns: ChatTurn[]; updatedAt: number; expiresAt: number };

function safeSources(value: unknown): AssistantSource[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value
    .filter((item): item is AssistantSource => {
      if (typeof item !== "object" || item === null) return false;
      const source = item as Partial<AssistantSource>;
      const routeIsSafe =
        (source.kind === "lesson" &&
          typeof source.href === "string" &&
          /^\/blog\/[a-zA-Z0-9-]+$/.test(source.href)) ||
        (source.kind === "tool" &&
          typeof source.href === "string" &&
          /^\/tools\/[a-zA-Z0-9-]+$/.test(source.href)) ||
        (source.kind === "page" &&
          typeof source.href === "string" &&
          /^\/(?:classes(?:\/[a-zA-Z0-9-]+)?|apply|contact|certificates\/verify)$/.test(
            source.href,
          ));
      if (!routeIsSafe || typeof source.href !== "string" || typeof source.title !== "string")
        return false;
      if (seen.has(source.href)) return false;
      seen.add(source.href);
      return true;
    })
    .slice(0, 3)
    .map((source) => ({ ...source, title: source.title.slice(0, 120) }));
}

function readStoredThread(): StoredThread | null {
  try {
    const current = sessionStorage.getItem(STORAGE_KEY);
    const legacy = current ? null : sessionStorage.getItem(LEGACY_STORAGE_KEY);
    const raw = current ?? legacy;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    const now = Date.now();
    const legacyArray = Array.isArray(parsed);
    const record =
      !legacyArray && typeof parsed === "object" && parsed !== null
        ? (parsed as { turns?: unknown; updatedAt?: unknown; expiresAt?: unknown })
        : null;
    const updatedAt = typeof record?.updatedAt === "number" ? record.updatedAt : now;
    const expiresAt =
      typeof record?.expiresAt === "number"
        ? Math.min(record.expiresAt, updatedAt + SESSION_TTL_MS)
        : updatedAt + SESSION_TTL_MS;
    const rawTurns = legacyArray ? parsed : record?.turns;

    if (now > expiresAt || now - updatedAt > SESSION_TTL_MS || !Array.isArray(rawTurns)) {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(LEGACY_STORAGE_KEY);
      return null;
    }

    const turns = rawTurns
      .filter(
        (turn): turn is ChatTurn =>
          typeof turn === "object" &&
          turn !== null &&
          ((turn as ChatTurn).role === "user" || (turn as ChatTurn).role === "assistant") &&
          typeof (turn as ChatTurn).content === "string",
      )
      .map((turn) => ({
        role: turn.role,
        content: turn.content.slice(0, MAX_MESSAGE_CHARS),
        ...(turn.role === "assistant" ? { sources: safeSources(turn.sources) } : {}),
      }))
      .slice(-MAX_MESSAGES);

    if (legacy) sessionStorage.removeItem(LEGACY_STORAGE_KEY);
    return { turns, updatedAt, expiresAt };
  } catch {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // The assistant still works in memory if browser storage is unavailable.
    }
    return null;
  }
}

function currentPage(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const pathname = window.location.pathname;
  return /^\/(?!\/)[a-zA-Z0-9._~/-]{0,119}$/.test(pathname) ? pathname : undefined;
}

export function ChatWidget() {
  const id = useId();
  const panelId = `cea-assistant-panel-${id}`;
  const inputId = `cea-assistant-input-${id}`;
  const [open, setOpen] = useState(false);
  const [intro, setIntro] = useState(FALLBACK_INTRO);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [unreachable, setUnreachable] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [sessionExpiresAt, setSessionExpiresAt] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inFlight = useRef(false);
  const {
    enabled: captchaEnabled,
    token: captchaToken,
    reset: resetCaptcha,
    Widget: CaptchaWidget,
  } = useTurnstile();

  useEffect(() => {
    const saved = readStoredThread();
    if (saved) {
      setTurns(saved.turns);
      setSessionExpiresAt(saved.expiresAt);
    }
    setHydrated(true);

    let cancelled = false;
    fetchAssistantIntro()
      .then((data) => {
        if (cancelled) return;
        setIntro({ ...FALLBACK_INTRO, ...data });
        setUnreachable(false);
      })
      .catch(() => {
        if (!cancelled) setUnreachable(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated || busy) return;
    try {
      if (turns.length === 0) {
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        const expiresAt = sessionExpiresAt || Date.now() + SESSION_TTL_MS;
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            turns: turns.slice(-MAX_MESSAGES),
            updatedAt: Math.max(0, expiresAt - SESSION_TTL_MS),
            expiresAt,
          } satisfies StoredThread),
        );
      }
      sessionStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Persistence is optional; never prevent the assistant from replying.
    }
  }, [busy, hydrated, sessionExpiresAt, turns]);

  useEffect(() => {
    if (!hydrated || busy || turns.length === 0 || sessionExpiresAt <= 0) return;
    const timeout = window.setTimeout(
      () => {
        setTurns([]);
        setSessionExpiresAt(0);
        resetCaptcha();
        setNotice("Chat history was cleared after 30 minutes without activity.");
      },
      Math.max(0, sessionExpiresAt - Date.now()),
    );
    return () => window.clearTimeout(timeout);
  }, [busy, hydrated, resetCaptcha, sessionExpiresAt, turns.length]);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open, turns, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const firstMessage = turns.length === 0;
  const characterTotal =
    turns.reduce((sum, turn) => sum + turn.content.length, 0) + draft.trim().length;
  const lastQuestion = useMemo(
    () => [...turns].reverse().find((turn) => turn.role === "user")?.content ?? "",
    [turns],
  );

  const clearChat = useCallback(() => {
    if (busy) return;
    setTurns([]);
    setSessionExpiresAt(0);
    setDraft("");
    setNotice(null);
    resetCaptcha();
    try {
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // In-memory clear still succeeds.
    }
    inputRef.current?.focus();
  }, [busy, resetCaptcha]);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || busy || inFlight.current) return;
      if (question.length > MAX_MESSAGE_CHARS) {
        setNotice(
          `Please keep each question under ${MAX_MESSAGE_CHARS.toLocaleString()} characters.`,
        );
        return;
      }
      const firstTurn = turns.length === 0;
      if (firstTurn && captchaEnabled && !captchaToken) {
        setNotice("Please complete the quick human check below first.");
        return;
      }
      const total = turns.reduce((sum, turn) => sum + turn.content.length, 0) + question.length;
      if (total > MAX_TOTAL_CHARS) {
        setNotice(
          "This conversation has reached its size limit. Clear it to start a new chat, or continue with a person.",
        );
        return;
      }

      setDraft("");
      setNotice(null);
      const next: ChatTurn[] = [...turns, { role: "user" as const, content: question }].slice(
        -MAX_MESSAGES,
      );
      setTurns(next);
      setSessionExpiresAt(Date.now() + SESSION_TTL_MS);
      setBusy(true);
      inFlight.current = true;
      try {
        const result = await askAssistant(
          next,
          firstTurn ? captchaToken : undefined,
          currentPage(),
        );
        const sources = safeSources(result.sources);
        setTurns((current) =>
          [...current, { role: "assistant" as const, content: result.answer, sources }].slice(
            -MAX_MESSAGES,
          ),
        );
        if (result.suggestions?.length) {
          setIntro((current) => ({ ...current, suggestions: result.suggestions!.slice(0, 5) }));
        }
        setUnreachable(false);
        if (firstTurn) resetCaptcha();
        setNotice(
          result.mock
            ? "A backup answer is being shown. Check the linked CEA resource or contact a person for current details."
            : null,
        );
      } catch (error) {
        const apiError = error instanceof ApiError ? error : null;
        const status = apiError?.status ?? 0;
        const rateLimited = status === 429;
        const serverFault = status === 0 || status >= 500;
        if (serverFault) setUnreachable(true);
        setTurns((current) =>
          [
            ...current,
            {
              role: "assistant" as const,
              content: rateLimited
                ? (apiError?.message ?? "Please wait a little before asking again.")
                : serverFault
                  ? "I can’t reach the academy’s server right now. Please try the related guide below, or contact us on WhatsApp at 0905 862 8386 or email help@cea.ng."
                  : (apiError?.message ??
                    "I couldn’t complete that answer just now. Please contact us on WhatsApp at 0905 862 8386 or email help@cea.ng."),
            },
          ].slice(-MAX_MESSAGES),
        );
        setNotice(
          rateLimited
            ? "Please wait before trying again."
            : serverFault
              ? "Server unreachable"
              : "Assistant unavailable",
        );
        if (firstTurn) resetCaptcha();
      } finally {
        setBusy(false);
        setSessionExpiresAt(Date.now() + SESSION_TTL_MS);
        inFlight.current = false;
      }
    },
    [busy, captchaEnabled, captchaToken, resetCaptcha, turns],
  );

  if (!intro.enabled) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close the CEA assistant" : "Ask the CEA assistant a question"}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "fixed right-4 bottom-[4.5rem] z-[80] flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lg transition-transform",
          "bg-primary text-primary-foreground hover:scale-[1.03] focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
          "sm:right-6 sm:bottom-[4.75rem]",
        )}
      >
        {open ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="size-5" aria-hidden="true" />
        )}
        <span className={cn("hidden sm:inline", open && "sm:hidden")}>Ask a question</span>
      </button>

      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-label="Cyber Elias Academy assistant"
          className={cn(
            "bg-card fixed right-4 bottom-[8.5rem] z-[80] flex w-[min(92vw,27rem)] flex-col overflow-hidden rounded-xl border shadow-2xl",
            "max-h-[calc(100dvh-11rem)] sm:max-h-[min(68vh,38rem)] sm:right-6 sm:bottom-[9rem]",
          )}
        >
          <header className="bg-brand-panel text-brand-panel-foreground flex items-center gap-3 px-4 py-3">
            <span className="bg-brand-panel-soft text-brand-accent grid size-9 shrink-0 place-items-center rounded-full">
              <Bot className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">CEA assistant</p>
              <p className="text-brand-panel-muted truncate text-xs">
                Courses · study help · free tools
              </p>
            </div>
            {turns.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearChat}
                disabled={busy}
                className="text-brand-panel-foreground hover:bg-brand-panel-soft"
              >
                Clear
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="text-brand-panel-foreground hover:bg-brand-panel-soft size-8"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <X className="size-4" />
            </Button>
          </header>

          <div
            ref={scrollRef}
            className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {unreachable && (
              <p
                role="status"
                className="border-destructive/30 bg-destructive/10 text-foreground rounded-lg border px-3 py-2 text-xs leading-relaxed"
              >
                <strong className="font-semibold">The assistant server is unreachable.</strong> You
                can still open a CEA guide or contact a person below.
              </p>
            )}
            <Bubble role="assistant">{intro.greeting}</Bubble>

            {turns.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {intro.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void send(suggestion)}
                    className="bg-muted hover:bg-muted/70 text-muted-foreground rounded-full border px-3 py-1.5 text-left text-xs font-medium transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {turns.map((turn, index) => (
              <div key={`${turn.role}-${index}`} className="space-y-2">
                <Bubble role={turn.role}>{turn.content}</Bubble>
                {turn.role === "assistant" && turn.sources && turn.sources.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pl-1">
                    {turn.sources.map((source) => (
                      <li key={source.href}>
                        <Link
                          to={source.href}
                          className="border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium"
                        >
                          <span className="truncate">{source.title}</span>
                          <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {busy && (
              <div className="text-muted-foreground flex items-center gap-2 text-xs">
                <Loader2 className="size-3.5 animate-spin" /> Thinking…
              </div>
            )}
            {notice && (
              <p role="status" className="text-muted-foreground text-xs italic">
                {notice}
              </p>
            )}
          </div>

          <div className="border-t px-4 py-3">
            {firstMessage && captchaEnabled && <CaptchaWidget className="mb-2" />}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(draft);
              }}
            >
              <label htmlFor={inputId} className="sr-only">
                Your question
              </label>
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  id={inputId}
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    setNotice(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      void send(draft);
                    }
                  }}
                  placeholder="Ask about a course, study topic or tool…"
                  maxLength={MAX_MESSAGE_CHARS + 1}
                  rows={1}
                  aria-describedby={`${inputId}-hint`}
                  disabled={busy}
                  className="border-input bg-background focus-visible:ring-ring min-h-10 min-w-0 flex-1 resize-y rounded-lg border px-3 py-2 text-sm leading-relaxed focus-visible:ring-2 focus-visible:outline-none"
                />
                <Button
                  type="submit"
                  size="icon"
                  disabled={
                    busy || !draft.trim() || (firstMessage && captchaEnabled && !captchaToken)
                  }
                  aria-label="Send question"
                >
                  <Send className="size-4" />
                </Button>
              </div>
              <div className="text-muted-foreground mt-1 flex items-center justify-between gap-2 text-[10px]">
                <span id={`${inputId}-hint`}>Enter to send · Shift+Enter for a new line</span>
                <span
                  className={
                    draft.length > MAX_MESSAGE_CHARS || characterTotal > MAX_TOTAL_CHARS
                      ? "text-destructive"
                      : ""
                  }
                >
                  {draft.length}/{MAX_MESSAGE_CHARS}
                </span>
              </div>
            </form>

            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <a
                href={whatsappHref(lastQuestion, intro.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium"
              >
                <MessageCircle className="size-3.5" /> WhatsApp
              </a>
              <span className="text-muted-foreground/50">·</span>
              <Link
                to="/apply"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium"
              >
                <GraduationCap className="size-3.5" /> Apply
              </Link>
              <Link
                to="/classes"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-medium"
              >
                <ArrowUpRight className="size-3.5" /> Courses
              </Link>
              <Badge variant="secondary" className="ml-auto h-5 px-1.5 text-[10px] font-medium">
                AI · check important details
              </Badge>
            </div>
            <p className="text-muted-foreground mt-2 text-[10px] leading-relaxed">
              Do not share passwords, payment details, NIN/BVN or private records. Questions are
              kept for 30 days, then removed by daily cleanup; this chat stays in this browser tab
              for up to 30 minutes of inactivity.{" "}
              <Link to="/privacy" className="text-primary underline underline-offset-2">
                Privacy
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex", isUser && "justify-end")}>
      <p
        className={cn(
          "max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap",
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "bg-muted text-foreground rounded-bl-md",
        )}
      >
        {children}
      </p>
    </div>
  );
}
