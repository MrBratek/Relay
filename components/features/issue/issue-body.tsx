import type { RepositoryIssue } from "@/types/repository";
import { Markdown } from "@/components/markdown";
import { Section } from "@/components/section";

export function IssueBody({ issue }: { issue: RepositoryIssue }) {
  if (!issue.body.trim()) {
    return (
      <Section title="Description">
        <p className="text-sm text-secondary">
          This issue has no description yet.
        </p>
      </Section>
    );
  }

  return (
    <Section title="Description">
      <Markdown>{issue.body}</Markdown>
    </Section>
  );
}