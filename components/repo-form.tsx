"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { parseGitHubUrl } from "@/lib/github/parse";

export function RepoForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = parseGitHubUrl(value);
    if (!parsed) {
      setError("Enter a GitHub repository URL like github.com/owner/repository");
      return;
    }
    setError(null);
    router.push(`/repo/${parsed.owner}/${parsed.repo}`);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="group relative w-full">
        <div className="flex w-full items-end gap-4 pb-3 md:gap-6">
          <input
            type="text"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (error) setError(null);
            }}
            placeholder="github.com/owner/repository"
            aria-label="GitHub repository URL"
            aria-invalid={error ? true : undefined}
            className="h-12 w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 text-base text-foreground placeholder:text-secondary/60 focus:outline-none md:text-lg"
          />
          <button
            type="submit"
            className="group/explore flex shrink-0 items-baseline gap-2 pb-1 text-base font-medium text-foreground transition-colors duration-300 hover:text-accent active:translate-y-px"
          >
            Explore
            <span
              aria-hidden
              className="text-accent transition-transform duration-300 group-hover/explore:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
        <span
          aria-hidden
          className={`repo-rule absolute inset-x-0 bottom-0 h-px transition-colors duration-300 group-focus-within:bg-accent ${
            error ? "bg-accent" : "bg-foreground/20"
          }`}
        />
      </div>
      {error ? (
        <p className="mt-3 text-sm text-accent" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}