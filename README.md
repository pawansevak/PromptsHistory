# PromptDiff

Visual prompt evolution tracker for AI system prompts. Track how Claude, GPT, and Gemini prompts change over time with beautiful diffs and insights.

## Features

- 📊 **Timeline View**: Beautiful vertical timeline showing prompt evolution
- 🔍 **Visual Diffs**: Side-by-side comparison with highlighted changes
- 💡 **AI Insights**: Automatically generated explanations of why changes matter
- 🎨 **Clean UI**: Linear/Raycast-inspired aesthetic

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- (Optional) GitHub Personal Access Token for higher API rate limits

### Installation

```bash
npm install
```

### Fetch Prompt Data

Before running the app, fetch prompt versions from GitHub:

```bash
npm run fetch-prompts
```

Or set `GITHUB_TOKEN` environment variable for higher rate limits:

```bash
GITHUB_TOKEN=your_token npm run fetch-prompts
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
promptdiff/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Landing page
│   ├── timeline/          # Timeline views
│   └── diff/              # Diff comparison views
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   ├── timeline/          # Timeline components
│   ├── diff/              # Diff viewer components
│   └── landing/           # Landing page components
├── lib/                   # Utilities and data processing
│   ├── github.ts          # GitHub API client
│   ├── diff.ts            # Diff calculation
│   ├── insights.ts        # Insight generation
│   └── data/              # Cached prompt data
└── types/                 # TypeScript types
```

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Framer Motion** - Animations
- **Octokit** - GitHub API client

## Deployment

Deploy to Railway:

1. Push to GitHub
2. Create new project in Railway and connect your GitHub repo
3. Set `GITHUB_TOKEN` environment variable (optional)
4. Railway will auto-detect Next.js and deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## License

MIT

