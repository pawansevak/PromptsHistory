# Deployment Guide

## Railway Deployment

### Step 1: Prepare Repository

1. Push your code to GitHub
2. Ensure all dependencies are in `package.json`

### Step 2: Deploy to Railway

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will automatically detect Next.js and start building

### Step 3: Environment Variables

Add these environment variables in Railway dashboard (Settings → Variables):

- `GITHUB_TOKEN` (optional): GitHub Personal Access Token for higher API rate limits
  - Create at: https://github.com/settings/tokens
  - Required scope: `public_repo` (read-only)
- `NEXT_PUBLIC_SITE_URL`: Your Railway deployment URL (e.g., `https://your-app.up.railway.app`)
  - Railway provides this automatically via `RAILWAY_PUBLIC_DOMAIN` or you can set a custom domain

### Step 4: Build Settings

Railway will automatically:
- Detect Next.js from `package.json`
- Run `npm install`
- Run `npm run build`
- Start the app with `npm start`

**Note**: Railway uses `npm start` by default. Make sure your `package.json` has the start script (already included).

### Step 5: Custom Domain (Optional)

1. Go to Settings → Networking
2. Click "Generate Domain" for a Railway domain, or
3. Add your custom domain in "Custom Domain"

### Step 6: Fetch Initial Data

After deployment, you may want to:
1. Run the fetch script locally to populate initial data
2. Commit `lib/data/prompts.json` to your repository
3. Or set up a GitHub Action to periodically fetch and commit updates

## GitHub Actions (Optional)

Create `.github/workflows/fetch-prompts.yml`:

```yaml
name: Fetch Prompts

on:
  schedule:
    - cron: '0 0 * * *' # Daily at midnight
  workflow_dispatch: # Manual trigger

jobs:
  fetch:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run fetch-prompts
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "github-actions[bot]@users.noreply.github.com"
          git add lib/data/prompts.json
          git commit -m "Update prompt data" || exit 0
          git push
```

## Railway-Specific Notes

- Railway automatically provides a public URL via `RAILWAY_PUBLIC_DOMAIN` environment variable
- You can use `RAILWAY_PUBLIC_DOMAIN` in your code if needed: `process.env.RAILWAY_PUBLIC_DOMAIN`
- Railway supports automatic deployments on every push to your main branch
- Check the "Deployments" tab to see build logs and status

## Post-Deployment

1. Visit your deployed site (Railway provides a URL automatically)
2. Test the timeline and diff views
3. Share on social media with Open Graph tags!

## Alternative: Manual Railway CLI Deployment

You can also deploy using Railway CLI:

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy
railway up
```

