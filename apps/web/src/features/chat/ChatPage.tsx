
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Bot,
  Sparkles,
  Send,
  Plus,
  User,
  LoaderCircle,
  FileText,
  Workflow,
  BrainCircuit,
  Zap,
  MessageSquare,
  Paperclip,
  Globe2,
  Code2,
  Lightbulb,
  ShieldCheck,
  ChevronDown,
  Stars,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import api from "../../lib/api";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

type ChatPageProps = {
  conversationId?: string | null;
};

const prompts = [
  {
    icon: BrainCircuit,
    title: "AI & Technology",
    description: "Explore AI, technology and new ideas.",
    prompt: "Explain how AI agents work with practical examples.",
    color: "text-violet-500",
    glow: "hover:shadow-violet-500/10",
  },
  {
    icon: FileText,
    title: "Document Analysis",
    description: "Understand and summarize documents.",
    prompt: "How can I analyze company documents using AI?",
    color: "text-blue-500",
    glow: "hover:shadow-blue-500/10",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Make repetitive work easier.",
    prompt: "Suggest business workflows that can be automated.",
    color: "text-emerald-500",
    glow: "hover:shadow-emerald-500/10",
  },
  {
    icon: Code2,
    title: "Developer Assistant",
    description: "Get help with coding and debugging.",
    prompt: "How can you help me with Node.js development?",
    color: "text-orange-500",
    glow: "hover:shadow-orange-500/10",
  },
];

export default function ChatPage({
  conversationId = null,
}: ChatPageProps) {
  const { user, accessToken, isAuthenticated } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [activeConversationId, setActiveConversationId] =
  useState<string | null>(conversationId);

useEffect(() => {
  setActiveConversationId(conversationId);
}, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Send Chat Message
// Send Chat Message
const sendMessage = async (value: string) => {
  const message = value.trim();

  if (!message || loading) return;

  if (!isAuthenticated || !accessToken) {
    setError("Please login to use TeamDesk AI.");
    return;
  }

  setMessages((previous) => [
    ...previous,
    {
      id: Date.now(),
      role: "user",
      content: message,
    },
  ]);

  setInput("");
  setError("");
  setLoading(true);

  try {
    let currentConversationId = activeConversationId;

    // Create conversation if one does not exist
    if (!currentConversationId) {
      const conversationResponse = await api.post(
        "/conversations",
        {
          title: message.slice(0, 60),
        }
      );

      if (!conversationResponse.data?.success) {
        throw new Error(
          conversationResponse.data?.message ||
            "Unable to create conversation."
        );
      }

      currentConversationId =
        conversationResponse.data?.conversation?.conversationId;

      if (!currentConversationId) {
        throw new Error("Conversation ID not received from server.");
      }

      setActiveConversationId(currentConversationId);
    }

    // Send message to AI
    const response = await api.post("/chat", {
      message,
      conversationId: currentConversationId,
    });

    const result = response.data;

    if (!result?.success) {
      throw new Error(
        result?.message || "Unable to generate response."
      );
    }

    const aiResponse = result.message;

    const responseContent =
      typeof aiResponse === "string"
        ? aiResponse
        : aiResponse?.aiResponse ||
          aiResponse?.content ||
          JSON.stringify(aiResponse);

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now() + 1,
        role: "assistant",
        content: responseContent,
      },
    ]);
  } catch (err: any) {
    console.error("Chat API Error:", err);

    setError(
      err.response?.data?.message ||
        err.message ||
        "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
};

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(input);
  };

const handleNewChat = () => {
  if (loading) return;

  setMessages([]);
  setInput("");
  setError("");
  setActiveConversationId(null);

  textareaRef.current?.focus();
};

  return (
    <div className="relative isolate min-h-[calc(100vh-5rem)] overflow-hidden bg-[#f0f1fb] text-slate-900 transition-colors duration-500 dark:bg-[#080b14] dark:text-white">

      {/* Ambient Background Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-20 h-[450px] w-[450px] rounded-full bg-violet-400/25 blur-[130px] dark:bg-violet-700/20" />
        <div className="absolute right-0 top-20 h-[420px] w-[420px] rounded-full bg-blue-400/25 blur-[130px] dark:bg-blue-700/20" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-300/20 blur-[130px] dark:bg-indigo-700/15" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-fuchsia-300/15 blur-[120px] dark:bg-fuchsia-900/15" />

        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(100,100,150,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(100,100,150,0.5) 1px, transparent 1px)",
            backgroundSize: "38px 38px",
          }}
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1800px] flex-col p-3 sm:p-5 lg:p-7">

        {/* Glass Application Container */}
        <div className="relative flex flex-1 flex-col overflow-hidden rounded-[28px] border border-white/80 bg-white/55 shadow-[0_25px_100px_-35px_rgba(55,48,110,0.25)] backdrop-blur-2xl dark:border-white/[0.09] dark:bg-[#111522]/75 dark:shadow-[0_25px_100px_-35px_rgba(0,0,0,0.8)]">

          {/* Header */}
          <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 bg-white/35 px-4 py-4 backdrop-blur-2xl dark:border-white/[0.07] dark:bg-white/[0.025] sm:px-6 lg:px-8">

            <button className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/65 px-3 py-2.5 shadow-sm backdrop-blur-xl transition hover:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:hover:bg-white/10">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                <Bot size={17} />
              </div>

              <span className="text-xs font-semibold sm:text-sm">
                Llama 3.2
              </span>

              <ChevronDown size={14} className="text-slate-400" />
            </button>

            <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 md:flex">
              <Sparkles size={15} className="text-violet-500" />
              <span className="text-sm font-bold tracking-tight">
                TeamDesk AI
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 sm:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                Local AI
              </div>

              <button
                onClick={handleNewChat}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:shadow-violet-600/40 disabled:opacity-50 sm:text-sm"
              >
                <Plus size={16} />
                New Chat
              </button>
            </div>
          </header>

          {/* Main Chat Area */}
          <main className="relative flex flex-1 flex-col">

            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-4 pb-8 pt-10 sm:px-8">

                {/* Animated AI Orb */}
                <div className="relative mb-8">
                  <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-violet-500/20 via-blue-500/25 to-cyan-400/20 blur-2xl" />

                  <div className="absolute -inset-3 animate-pulse rounded-full border border-violet-400/20" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-[30px] border border-white/80 bg-gradient-to-br from-white/90 via-violet-50 to-blue-100 shadow-[0_15px_55px_-15px_rgba(99,102,241,0.35)] dark:border-white/15 dark:from-slate-700 dark:via-indigo-950 dark:to-slate-900">
                    <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-[0_0_35px_rgba(99,102,241,0.45)]">
                      <Bot size={36} />
                    </div>
                  </div>

                  <span className="absolute -right-3 top-1 flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-white/90 text-violet-500 shadow-lg dark:border-white/10 dark:bg-slate-800">
                    <Sparkles size={17} />
                  </span>

                  <span className="absolute -bottom-2 -left-3 flex h-8 w-8 items-center justify-center rounded-xl border border-white/80 bg-white/90 text-blue-500 shadow-lg dark:border-white/10 dark:bg-slate-800">
                    <Zap size={15} />
                  </span>
                </div>

                {/* Welcome Text */}
                <div className="max-w-2xl text-center">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/50 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-violet-700 shadow-sm backdrop-blur-xl dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300">
                    <Stars size={13} />
                    INTELLIGENCE REIMAGINED
                  </div>

                  <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                    Hey {user?.name || "there"},
                    <span className="block bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-500 bg-clip-text pb-2 text-transparent dark:from-violet-400 dark:via-blue-400 dark:to-cyan-300">
                      Ready to achieve great things?
                    </span>
                  </h1>

                  <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-base">
                    Your intelligent workspace is ready. Ask anything,
                    discover new possibilities and turn ideas into action.
                  </p>
                </div>

                {/* Suggestion Cards */}
                <div className="mt-10 grid w-full max-w-4xl gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {prompts.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.title}
                        onClick={() => void sendMessage(item.prompt)}
                        disabled={loading}
                        className={`group relative overflow-hidden rounded-2xl border border-white/90 bg-white/55 p-4 text-left shadow-[0_8px_30px_-15px_rgba(60,60,110,0.15)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-violet-300/70 hover:shadow-xl ${item.glow} dark:border-white/10 dark:bg-white/[0.045] dark:hover:border-violet-400/30`}
                      >
                        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-400/10 blur-2xl transition group-hover:bg-violet-400/25" />

                        <div className={`relative mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/75 shadow-sm dark:border-white/10 dark:bg-white/[0.07] ${item.color}`}>
                          <Icon size={20} />
                        </div>

                        <h3 className="relative text-sm font-bold">
                          {item.title}
                        </h3>

                        <p className="relative mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                          {item.description}
                        </p>

                        <div className="relative mt-4 flex items-center gap-1 text-[10px] font-bold text-violet-600 dark:text-violet-400">
                          Try it
                          <Sparkles size={12} className="transition group-hover:rotate-12" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-4xl flex-1 space-y-7 overflow-y-auto px-4 py-8 sm:px-8">

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 sm:gap-4 ${
                      message.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-md ${
                      message.role === "assistant"
                        ? "bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-violet-500/20"
                        : "border border-white/70 bg-white/80 text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
                    }`}>
                      {message.role === "assistant" ? (
                        <Bot size={20} />
                      ) : (
                        <User size={19} />
                      )}
                    </div>

                    <div className={`min-w-0 max-w-[85%] sm:max-w-[78%] ${
                      message.role === "user" ? "text-right" : ""
                    }`}>
                      <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                        {message.role === "assistant" ? "TeamDesk AI" : "You"}
                      </p>

                      <div className={`rounded-2xl border px-4 py-3.5 text-left text-sm leading-7 shadow-sm backdrop-blur-xl ${
                        message.role === "assistant"
                          ? "rounded-tl-sm border-white/80 bg-white/65 text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                          : "rounded-tr-sm border-violet-500/20 bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-violet-500/15"
                      }`}>
                        <p className="whitespace-pre-wrap break-words">
                          {message.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white">
                      <Bot size={20} />
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                        TeamDesk AI
                      </p>

                      <div className="flex items-center gap-3 rounded-2xl rounded-tl-sm border border-white/80 bg-white/60 px-4 py-3 text-sm text-slate-500 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-400">
                        <LoaderCircle size={17} className="animate-spin text-violet-500" />
                        Thinking...
                      </div>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="mx-auto mb-3 flex w-[90%] max-w-3xl items-center justify-between rounded-xl border border-red-300/50 bg-red-50/80 px-4 py-3 text-sm text-red-600 backdrop-blur-xl dark:border-red-500/20 dark:bg-red-950/40 dark:text-red-300">
                {error}

                <button
                  onClick={() => setError("")}
                  className="text-xs font-bold underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Premium Composer */}
            <div className="relative px-4 pb-5 pt-4 sm:px-8 sm:pb-7">

              <div className="pointer-events-none absolute bottom-10 left-1/2 h-32 w-[65%] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[70px] dark:bg-indigo-500/10" />

              <div className="relative mx-auto max-w-4xl">

                <form
                  onSubmit={handleSubmit}
                  className="overflow-hidden rounded-[24px] border border-white/90 bg-white/70 shadow-[0_15px_60px_-20px_rgba(79,70,229,0.20)] backdrop-blur-3xl transition duration-300 focus-within:border-violet-400/60 focus-within:shadow-[0_15px_65px_-15px_rgba(99,102,241,0.25)] dark:border-white/[0.12] dark:bg-[#151a29]/80 dark:shadow-[0_15px_60px_-20px_rgba(0,0,0,0.6)] dark:focus-within:border-violet-400/40">

                  <div className="flex items-center gap-2 px-5 pt-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Sparkles size={15} className="text-violet-500" />
                    Ask TeamDesk AI anything...
                  </div>

                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        void sendMessage(input);
                      }
                    }}
                    placeholder="Initiate a query or send a command to your AI..."
                    rows={3}
                    disabled={loading}
                    className="max-h-40 min-h-[90px] w-full resize-y bg-transparent px-5 py-4 text-sm leading-7 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:placeholder:text-slate-600"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/60 px-4 py-3 dark:border-white/[0.07]">

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-[10px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                        <Paperclip size={13} />
                        Attachments soon
                      </span>

                      <span className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-[10px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 sm:flex">
                        <Lightbulb size={13} />
                        AI Assistant
                      </span>

                      <span className="hidden items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-[10px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 md:flex">
                        <Globe2 size={13} />
                        Workspace
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={!input.trim() || loading}
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-[0_5px_20px_rgba(99,102,241,0.35)] transition duration-300 hover:scale-105 hover:shadow-[0_5px_25px_rgba(99,102,241,0.5)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                      aria-label="Send message"
                    >
                      {loading ? (
                        <LoaderCircle size={19} className="animate-spin" />
                      ) : (
                        <Send size={19} />
                      )}
                    </button>
                  </div>
                </form>

                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[10px] text-slate-400">
                  <ShieldCheck size={13} />
                  <span>Your AI workspace · Verify important information</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline">
                    Enter to send, Shift + Enter for new line
                  </span>
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* Footer */}
        <footer className="flex items-center justify-between px-2 pb-1 pt-4 text-[10px] text-slate-500 dark:text-slate-500">
          <span>© 2026 TeamDesk AI</span>

          <span className="flex items-center gap-1.5">
            <MessageSquare size={12} />
            Intelligent workspace
          </span>
        </footer>
      </div>
    </div>
  );
}
