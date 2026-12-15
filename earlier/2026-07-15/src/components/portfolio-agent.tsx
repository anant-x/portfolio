"use client";

import {
  ArrowUpRight,
  Bot,
  LoaderCircle,
  Send,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

type AgentSource = {
  label: string;
  href: string;
};

type AgentResponse = {
  reply: string;
  sources: AgentSource[];
  steps: string[];
};

type AgentMessage = AgentResponse & {
  id: string;
  prompt?: string;
  role: "agent" | "visitor";
};

const starterMessage: AgentMessage = {
  id: "ready",
  role: "agent",
  reply:
    "Ask about a project, an AI workflow, or what I am learning. I will trace the answer back to the relevant work rather than inventing a generic response.",
  steps: ["Portfolio index ready", "6 project records connected"],
  sources: [
    { label: "Project archive", href: "/projects" },
    { label: "Now", href: "/now" },
  ],
};

const quickPrompts = [
  "Which projects use agentic AI?",
  "How does Placement Prep AI make feedback useful?",
  "Show the live products",
  "What is Anant learning now?",
] as const;

export function PortfolioAgent() {
  const [messages, setMessages] = useState<AgentMessage[]>([starterMessage]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  async function askAgent(rawPrompt: string) {
    const prompt = rawPrompt.trim().slice(0, 500);
    if (!prompt || isThinking) return;

    const visitorMessage: AgentMessage = {
      id: `visitor-${Date.now()}`,
      role: "visitor",
      prompt,
      reply: prompt,
      steps: [],
      sources: [],
    };

    setMessages((current) => [...current, visitorMessage]);
    setInput("");
    setError("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/portfolio-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: prompt }),
      });
      const payload = (await response.json()) as Partial<AgentResponse> & {
        error?: string;
      };
      if (!response.ok || !payload.reply) {
        throw new Error(
          payload.error ??
            "The portfolio agent could not answer that just now.",
        );
      }

      setMessages((current) => [
        ...current,
        {
          id: `agent-${Date.now()}`,
          role: "agent",
          reply: payload.reply,
          steps: payload.steps ?? [],
          sources: payload.sources ?? [],
        },
      ]);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "The portfolio agent could not answer that just now.",
      );
    } finally {
      setIsThinking(false);
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void askAgent(input);
  }

  function keyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    void askAgent(input);
  }

  return (
    <section
      id="portfolio-agent"
      className="portfolio-agent"
      aria-labelledby="portfolio-agent-title"
    >
      <div className="agent-grid" aria-hidden="true" />
      <div className="agent-telemetry" aria-hidden="true">
        <span>Portfolio index</span>
        <span className="agent-pulse" />
        <span>Source route active</span>
      </div>
      <header className="agent-header">
        <div className="agent-mark">
          <Bot aria-hidden="true" />
        </div>
        <div>
          <p className="project-label">Portfolio agent / grounded mode</p>
          <h2 id="portfolio-agent-title">Explore the work with context.</h2>
        </div>
        <span className="agent-status">
          <i aria-hidden="true" /> Index ready
        </span>
      </header>

      <div className="agent-brief">
        <p>
          A small retrieval agent for this portfolio. It looks through actual
          case-study data, routes the question, and shows the sources it used.
        </p>
        <div
          className="agent-capabilities"
          aria-label="Portfolio agent capabilities"
        >
          <span>
            <TerminalSquare aria-hidden="true" /> Project evidence
          </span>
          <span>
            <Sparkles aria-hidden="true" /> AI workflows
          </span>
        </div>
      </div>

      <div className="agent-thread" aria-live="polite" aria-busy={isThinking}>
        {messages.slice(-4).map((message) => (
          <article
            key={message.id}
            className="agent-message"
            data-role={message.role}
          >
            {message.role === "visitor" ? (
              <p>{message.reply}</p>
            ) : (
              <>
                <div className="agent-message-label">
                  <Bot aria-hidden="true" />
                  <span>Portfolio agent</span>
                </div>
                <p>{message.reply}</p>
                {message.steps.length ? (
                  <ol className="agent-steps">
                    {message.steps.map((step, index) => (
                      <li key={`${message.id}-${step}`}>
                        <span>0{index + 1}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                ) : null}
                {message.sources.length ? (
                  <div className="agent-sources" aria-label="Sources used">
                    {message.sources.map((source) => (
                      <Link key={source.href} href={source.href}>
                        {source.label} <ArrowUpRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </>
            )}
          </article>
        ))}
        {isThinking ? (
          <div className="agent-thinking" role="status">
            <LoaderCircle aria-hidden="true" />
            <span>Reading the relevant work…</span>
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="agent-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="agent-prompt-bank" aria-label="Suggested questions">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void askAgent(prompt)}
          >
            {prompt}
          </button>
        ))}
      </div>

      <form className="agent-composer" onSubmit={submit}>
        <label htmlFor="portfolio-agent-input" className="sr-only">
          Ask the portfolio agent
        </label>
        <textarea
          ref={inputRef}
          id="portfolio-agent-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={keyDown}
          placeholder="Ask about a product, workflow, or learning focus…"
          maxLength={500}
          rows={1}
          disabled={isThinking}
        />
        <button
          type="submit"
          aria-label="Send question to portfolio agent"
          disabled={!input.trim() || isThinking}
        >
          <Send aria-hidden="true" />
          <span>Send</span>
        </button>
      </form>
      <p className="agent-disclosure">
        Grounded in portfolio content · no invented claims · sources shown with
        every answer
      </p>
    </section>
  );
}
