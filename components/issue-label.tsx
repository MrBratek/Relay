import type { RepositoryLabel } from "@/types/repository";

const FALLBACK_COLOR = "70706b";

function isHexColor(value: string): boolean {
  return /^[0-9a-fA-F]{6}$/.test(value);
}

export function IssueLabel({ label }: { label: RepositoryLabel }) {
  const color = isHexColor(label.color) ? label.color : FALLBACK_COLOR;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-secondary">
      <span
        aria-hidden
        className="h-2 w-2 shrink-0 rounded-full"
        style={{ backgroundColor: `#${color}` }}
      />
      {label.name}
    </span>
  );
}