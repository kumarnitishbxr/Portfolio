import { useState } from "react";
import { FiMessageSquare, FiSend } from "react-icons/fi";
import { chatbotPrompts } from "../data/portfolioData";

const cannedResponses = {
  "Ask about my AI journey":
    "My AI journey became serious when I moved from building standard web apps to designing products that could reason, summarize, and guide users through complex tasks.",
  "What kind of roles am I targeting?":
    "I’m strongest in AI engineering, full stack product roles, and fast-moving teams where design sensitivity matters as much as implementation quality.",
  "Which project best represents my strengths?":
    "OmniServe (Restaurant SaaS) and StartupOps best represent the blend: product thinking, real-time architecture, interface polish, and engineering clarity.",
  "What drives my work ethic?":
    "I care about momentum. Shipping meaningful work consistently has shaped both my learning style and my confidence."
};

export default function ChatbotWidget() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "I’m the on-site guide. Ask about skills, projects, goals, or the story behind the journey."
    }
  ]);

  const ask = (prompt) => {
    setMessages((current) => [
      ...current,
      { role: "user", text: prompt },
      { role: "assistant", text: cannedResponses[prompt] || "That part is still being personalized." }
    ]);
  };

  return (
    <div className="glass-panel rounded-[30px] p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue to-accent-cyan text-base-950">
          <FiMessageSquare />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-white">Ask the AI Biography Guide</h3>
          <p className="text-sm text-white/55">An interactive shortcut into my story, strengths, and direction.</p>
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {messages.slice(-4).map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`rounded-2xl px-4 py-3 text-sm ${
              message.role === "assistant" ? "bg-white/5 text-white/75" : "bg-accent-blue/20 text-white"
            }`}
          >
            {message.text}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {chatbotPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => ask(prompt)}
            className="rounded-full border border-white/10 px-3 py-2 text-left text-xs text-white/70 transition hover:border-accent-cyan/40 hover:text-white"
          >
            {prompt}
          </button>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/40">
        <FiSend />
        Fully local demo mode. Replace with a real LLM backend when ready.
      </div>
    </div>
  );
}
