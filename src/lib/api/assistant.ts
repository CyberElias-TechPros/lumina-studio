import { apiFetch } from "@/lib/api/client";

/** Public site assistant — see backend/src/routes/assistant.ts. */

export interface AssistantTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantSource {
  kind: "lesson" | "tool" | "page";
  /** Same-origin public route, never a provider-supplied URL. */
  href: string;
  title: string;
  summary?: string;
}

export interface AssistantIntro {
  enabled: boolean;
  greeting: string;
  suggestions: readonly string[];
  whatsapp: string;
  helpEmail: string;
}

export interface AssistantReply {
  answer: string;
  /** True when a deterministic, non-provider fallback was returned. */
  mock: boolean;
  disabled?: boolean;
  budgetExhausted?: boolean;
  suggestions?: string[];
  sources?: AssistantSource[];
}

export function fetchAssistantIntro(): Promise<AssistantIntro> {
  return apiFetch<AssistantIntro>("/v1/assistant/intro");
}

export function askAssistant(
  messages: AssistantTurn[],
  turnstileToken?: string,
  page?: string,
): Promise<AssistantReply> {
  return apiFetch<AssistantReply>("/v1/assistant/chat", {
    method: "POST",
    body: {
      messages,
      ...(turnstileToken ? { turnstileToken } : {}),
      ...(page ? { page } : {}),
    },
  });
}

/** Pre-filled WhatsApp deep link, carrying the visitor's last question. */
export function whatsappHref(question: string, whatsapp: string): string {
  const text = question.trim()
    ? `Hi, I was asking on cea.ng: "${question.trim().slice(0, 200)}"`
    : "Hi, I have a question about your courses.";
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}
