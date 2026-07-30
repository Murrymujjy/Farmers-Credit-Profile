import { useEffect, useRef, useState } from "react";
import Icon from "../components/Icon";
import { askChatbot } from "../lib/api";

interface Message {
  role: "assistant" | "user";
  content: string;
}

const SUGGESTIONS = [
  "Will a 40-year-old farmer in a rural area with secondary education get a loan?",
  "What about a 22-year-old urban farmer with no phone access?",
  "Does a woman with access to support and tertiary education qualify?",
];

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your AI credit scoring assistant. Describe a farmer's profile and I'll estimate their loan approval odds.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await askChatbot(text);
      setMessages((m) => [...m, { role: "assistant", content: res.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Sorry, I couldn't reach the scoring service." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section max-w-3xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">AI Assistant</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Ask about a farmer's credit profile</h1>
        <p className="mt-2 text-earth-700">
          Describe a farmer in plain language — age, location, education, phone access — and get an instant estimate.
        </p>
      </div>

      <div className="card mt-8 flex h-[32rem] flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === "user" ? "bg-forest-700 text-cream-50" : "bg-sage-100 text-earth-900"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-sage-100 px-4 py-2.5 text-sm text-earth-600">Thinking…</div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-sage-200 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="rounded-full border border-sage-300 px-3 py-1 text-xs text-earth-700 hover:bg-sage-50"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here..."
              className="w-full rounded-full border border-sage-200 px-4 py-2.5 text-sm focus:border-forest-500 focus:outline-none"
            />
            <button type="submit" className="btn-primary" disabled={loading}>
              <Icon name="chat" className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
