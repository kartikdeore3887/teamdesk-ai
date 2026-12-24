
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";

import {
  Sparkles,
  ArrowUp,
  Plus,
  User,
  LoaderCircle,
  FileText,
  Workflow,
  BrainCircuit,
  Code2,
  Paperclip,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";
import api from "../../lib/api";
import GlobalLoader from "../../components/common/GlobalLoader";

type Source = {
  documentId: string;
  chunkIndex: number;
  score: number;
};

type AIMode = "general" | "rag" | "hr";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  mode?: AIMode;
  reason?: string;
  sources?: Source[];
};

type ChatPageProps = {
  conversationId?: string | null;
};

type UploadedDocument = {
  documentId: string;
  fileName: string;
  totalChunks: number;
  totalVectors: number;
};

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const prompts = [
  {
    icon: BrainCircuit,
    title: "Explain AI agents",
    subtitle: "With real-world examples",
    prompt: "Explain how AI agents work with practical examples.",
    accent: "text-violet-500 bg-violet-500/10",
  },
  {
    icon: FileText,
    title: "Analyze documents",
    subtitle: "Summarize workspace files",
    prompt: "How can I analyze company documents using AI?",
    accent: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Workflow,
    title: "Automate workflows",
    subtitle: "Streamline repetitive tasks",
    prompt: "Suggest business workflows that can be automated.",
    accent: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: Code2,
    title: "Code & debug",
    subtitle: "Node.js & architecture help",
    prompt: "How can you help me with Node.js development?",
    accent: "text-amber-500 bg-amber-500/10",
  },
];

export default function ChatPage({
  conversationId = null,
}: ChatPageProps) {
  const { user, accessToken, isAuthenticated } = useAuth();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  const [uploadedDocument, setUploadedDocument] =
    useState<UploadedDocument | null>(null);

  const [activeConversationId, setActiveConversationId] =
    useState<string | null>(conversationId);

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ==========================================
  // CONVERSATION ID SYNC
  // ==========================================

  useEffect(() => {
    setActiveConversationId(conversationId);
  }, [conversationId]);

  // ==========================================
  // AUTO SCROLL
  // ==========================================

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // ==========================================
  // INPUT HANDLER
  // ==========================================

  const handleInputChange = (value: string) => {
    setInput(value);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";

      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        160
      )}px`;
    }
  };

  // ==========================================
  // PDF UPLOAD HANDLER
  // ==========================================

  const handlePdfUpload = async (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    event.target.value = "";

    setError("");

    if (!isAuthenticated || !accessToken) {
      setError("Please login before uploading documents.");
      return;
    }

    const hasPdfExtension = file.name
      .toLowerCase()
      .endsWith(".pdf");

    const hasValidMimeType =
      !file.type || file.type === "application/pdf";

    if (!hasPdfExtension || !hasValidMimeType) {
      setError("Only valid PDF files are allowed.");
      return;
    }

    if (file.size === 0) {
      setError("The selected PDF file is empty.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("PDF size must not exceed 10 MB.");
      return;
    }

    if (uploading || loading) return;

    const formData = new FormData();

    formData.append("file", file);

    try {
      setUploading(true);
      setUploadedDocument(null);

      console.log("Uploading PDF:", file.name);

      const response = await api.post(
        "/document-uploads",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const result = response.data;

      if (!result?.success) {
        throw new Error(
          result?.message || "PDF upload failed."
        );
      }

      const document = result?.data;

      if (!document?.documentId) {
        throw new Error(
          "Upload completed but document ID was not received."
        );
      }

      setUploadedDocument({
        documentId: document.documentId,
        fileName: document.fileName || file.name,
        totalChunks: document.totalChunks || 0,
        totalVectors: document.totalVectors || 0,
      });

      console.log(
        "PDF uploaded and indexed successfully:",
        document
      );
    } catch (err: any) {
      console.error("PDF Upload Error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to upload PDF. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  // ==========================================
  // SSE EVENT PARSER
  // ==========================================

  const parseSSEEvent = (
    rawEvent: string,
    onEvent: (eventName: string, data: any) => void
  ) => {
    let eventName = "message";
    const dataLines: string[] = [];

    for (const line of rawEvent.split(/\r?\n/)) {
      if (line.startsWith(":")) {
        continue;
      }

      if (line.startsWith("event:")) {
        eventName = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }

    if (!dataLines.length) return;

    const rawData = dataLines.join("\n");

    try {
      const data = JSON.parse(rawData);
      onEvent(eventName, data);
    } catch (error) {
      console.error("Invalid SSE event:", rawData);
      throw new Error("Invalid streaming response received.");
    }
  };

  // ==========================================
  // SEND CHAT MESSAGE - SSE STREAMING
  // ==========================================

  const sendMessage = async (value: string) => {
    const message = value.trim();

    if (!message || loading || uploading) return;

    if (!isAuthenticated || !accessToken) {
      setError("Please login to use TeamDesk AI.");
      return;
    }

    const userMessageId = Date.now();
    const assistantMessageId = userMessageId + 1;

    setMessages((previous) => [
      ...previous,
      {
        id: userMessageId,
        role: "user",
        content: message,
      },
    ]);

    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setError("");
    setLoading(true);

    let streamedContent = "";
    let assistantCreated = false;

    try {
      let currentConversationId = activeConversationId;

      // 1. Create conversation if it does not exist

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
          throw new Error(
            "Conversation ID not received from server."
          );
        }

        setActiveConversationId(currentConversationId);
      }

      // 2. Add assistant placeholder

      setMessages((previous) => [
        ...previous,
        {
          id: assistantMessageId,
          role: "assistant",
          content: "",
          sources: [],
        },
      ]);

      assistantCreated = true;

      // 3. Start streaming request

      const baseURL = api.defaults.baseURL?.replace(/\/+$/, "");

      if (!baseURL) {
        throw new Error("API base URL is not configured.");
      }

      const response = await fetch(`${baseURL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          message,
          conversationId: currentConversationId,
        }),
      });

      // 4. Handle HTTP errors

      if (!response.ok) {
        let errorMessage = "Unable to generate response.";

        try {
          const errorData = await response.json();

          errorMessage =
            errorData?.message || errorMessage;
        } catch {
          // Use default error message
        }

        throw new Error(errorMessage);
      }

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("text/event-stream")) {
        throw new Error(
          "Server did not return an SSE streaming response."
        );
      }

      if (!response.body) {
        throw new Error(
          "Streaming response body is unavailable."
        );
      }

      // 5. Read response stream

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let buffer = "";
      let streamCompleted = false;

      // 6. Handle SSE events

      const handleSSEEvent = (
        eventName: string,
        data: any
      ) => {
        switch (eventName) {
          // ----------------------------------
          // TOKEN EVENT
          // ----------------------------------

          case "token": {
            const token = data?.token;

            if (typeof token !== "string") {
              return;
            }

            streamedContent += token;

            setMessages((previous) =>
              previous.map((item) =>
                item.id === assistantMessageId
                  ? {
                      ...item,
                      content: streamedContent,
                    }
                  : item
              )
            );

            break;
          }

          // ----------------------------------
          // METADATA EVENT
          // ----------------------------------

          case "metadata": {
            const selectedMode: AIMode | undefined = [
              "general",
              "rag",
              "hr",
            ].includes(data?.mode)
              ? data.mode
              : undefined;

            setMessages((previous) =>
              previous.map((item) =>
                item.id === assistantMessageId
                  ? {
                      ...item,
                      mode: selectedMode,
                      reason:
                        typeof data?.reason === "string"
                          ? data.reason
                          : undefined,
                    }
                  : item
              )
            );

            console.log("AI Mode:", data?.mode);
            console.log("Routing Reason:", data?.reason);

            break;
          }

          // ----------------------------------
          // SOURCES EVENT
          // ----------------------------------

          case "sources": {
            const sources: Source[] = Array.isArray(
              data?.sources
            )
              ? data.sources
              : [];

            setMessages((previous) =>
              previous.map((item) =>
                item.id === assistantMessageId
                  ? {
                      ...item,
                      sources,
                    }
                  : item
              )
            );

            break;
          }

          // ----------------------------------
          // DONE EVENT
          // ----------------------------------

          case "done": {
            if (data?.success === false) {
              throw new Error(
                "AI response generation failed."
              );
            }

            streamCompleted = true;

            break;
          }

          // ----------------------------------
          // ERROR EVENT
          // ----------------------------------

          case "error": {
            throw new Error(
              data?.message || "AI streaming failed."
            );
          }

          default: {
            console.log("Unhandled SSE event:", eventName);
          }
        }
      };

      // 7. Consume stream

      while (true) {
        const { done, value: chunk } = await reader.read();

        if (done) {
          buffer += decoder.decode();
          break;
        }

        buffer += decoder.decode(chunk, {
          stream: true,
        });

        // Support both LF and CRLF SSE boundaries
        let eventBoundary = buffer.search(/\r?\n\r?\n/);

        while (eventBoundary !== -1) {
          const rawEvent = buffer.slice(0, eventBoundary);

          const boundaryMatch = buffer
            .slice(eventBoundary)
            .match(/^\r?\n\r?\n/);

          if (!boundaryMatch) break;

          buffer = buffer.slice(
            eventBoundary + boundaryMatch[0].length
          );

          parseSSEEvent(rawEvent, handleSSEEvent);

          eventBoundary = buffer.search(/\r?\n\r?\n/);
        }
      }

      // 8. Process final buffered event

      if (buffer.trim()) {
        parseSSEEvent(buffer, handleSSEEvent);
      }

      // 9. Verify completion

      if (!streamCompleted) {
        throw new Error(
          "Connection closed before response completed."
        );
      }

      if (!streamedContent.trim()) {
        throw new Error("AI returned an empty response.");
      }

      console.log("SSE streaming completed successfully.");
    } catch (err: any) {
      console.error("Chat Streaming Error:", err);

      // Remove empty assistant placeholder.
      // Preserve partial response if tokens were received.

      if (assistantCreated && !streamedContent) {
        setMessages((previous) =>
          previous.filter(
            (item) => item.id !== assistantMessageId
          )
        );
      }

      setError(
        err.message ||
          "Unable to generate response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // FORM SUBMIT
  // ==========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    void sendMessage(input);
  };

  // ==========================================
  // NEW CHAT
  // ==========================================

  const handleNewChat = () => {
    if (loading || uploading) return;

    setMessages([]);
    setInput("");
    setError("");
    setUploadedDocument(null);
    setActiveConversationId(null);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  // ==========================================
  // USER NAME
  // ==========================================

  const firstName =
    user?.name?.trim().split(/\s+/)[0] || "there";

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="flex h-[calc(100dvh-5.25rem)] flex-col overflow-hidden">

      {/* TOP CONTROLS */}

      <div className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between px-4 pt-3 sm:px-6">

        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-3 text-xs font-semibold text-foreground backdrop-blur-md transition hover:border-violet-500/40 hover:bg-card"
        >
          <Sparkles
            size={14}
            className="text-violet-500"
          />

          <span>DeepSeek V4.1 Flash</span>

          <span className="rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
            Cloud
          </span>

          <ChevronDown
            size={13}
            className="text-muted-foreground"
          />
        </button>

        <button
          type="button"
          onClick={handleNewChat}
          disabled={loading || uploading}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border/70 bg-card/70 px-3 text-xs font-semibold text-foreground backdrop-blur-md transition hover:border-violet-500/40 hover:bg-card disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus
            size={14}
            className="text-violet-500"
          />

          <span>New chat</span>
        </button>
      </div>

      {/* CHAT MESSAGES */}

      <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-6">

        {messages.length === 0 ? (
          <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center py-2">

            <h1 className="text-center font-heading text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-indigo-300 dark:to-cyan-300">
                Hello, {firstName}
              </span>
            </h1>

            <p className="mt-1 text-center text-sm font-medium text-muted-foreground sm:text-base">
              How can I help your workspace today?
            </p>

            {/* PROMPT CARDS */}

            <div className="mt-5 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">

              {prompts.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => void sendMessage(item.prompt)}
                    disabled={loading || uploading}
                    className="group flex items-center gap-3.5 rounded-2xl border border-border/70 bg-card/65 p-3 text-left backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-card hover:shadow-md hover:shadow-violet-500/5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </p>

                      <p className="truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}

            </div>
          </div>
        ) : (
          <div className="mx-auto w-full max-w-3xl space-y-6 py-6">

            {messages.map((message) => {
              const isAssistant =
                message.role === "assistant";

              return (
                <div
                  key={message.id}
                  className={`flex items-start gap-3.5 ${
                    isAssistant ? "" : "flex-row-reverse"
                  }`}
                >

                  {/* AVATAR */}

                  <div
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      isAssistant
                        ? "bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-xs"
                        : "border border-border bg-card text-foreground"
                    }`}
                  >
                    {isAssistant ? (
                      <Sparkles size={15} />
                    ) : (
                      <User size={15} />
                    )}
                  </div>

                  {/* MESSAGE */}

                  {isAssistant ? (
                    <div className="min-w-0 flex-1 space-y-1 pt-0.5">

                      <p className="text-xs font-semibold text-muted-foreground">
                        TeamDesk AI
                      </p>

                      <div className="whitespace-pre-wrap break-words text-[15px] leading-7 text-foreground">
                        {message.content}
                      </div>

                      {/* AI MODE */}

                      {/* {message.mode && (
                        <div className="pt-1 text-[11px] text-muted-foreground">
                          Mode: {message.mode}
                        </div>
                      )} */}

                      {/* SOURCES */}

                      {/* {message.sources &&
                        message.sources.length > 0 && (
                          <div className="mt-3 space-y-2">

                            <p className="text-xs font-semibold text-muted-foreground">
                              Sources
                            </p>

                            {message.sources.map(
                              (source, index) => (
                                <div
                                  key={`${source.documentId}-${source.chunkIndex}-${index}`}
                                  className="flex items-center gap-2 text-xs text-muted-foreground"
                                >
                                  <FileText size={13} />

                                  <span>
                                    Document: {source.documentId}
                                    {" | "}
                                    Chunk: {source.chunkIndex}
                                  </span>
                                </div>
                              )
                            )}

                          </div>
                        )} */}

                    </div>
                  ) : (
                    <div className="max-w-[82%] rounded-3xl rounded-tr-md bg-gradient-to-br from-violet-600 to-indigo-600 px-4 py-2.5 text-[15px] leading-6 text-white shadow-xs">
                      <p className="whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                    </div>
                  )}

                </div>
              );
            })}

            {loading && <GlobalLoader variant="chat" />}

            <div ref={bottomRef} />

          </div>
        )}

      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="mx-auto mb-2 flex w-[calc(100%-2rem)] max-w-3xl shrink-0 items-center justify-between gap-4 rounded-xl border border-rose-300/70 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-500/25 dark:bg-rose-950/50 dark:text-rose-300">

          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            className="shrink-0 font-bold underline"
          >
            Dismiss
          </button>

        </div>
      )}

      {/* PDF UPLOAD SUCCESS */}

      {uploadedDocument && (
        <div className="mx-auto mb-2 flex w-[calc(100%-2rem)] max-w-3xl shrink-0 items-center justify-between gap-2 rounded-xl border border-emerald-300/60 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/30 dark:text-emerald-300">

          <div className="flex min-w-0 items-center gap-2">

            <FileText
              size={15}
              className="shrink-0"
            />

            <div className="min-w-0">
              <p className="truncate">
                {uploadedDocument.fileName} indexed successfully
              </p>

              <p className="text-[10px] opacity-80">
                {uploadedDocument.totalChunks} chunks indexed
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={() => setUploadedDocument(null)}
            className="shrink-0 font-bold"
            aria-label="Dismiss upload message"
          >
            ×
          </button>

        </div>
      )}

      {/* CHAT COMPOSER */}

      <div className="shrink-0 px-4 pb-3 pt-2 sm:px-6">

        <div className="mx-auto w-full max-w-3xl">

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border/85 bg-card/90 shadow-[0_12px_36px_-16px_rgba(15,23,42,0.2)] backdrop-blur-xl transition focus-within:border-violet-500/50 focus-within:ring-4 focus-within:ring-violet-500/10 dark:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.65)]"
          >

            {/* TEXTAREA */}

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) =>
                handleInputChange(event.target.value)
              }
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey
                ) {
                  event.preventDefault();
                  void sendMessage(input);
                }
              }}
              placeholder="Ask TeamDesk AI anything..."
              rows={1}
              disabled={loading || uploading}
              className="max-h-40 min-h-[48px] w-full resize-none bg-transparent px-5 pt-3.5 pb-1.5 text-sm leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
            />

            {/* COMPOSER ACTIONS */}

            <div className="flex items-center justify-between px-3.5 pb-2.5 pt-1">

              <div className="flex items-center gap-1.5">

                {/* HIDDEN PDF INPUT */}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={handlePdfUpload}
                  disabled={uploading || loading}
                />

                {/* ATTACH PDF BUTTON */}

                <button
                  type="button"
                  title="Upload PDF document"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  disabled={uploading || loading}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {uploading ? (
                    <LoaderCircle
                      size={14}
                      className="animate-spin"
                    />
                  ) : (
                    <Paperclip size={14} />
                  )}

                  <span className="hidden sm:inline">
                    {uploading
                      ? "Indexing PDF..."
                      : "Attach PDF"}
                  </span>
                </button>

              </div>

              {/* SEND BUTTON */}

              <button
                type="submit"
                disabled={!input.trim() || loading || uploading}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-35"
              >
                {loading ? (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <ArrowUp size={17} />
                )}
              </button>

            </div>

          </form>

          {/* FOOTER */}

          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
            <ShieldCheck size={12} />

            <span>
              TeamDesk AI can make mistakes. Verify important workspace info.
            </span>
          </p>

        </div>
      </div>

    </div>
  );
}
