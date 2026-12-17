"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { api } from "@/lib/api";
import { DropMark } from "./Logo";

type Message = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Who can donate blood?",
  "How should I prepare before donating?",
  "How often can I donate?",
  "What should I do after donating?",
];

const GREETING: Message = {
  role: "assistant",
  content:
    "Hi, I'm Drop 👋 Ask me anything about blood donation: eligibility, preparation, the process, or aftercare. I share general information, so for your own health please check with a doctor.",
};

/** Renders **bold** and simple "- " bullet lines. */
function renderText(text: string) {
  const inline = (line: string): ReactNode[] =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
    );
  return text.split("\n").map((line, i) => {
    const bullet = /^\s*[-*•]\s+/.test(line) || /^\s*\d+\.\s+/.test(line);
    if (!line.trim()) return <div key={i} className="h-2" />;
    return bullet ? (
      <div key={i} className="flex gap-2 pl-1">
        <span className="text-primary">•</span>
        <span>{inline(line.replace(/^\s*([-*•]|\d+\.)\s+/, ""))}</span>
      </div>
    ) : (
      <p key={i}>{inline(line.replace(/^#+\s*/, ""))}</p>
    );
  });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const history = next.filter((m) => m !== GREETING);
      const { data } = await api.post<{ reply: string }>("/chat", { messages: history });
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Sorry, I couldn't answer right now. Please try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="flex h-[min(560px,calc(100dvh-7rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-2xl shadow-ink/15"
            aria-label="Blood donation assistant"
          >
            <header className="flex items-center gap-3 bg-secondary px-4 py-3 text-secondary-content">
              <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
                <DropMark className="size-5" />
              </span>
              <div className="flex-1">
                <p className="font-semibold leading-tight text-white">Ask Drop</p>
                <p className="text-xs text-secondary-content/70">AI guide to blood donation</p>
              </div>
              <button className="btn btn-ghost btn-sm btn-circle text-white" onClick={() => setOpen(false)} aria-label="Close chat">
                <FiX className="size-4" />
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-base-200/60 p-4 text-sm leading-relaxed">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] space-y-1 rounded-2xl px-3.5 py-2.5 ${
                      m.role === "user" ? "rounded-br-md bg-primary text-primary-content" : "rounded-bl-md border border-base-300 bg-base-100 text-ink"
                    }`}
                  >
                    {renderText(m.content)}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-base-300 bg-base-100 px-4 py-3">
                    <span className="loading loading-dots loading-sm text-primary" />
                  </div>
                </div>
              )}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => send(s)} className="rounded-full border border-base-300 bg-base-100 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-primary hover:text-primary">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              className="flex items-center gap-2 border-t border-base-300 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="Ask about blood donation…"
                className="input input-sm h-10 flex-1 rounded-full border-base-300 bg-base-100 focus:border-primary"
                aria-label="Your question"
              />
              <button className="btn btn-primary btn-circle btn-sm size-10" disabled={loading || !input.trim()} aria-label="Send">
                <FiSend />
              </button>
            </form>
            <p className="px-4 pb-3 text-center text-[11px] text-muted">General information only. Not medical advice.</p>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className="btn btn-primary h-14 rounded-full px-5 shadow-lg shadow-primary/30"
        aria-label={open ? "Close assistant" : "Open blood donation assistant"}
      >
        {open ? <FiX className="size-5" /> : <FiMessageCircle className="size-5" />}
        <span className="hidden font-semibold sm:inline">{open ? "Close" : "Ask Drop"}</span>
      </button>
    </div>
  );
}
