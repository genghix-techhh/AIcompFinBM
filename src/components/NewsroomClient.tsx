"use client";

import React, { useState } from "react";
import { NEWSROOM_ARTICLES } from "@/data/marketData";
import { FileText, ChevronRight } from "lucide-react";

const CATEGORIES = [
  "ALL",
  "Research Report",
  "Market Note",
  "Announcement",
  "Methodology",
] as const;

export function NewsroomClient() {
  const [category, setCategory] = useState<string>("ALL");
  const [expandedId, setExpandedId] = useState<string>(NEWSROOM_ARTICLES[0].id);

  const visible =
    category === "ALL"
      ? NEWSROOM_ARTICLES
      : NEWSROOM_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? "bg-sky-400 text-slate-950"
                : "border border-white/10 bg-[#0D111A] text-slate-300 hover:border-white/25"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visible.map((article) => {
          const isExpanded = expandedId === article.id;
          return (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D111A] p-6 transition hover:border-sky-400/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono-tabular rounded border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-semibold text-sky-400">
                    {article.category}
                  </span>
                  <span className="font-mono-tabular text-slate-400">
                    {article.date} · {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold tracking-tight text-white">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {article.summary}
                </p>

                {isExpanded && (
                  <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#06080D] p-4">
                    <div className="mb-2 flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-wider text-sky-400">
                      <FileText className="h-3.5 w-3.5" />
                      Key Desk Takeaways
                    </div>
                    <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                      {article.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                <div>
                  <div className="font-semibold text-white">
                    {article.author}
                  </div>
                  <div className="text-slate-500">{article.role}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isExpanded ? "" : article.id)
                  }
                  className="inline-flex items-center gap-1 font-semibold text-sky-400 hover:text-sky-300"
                >
                  {isExpanded ? "Hide Summary" : "Read Briefing"}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
