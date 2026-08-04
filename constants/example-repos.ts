export interface ExampleRepository {
  name: string;
  owner: string;
  repo: string;
}

export const EXAMPLE_REPOSITORIES: ExampleRepository[] = [
  { name: "React", owner: "facebook", repo: "react" },
  { name: "Astro", owner: "withastro", repo: "astro" },
  { name: "Blender", owner: "blender", repo: "blender" },
  { name: "Rust", owner: "rust-lang", repo: "rust" },
];

export const REFERENCE_REPOSITORIES: ExampleRepository[] = [
  { name: "Svelte", owner: "sveltejs", repo: "svelte" },
  { name: "Playwright", owner: "microsoft", repo: "playwright" },
  { name: "Syncthing", owner: "syncthing", repo: "syncthing" },
];
