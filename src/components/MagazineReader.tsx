"use client";

import { useRef, useState } from "react";
import { BookOpen, FileText } from "lucide-react";
import type { MagazineIssue } from "@/types/database";

type Issue = Pick<MagazineIssue, "id" | "title" | "issue_number" | "cover_url" | "published_at"> & {
  viewerUrl: string | null;
};

export default function MagazineReader({ issues }: { issues: Issue[] }) {
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const readerRef = useRef<HTMLElement>(null);

  function openIssue(issue: Issue) {
    setSelectedIssue(issue);
    requestAnimationFrame(() => readerRef.current?.focus());
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {issues.map((issue) => (
          <button
            key={issue.id}
            type="button"
            aria-pressed={selectedIssue?.id === issue.id}
            onClick={() => openIssue(issue)}
            className="group bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm hover:border-red-500 hover:shadow-lg transition-all flex flex-col text-left cursor-pointer aria-pressed:border-red-700"
          >
            {issue.cover_url ? (
              <div className="h-56 bg-zinc-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={issue.cover_url}
                  alt={issue.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ) : (
              <div className="h-44 bg-gradient-to-br from-red-700 to-red-900 text-white flex flex-col items-center justify-center p-6">
                <BookOpen className="w-10 h-10 mb-2 opacity-90" />
                <span className="text-2xl font-extrabold tracking-tight">
                  {issue.issue_number}. Sayı
                </span>
              </div>
            )}

            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-red-700 uppercase">
                  {issue.issue_number}. Sayı
                </span>
                <h2 className="text-lg font-bold text-zinc-900 group-hover:text-red-700 transition-colors">
                  {issue.title}
                </h2>
                <p className="text-xs text-zinc-500 mt-1">
                  {new Date(issue.published_at).toLocaleDateString("tr-TR", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                <FileText className="w-4 h-4" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <section ref={readerRef} tabIndex={-1} hidden={!selectedIssue} className="mt-8 scroll-mt-28">
        {selectedIssue && (
          <>
            <h2 className="mb-4 text-xl font-bold text-zinc-900">{selectedIssue.title}</h2>
            {selectedIssue.viewerUrl ? (
              <iframe
                key={selectedIssue.id}
                src={selectedIssue.viewerUrl}
                title={selectedIssue.title + " dergi görüntüleyicisi"}
                allow="autoplay; clipboard-write; fullscreen"
                allowFullScreen
                className="block h-[75dvh] min-h-80 w-full rounded-2xl border border-zinc-200 bg-zinc-50"
              />
            ) : (
              <p className="rounded-2xl bg-zinc-50 p-5 text-sm text-zinc-600">
                Bu sayının bağlantısı açılamadı.
              </p>
            )}
          </>
        )}
      </section>
    </>
  );
}
