import type { ContributionPath, Repository } from "@/types/repository";

/**
 * Phase 2 will derive contribution paths from repository signals
 * (issues, activity, language spread). Returns nothing for now.
 */
export function scoreRepository(_repository: Repository): ContributionPath[] {
  return [];
}
