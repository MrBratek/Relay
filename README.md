<p align="center">
  <img src="./.github/assets/relay-logo.png" width="110" alt="Relay logo" />
</p>

<h1 align="center">Relay</h1>

<p align="center">
  Understand unfamiliar GitHub repositories and find meaningful ways to contribute.
</p>

<p align="center">
  <a href="https://relay-bratek.vercel.app">Open Relay</a>
  ·
  <a href="https://github.com/MrBratek/Relay/releases/latest">Latest release</a>
</p>

<p align="center">
  <a href="#features">Features</a>
  ·
  <a href="#how-it-works">How it works</a>
  ·
  <a href="#getting-started">Getting started</a>
  ·
  <a href="#roadmap">Roadmap</a>
</p>

<br />

<p align="center">
  <img src="./.github/assets/relay-hero.gif" alt="Relay interface preview" />
</p>

## About

Relay is an open-source tool designed to reduce the context barrier between contributors and unfamiliar GitHub repositories.

Instead of forcing new contributors to manually interpret large READMEs, issue lists, labels, and repository structure, Relay turns public repository data into a clearer contribution-oriented view.

It helps answer a simple question:

> Where can I actually contribute?

## Features

- **Repository Briefs**  
  Quickly understand what a project is, how active it is, and what technologies it uses.

- **Contribution Paths**  
  Explore practical ways to contribute, such as documentation, testing, bug fixing, UI work, or internal development.

- **Relay Map**  
  Visualize contribution areas as an interactive map connected to real repository issues.

- **Issue Decoder**  
  Turn individual GitHub issues into a clearer, more approachable technical view.

- **Real GitHub data**  
  Relay works with public repository metadata, issues, labels, languages, README content, and recent activity.

<br />

<p align="center">
  <img src="./.github/assets/relay-map.gif" alt="Relay contribution map" />
</p>

## How it works

1. Paste the URL of a public GitHub repository.
2. Relay reads its public repository data.
3. Repository information and issues are normalized into a structured view.
4. Contribution opportunities are grouped into meaningful paths.
5. The Relay Map connects those areas with the issues behind them.
6. Individual issues can be opened in the Issue Decoder for a focused view.

<br />

<p align="center">
  <img src="./.github/assets/issue-decoder.png" alt="Relay Issue Decoder" />
</p>

## Demo

<p align="center">
  <img src="./.github/assets/relay-demo.gif" alt="Relay demo" />
</p>


## Getting started

Clone the repository:

```bash
git clone https://github.com/MrBratek/Relay.git
cd Relay
```

Install dependencies:

```bash
npm install
```

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```
On Windows PowerShell:
```bash
Copy-Item .env.example .env.local
```

Optionally add a GitHub token:

```env
GITHUB_TOKEN=
```

Relay can access public GitHub repositories without authentication, but using a token provides higher GitHub API rate limits.

Start the development server:

```bash
npm run dev
```

Then open:

```md
Then open `http://localhost:3000`.
```

## Tech stack

Relay is currently built with:

- Next.js
- React
- TypeScript
- Tailwind CSS
- GitHub REST API

## Project status

Relay is currently under active development.

The current focus is on:

- repository analysis
- contribution discovery
- Relay Map interaction
- issue exploration
- accessibility
- performance
- responsive behavior

## Roadmap

- [x] Project foundation
- [x] GitHub repository integration
- [x] Repository and issue views
- [x] Contribution analysis
- [x] Relay visual system
- [x] Interactive Relay Map
- [x] Public deployment
- [x] First public release
- [ ] Real-world contributor testing
- [ ] Feedback-driven improvements
- [ ] First stable release

## Contributing

Relay is itself an open-source project.

Contribution guidelines will be expanded as the project matures.

For now, feel free to open an issue if you find a bug, have an idea, or want to discuss an improvement.

## License

Relay is available under the [MIT License](./LICENSE).
