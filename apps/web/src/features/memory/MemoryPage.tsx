
import { useEffect, useMemo, useState } from "react";
import {
  BrainCircuit,
  Search,
  RefreshCw,
  LoaderCircle,
  Pencil,
  X,
  Save,
  Archive,
  Database,
  Sparkles,
  CheckSquare,
  Square,
  Layers3,
  Clock3,
  ArchiveRestore,
  Filter,
  
  CheckCircle2,
  FileText,
} from "lucide-react";

import {
  getMemories,
  updateMemory,
  archiveMemory,
  type Memory,
} from "../../services/memory.service";

type MemoryTab = "active" | "archived";

const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
};

const formatDate = (date: string) => {
  if (!date) return "Unknown date";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "Unknown date";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

const getTypeColor = (type: string) => {
  const normalized = type.toLowerCase();

  if (normalized.includes("preference")) {
    return "bg-violet-500/10 text-violet-600 ring-violet-500/15 dark:text-violet-300";
  }

  if (normalized.includes("fact")) {
    return "bg-blue-500/10 text-blue-600 ring-blue-500/15 dark:text-blue-300";
  }

  if (normalized.includes("conversation")) {
    return "bg-emerald-500/10 text-emerald-600 ring-emerald-500/15 dark:text-emerald-300";
  }

  if (normalized.includes("instruction")) {
    return "bg-amber-500/10 text-amber-600 ring-amber-500/15 dark:text-amber-300";
  }

  return "bg-muted text-muted-foreground ring-border";
};

function MemoryPage() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [archivedMemories, setArchivedMemories] = useState<Memory[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState<MemoryTab>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [archivingId, setArchivingId] = useState<string | null>(null);
  const [bulkArchiving, setBulkArchiving] = useState(false);

  const [editingMemory, setEditingMemory] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [editType, setEditType] = useState("");
  const [saving, setSaving] = useState(false);

  const loadMemories = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);

      setError("");

      const [activeData, archivedData] = await Promise.all([
        getMemories("active"),
        getMemories("archived"),
      ]);

      setMemories(activeData);
      setArchivedMemories(archivedData);
      setSelectedIds([]);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void loadMemories();
  }, []);

  const currentMemories =
    activeTab === "active" ? memories : archivedMemories;

  const allMemories = useMemo(
    () => [...memories, ...archivedMemories],
    [memories, archivedMemories]
  );

  const memoryTypes = useMemo(
    () =>
      Array.from(
        new Set(
          allMemories
            .map((memory) => memory.memoryType)
            .filter(Boolean)
        )
      ).sort(),
    [allMemories]
  );

  const filteredMemories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return currentMemories.filter((memory) => {
      const matchesSearch =
        !query ||
        memory.content.toLowerCase().includes(query) ||
        memory.memoryType.toLowerCase().includes(query);

      const matchesType =
        typeFilter === "all" || memory.memoryType === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [currentMemories, searchQuery, typeFilter]);

  const totalMemories = allMemories.length;
  const activeCount = memories.length;
  const archivedCount = archivedMemories.length;
  const categoryCount = memoryTypes.length;

  const allVisibleSelected =
    filteredMemories.length > 0 &&
    filteredMemories.every((memory) => selectedIds.includes(memory.id));

  const handleRefresh = () => {
    setRefreshing(true);
    void loadMemories(false);
  };

  const handleTabChange = (tab: MemoryTab) => {
    setActiveTab(tab);
    setSelectedIds([]);
    setSearchQuery("");
    setTypeFilter("all");
    setEditingMemory(null);
  };

  const handleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((previous) =>
        previous.filter(
          (id) => !filteredMemories.some((memory) => memory.id === id)
        )
      );
    } else {
      setSelectedIds((previous) => [
        ...new Set([
          ...previous,
          ...filteredMemories.map((memory) => memory.id),
        ]),
      ]);
    }
  };

  const handleSelectMemory = (id: string) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const handleEdit = (memory: Memory) => {
    setEditingMemory(memory.id);
    setEditContent(memory.content);
    setEditType(memory.memoryType);
  };

  const handleCancelEdit = () => {
    setEditingMemory(null);
    setEditContent("");
    setEditType("");
  };

  const handleSaveEdit = async (memory: Memory) => {
    if (!editContent.trim() || !editType.trim()) {
      setError("Memory content and type are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateMemory(memory.id, {
        memoryType: editType.trim(),
        content: editContent.trim(),
        metadata: memory.metadata,
      });

      handleCancelEdit();
      await loadMemories(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleArchive = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to archive this memory?"
    );

    if (!confirmed) return;

    try {
      setArchivingId(id);
      setError("");

      await archiveMemory(id);
      await loadMemories(false);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setArchivingId(null);
    }
  };

  const handleBulkArchive = async () => {
    if (selectedIds.length === 0) return;

    const confirmed = window.confirm(
      `Are you sure you want to archive ${selectedIds.length} selected memories?`
    );

    if (!confirmed) return;

    try {
      setBulkArchiving(true);
      setError("");

      await Promise.all(selectedIds.map((id) => archiveMemory(id)));

      setSelectedIds([]);
      await loadMemories(false);
    } catch (err) {
      setError(getErrorMessage(err));
      await loadMemories(false);
    } finally {
      setBulkArchiving(false);
    }
  };

  return (
    <div className="min-h-full overflow-x-clip">
      <div className="mx-auto max-w-[1680px] space-y-6 px-4 py-5 sm:px-6 sm:py-6 xl:px-8">

        {/* HEADER */}
        <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.08] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Intelligence workspace
            </div>

            <h1 className="font-heading text-3xl font-semibold tracking-[-0.04em] sm:text-[36px]">
              Memory Management
              <span className="text-violet-500">.</span>
            </h1>

            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted-foreground">
              Manage what TeamDesk AI remembers and uses to provide more
              relevant responses.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <div className="inline-flex h-11 items-center gap-2 rounded-xl border border-border/80 bg-card/80 px-3.5 text-xs font-medium text-muted-foreground shadow-2xs backdrop-blur-xl">
              <BrainCircuit size={15} className="text-violet-500" />
              Memory center
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading || refreshing}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border/80 bg-card/80 px-4 text-sm font-semibold transition hover:border-violet-500/40 hover:bg-violet-500/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {refreshing ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              Refresh
            </button>
          </div>
        </section>

        {/* HERO BANNER */}
        <section className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0f1429] p-6 text-white sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-violet-500/20 blur-[90px]" />
          <div className="pointer-events-none absolute bottom-0 right-[22%] h-44 w-44 rounded-full bg-blue-500/15 blur-[80px]" />

          <div className="relative grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                <Sparkles size={13} />
                AI memory system
              </div>

              <h2 className="max-w-xl font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] sm:text-[32px]">
                Every conversation builds context.
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                  Every memory makes AI smarter.
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
                Review, organize and manage stored memories. Keep useful
                information available and archive what is no longer needed.
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-[300px] items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] p-5 shadow-xl backdrop-blur-xl">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/20">
                <BrainCircuit size={27} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">
                  Total stored memories
                </p>
                <p className="mt-1 font-heading text-3xl font-semibold tracking-tight">
                  {totalMemories.toLocaleString()}
                </p>
                <p className="mt-1 text-[10px] text-emerald-300">
                  <CheckCircle2 size={11} className="mr-1 inline" />
                  Memory system connected
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {[
            {
              label: "Total memories",
              value: totalMemories,
              icon: Database,
              tone: "blue",
              description: "All stored memories",
            },
            {
              label: "Active memories",
              value: activeCount,
              icon: BrainCircuit,
              tone: "emerald",
              description: "Available to AI",
            },
            {
              label: "Archived memories",
              value: archivedCount,
              icon: Archive,
              tone: "amber",
              description: "Stored but inactive",
            },
            {
              label: "Memory categories",
              value: categoryCount,
              icon: Layers3,
              tone: "violet",
              description: "Unique memory types",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            const toneClasses: Record<string, string> = {
              blue: "bg-blue-500/10 text-blue-600 dark:text-blue-300 ring-blue-500/15",
              emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 ring-emerald-500/15",
              amber: "bg-amber-500/10 text-amber-600 dark:text-amber-300 ring-amber-500/15",
              violet: "bg-violet-500/10 text-violet-600 dark:text-violet-300 ring-violet-500/15",
            };

            return (
              <article
                key={stat.label}
                className="glass-card group relative overflow-hidden rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-2.5 font-heading text-[30px] font-semibold leading-none tracking-[-0.04em]">
                      {loading ? "—" : stat.value.toLocaleString()}
                    </p>
                  </div>

                  <div className={`rounded-xl p-2.5 ring-1 ${toneClasses[stat.tone]}`}>
                    <Icon size={19} />
                  </div>
                </div>

                <p className="mt-4 text-[11px] text-muted-foreground">
                  {stat.description}
                </p>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${
                      stat.tone === "blue"
                        ? "w-[90%] bg-blue-500"
                        : stat.tone === "emerald"
                          ? "w-[75%] bg-emerald-500"
                          : stat.tone === "amber"
                            ? "w-[45%] bg-amber-500"
                            : "w-[60%] bg-violet-500"
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </section>

        {/* MEMORY MANAGEMENT PANEL */}
        <section className="glass-panel min-w-0 rounded-2xl p-5 sm:p-6">
          {/* PANEL HEADER */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-violet-500/10 p-2 text-violet-600 dark:text-violet-300">
                  <BrainCircuit size={17} />
                </div>
                <h3 className="font-heading text-base font-semibold">
                  Your memories
                </h3>
              </div>

              <p className="mt-1.5 text-xs text-muted-foreground">
                Browse, search and manage your saved information.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleTabChange("active")}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
                  activeTab === "active"
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/15"
                    : "border border-border/75 bg-card/70 text-muted-foreground hover:bg-muted"
                }`}
              >
                <BrainCircuit size={14} />
                Active
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px]">
                  {activeCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("archived")}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
                  activeTab === "archived"
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/15"
                    : "border border-border/75 bg-card/70 text-muted-foreground hover:bg-muted"
                }`}
              >
                <ArchiveRestore size={14} />
                Archived
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px]">
                  {archivedCount}
                </span>
              </button>
            </div>
          </div>

          {/* SEARCH AND FILTERS */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search memories by content or type..."
                className="glass-input h-11 w-full rounded-xl pl-10 pr-4 text-xs outline-none transition placeholder:text-muted-foreground/70 focus:border-violet-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="relative lg:w-[220px]">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <select
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className="glass-input h-11 w-full appearance-none rounded-xl pl-10 pr-4 text-xs outline-none transition focus:border-violet-400"
              >
                <option value="all">All memory types</option>
                {memoryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* BULK ACTIONS */}
          {activeTab === "active" && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/75 bg-muted/30 px-3.5 py-3">
              <button
                type="button"
                onClick={handleSelectAll}
                disabled={filteredMemories.length === 0}
                className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition hover:text-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {allVisibleSelected ? (
                  <CheckSquare size={16} className="text-violet-500" />
                ) : (
                  <Square size={16} />
                )}
                {allVisibleSelected ? "Deselect all" : "Select all"}
              </button>

              <div className="flex items-center gap-3">
                <span className="text-[11px] text-muted-foreground">
                  {selectedIds.length} selected
                </span>

                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={handleBulkArchive}
                    disabled={bulkArchiving}
                    className="inline-flex h-8 items-center gap-2 rounded-lg bg-amber-500/10 px-3 text-xs font-semibold text-amber-600 transition hover:bg-amber-500/15 dark:text-amber-300 disabled:opacity-50"
                  >
                    {bulkArchiving ? (
                      <LoaderCircle size={14} className="animate-spin" />
                    ) : (
                      <Archive size={14} />
                    )}
                    Archive selected
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-rose-500/20 bg-rose-500/[0.07] px-4 py-3 text-xs text-rose-600 dark:text-rose-300">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError("")}
                className="shrink-0 rounded-md p-1 transition hover:bg-rose-500/10"
                aria-label="Dismiss error"
              >
                <X size={15} />
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center gap-3">
              <LoaderCircle size={28} className="animate-spin text-violet-500" />
              <p className="text-xs text-muted-foreground">
                Loading your memories...
              </p>
            </div>
          ) : (
            <>
              {/* RESULTS INFO */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Showing {filteredMemories.length} of {currentMemories.length} memories
                </p>

                {(searchQuery || typeFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setTypeFilter("all");
                    }}
                    className="text-[11px] font-semibold text-violet-600 transition hover:text-violet-500 dark:text-violet-300"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              {/* MEMORY GRID */}
              {filteredMemories.length === 0 ? (
                <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-muted/20 px-5 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500 ring-1 ring-violet-500/15">
                    {searchQuery || typeFilter !== "all" ? (
                      <Search size={24} />
                    ) : activeTab === "archived" ? (
                      <Archive size={24} />
                    ) : (
                      <BrainCircuit size={24} />
                    )}
                  </div>

                  <h4 className="font-heading text-sm font-semibold">
                    {searchQuery || typeFilter !== "all"
                      ? "No matching memories"
                      : activeTab === "archived"
                        ? "No archived memories"
                        : "No memories yet"}
                  </h4>

                  <p className="mt-1.5 max-w-sm text-xs leading-5 text-muted-foreground">
                    {searchQuery || typeFilter !== "all"
                      ? "Try changing your search query or selected memory type."
                      : activeTab === "archived"
                        ? "Memories you archive will appear here."
                        : "Your saved AI memories will appear here when available."}
                  </p>
                </div>
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                  {filteredMemories.map((memory) => {
                    const isEditing = editingMemory === memory.id;
                    const isSelected = selectedIds.includes(memory.id);
                    const isArchiving = archivingId === memory.id;

                    return (
                      <article
                        key={memory.id}
                        className={`glass-card group relative flex min-w-0 flex-col overflow-hidden rounded-2xl p-4 transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/[0.04] sm:p-5 ${
                          isSelected
                            ? "border-violet-500/40 bg-violet-500/[0.035]"
                            : ""
                        }`}
                      >
                        {/* CARD HEADER */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            {activeTab === "active" && (
                              <button
                                type="button"
                                onClick={() => handleSelectMemory(memory.id)}
                                className="shrink-0 rounded-md text-muted-foreground transition hover:text-violet-500"
                                aria-label={
                                  isSelected
                                    ? "Deselect memory"
                                    : "Select memory"
                                }
                              >
                                {isSelected ? (
                                  <CheckSquare
                                    size={17}
                                    className="text-violet-500"
                                  />
                                ) : (
                                  <Square size={17} />
                                )}
                              </button>
                            )}

                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 ring-1 ring-violet-500/15 dark:text-violet-300">
                              <FileText size={17} />
                            </div>

                            <div className="min-w-0">
                              <span
                                className={`inline-flex max-w-full items-center truncate rounded-md px-2 py-1 text-[10px] font-bold ring-1 ${getTypeColor(
                                  memory.memoryType
                                )}`}
                              >
                                {memory.memoryType}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold ${
                              activeTab === "active"
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                                : "bg-amber-500/10 text-amber-600 dark:text-amber-300"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {activeTab === "active" ? "Active" : "Archived"}
                          </span>
                        </div>

                        {/* CARD CONTENT / EDIT FORM */}
                        {isEditing ? (
                          <div className="mt-5 flex flex-1 flex-col gap-3">
                            <div>
                              <label className="mb-1.5 block text-[11px] font-semibold text-muted-foreground">
                                Memory type
                              </label>
                              <input
                                value={editType}
                                onChange={(event) =>
                                  setEditType(event.target.value)
                                }
                                className="glass-input h-10 w-full rounded-lg px-3 text-xs outline-none focus:border-violet-400"
                                placeholder="Memory type"
                              />
                            </div>

                            <div className="flex-1">
                              <label className="mb-1.5 block text-[11px] font-semibold text-muted-foreground">
                                Memory content
                              </label>
                              <textarea
                                value={editContent}
                                onChange={(event) =>
                                  setEditContent(event.target.value)
                                }
                                rows={5}
                                className="glass-input min-h-[120px] w-full resize-y rounded-lg p-3 text-xs leading-5 outline-none focus:border-violet-400"
                                placeholder="Edit memory content..."
                              />
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-1">
                              <button
                                type="button"
                                onClick={handleCancelEdit}
                                disabled={saving}
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-semibold text-muted-foreground transition hover:bg-muted disabled:opacity-50"
                              >
                                <X size={14} />
                                Cancel
                              </button>

                              <button
                                type="button"
                                onClick={() => handleSaveEdit(memory)}
                                disabled={saving}
                                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-3 text-xs font-semibold text-white shadow-md shadow-violet-500/15 transition hover:opacity-90 disabled:opacity-50"
                              >
                                {saving ? (
                                  <LoaderCircle
                                    size={14}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <Save size={14} />
                                )}
                                Save changes
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="mt-5 flex-1">
                              <p className="whitespace-pre-wrap break-words text-[13px] leading-6 text-foreground/90">
                                {memory.content}
                              </p>
                            </div>

                            {/* CARD FOOTER */}
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3">
                              <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                                <Clock3 size={12} />
                                <span>
                                  {formatDate(memory.updatedAt || memory.createdAt)}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleEdit(memory)}
                                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/75 bg-card/70 px-2.5 text-[10px] font-semibold text-muted-foreground transition hover:border-violet-500/30 hover:bg-violet-500/[0.06] hover:text-violet-500"
                                >
                                  <Pencil size={12} />
                                  Edit
                                </button>

                                {activeTab === "active" && (
                                  <button
                                    type="button"
                                    onClick={() => handleArchive(memory.id)}
                                    disabled={isArchiving || bulkArchiving}
                                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/75 bg-card/70 px-2.5 text-[10px] font-semibold text-muted-foreground transition hover:border-amber-500/30 hover:bg-amber-500/[0.06] hover:text-amber-600 disabled:opacity-50 dark:hover:text-amber-300"
                                  >
                                    {isArchiving ? (
                                      <LoaderCircle
                                        size={12}
                                        className="animate-spin"
                                      />
                                    ) : (
                                      <Archive size={12} />
                                    )}
                                    Archive
                                  </button>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-2 border-t border-border/75 py-4 text-[11px] text-muted-foreground sm:flex-row">
          <span>© 2026 TeamDesk AI. All rights reserved.</span>

          <span className="inline-flex items-center gap-1">
            <Sparkles size={11} />
            <span>Smarter memory. Better conversations.</span>
          </span>
        </footer>
      </div>
    </div>
  );
}

export default MemoryPage;
