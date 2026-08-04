"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { RepositoryIssue } from "@/types/repository";
import { IssueLabel } from "@/components/issue-label";
import { Section } from "@/components/section";
import { formatDate, formatNumber } from "@/lib/format";
import Link from "next/link";
import { useMap } from "./map-context";

interface RepoIssuesProps {
  owner: string;
  repo: string;
  issues: RepositoryIssue[];
}

export function RepoIssues({ owner, repo, issues }: RepoIssuesProps) {
  const { selected, nodesById, clear } = useMap();
  const activeNode = selected ? nodesById.get(selected) : null;

  const activeNumbers = activeNode
    ? new Set(activeNode.issueNumbers)
    : null;

  // One-shot staggered entrance: the class is added when the list first
  // becomes visible and the observer disconnects, so scrolling away and back
  // (or engaging the map filter) never replays the sequence.
  const listRef = useRef<HTMLOListElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(list);
    return () => io.disconnect();
  }, []);

  if (issues.length === 0) {
    return (
      <Section title="Open Issues">
        <p className="max-w-2xl text-sm leading-relaxed text-secondary">
          No open issues right now.
        </p>
      </Section>
    );
  }

  const filteredCount =
    activeNumbers !== null
      ? issues.filter((issue) => activeNumbers.has(issue.number)).length
      : issues.length;

  return (
    <Section
      title="Open Issues"
      action={
        selected
          ? `${filteredCount} of ${issues.length} open`
          : `${issues.length} open`
      }
    >
      {selected && activeNode ? (
        <div
          aria-live="polite"
          className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-y border-line py-3"
        >
          <p className="text-sm text-foreground">
            Filtered to{" "}
            <span className="font-medium">{activeNode.name}</span> ·{" "}
            {filteredCount} issue{filteredCount === 1 ? "" : "s"}
          </p>
          <button
            type="button"
            onClick={clear}
            className="group relative text-sm text-secondary transition-colors duration-300 hover:text-foreground"
          >
            Clear filter
            <span
              aria-hidden
              className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </button>
        </div>
      ) : null}
      <ol
        ref={listRef}
        className={`divide-y divide-line border-y border-line ${
          entered ? "issues-enter" : ""
        }`}
      >
        {issues.map((issue, index) => {
          const matches =
            activeNumbers === null || activeNumbers.has(issue.number);
          return (
            <li
              key={issue.number}
              style={{ "--i": Math.min(index, 12) } as CSSProperties}
              className={matches ? "" : "opacity-35"}
            >
              <Link
                href={`/repo/${owner}/${repo}/issues/${issue.number}`}
                aria-disabled={!matches}
                tabIndex={matches ? 0 : -1}
                className={`group flex items-start gap-3 py-6 sm:items-baseline sm:gap-4 md:gap-6 ${
                  matches ? "" : "pointer-events-none"
                }`}
              >
                <span
                  className={`w-12 shrink-0 font-mono text-sm tabular-nums transition-colors duration-300 sm:w-14 ${
                    matches
                      ? "text-secondary group-hover:text-accent"
                      : "text-secondary/50"
                  }`}
                >
                  #{issue.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block min-w-0 font-medium leading-snug break-words transition-[color,transform] duration-300 group-hover:translate-x-0.5 ${
                      matches
                        ? "text-foreground group-hover:text-accent"
                        : "text-secondary/60"
                    }`}
                  >
                    {issue.title}
                  </span>
                  <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary sm:gap-x-4">
                    {issue.labels.length > 0 ? (
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {issue.labels.map((label) => (
                          <IssueLabel key={label.name} label={label} />
                        ))}
                      </span>
                    ) : null}
                    <span>by {issue.author}</span>
                    <span>updated {formatDate(issue.updatedAt)}</span>
                    <span>{formatNumber(issue.commentsCount)} comments</span>
                  </span>
                </span>
                <span
                  aria-hidden
                  className={`hidden shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 sm:block ${
                    matches ? "" : "opacity-0"
                  }`}
                >
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}