# PromptsHistoryBook

Learn from the prompts that power AI. Analyze themes across AI tool prompts and learn from real examples from Claude, GPT, and Gemini to understand best practices in prompt engineering.

## Features

- 📚 **Theme Analysis**: Explore how different AI tools approach common challenges
- 🔍 **Real Examples**: See actual prompt excerpts from Claude, GPT, and Gemini
- 💡 **Key Learnings**: Extract best practices and insights from each tool's approach
- 📖 **Educational Focus**: Learn actionable techniques for prompt engineering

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
promptshistorybook/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Landing page
│   ├── themes/            # Theme analysis pages
│   └── tools/             # Tool-specific pages
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   ├── themes/            # Theme components
│   ├── examples/          # Example display components
│   └── landing/           # Landing page components
├── lib/                   # Utilities and data processing
│   ├── github.ts          # GitHub API client
│   ├── themes.ts          # Theme extraction and analysis
│   ├── examples.ts        # Example extraction
│   ├── learnings.ts       # Learning generation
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

