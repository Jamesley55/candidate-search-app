# Deployment Guide

## Deploy to Vercel

This app is ready to deploy to Vercel using the Vercel CLI.

### Prerequisites

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Make sure you have a Vercel account

### Deployment Steps

1. **Login to Vercel:**
```bash
vercel login
```

2. **Deploy the application:**
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- What's your project's name? `candidate-search` (or your preferred name)
- In which directory is your code located? `./`
- Want to override the settings? **N**

3. **Deploy to production:**
```bash
vercel --prod
```

### Important Notes

**SQLite Database:**
- The SQLite database (`candidates.db`) will be included in the deployment
- For production, consider migrating to a cloud database like:
  - Vercel Postgres
  - PlanetScale
  - Supabase
  - Neon

**Environment Variables:**
- If you add OpenAI embeddings later, add `OPENAI_API_KEY` to Vercel environment variables:
  ```bash
  vercel env add OPENAI_API_KEY
  ```

### Testing the Deployment

After deployment, Vercel will provide a URL like:
```
https://candidate-search-xyz.vercel.app
```

Test the search functionality with queries like:
- "Senior React engineer in Canada under 130k"
- "Rust developer with 5+ years experience"
- "Python engineer in India"

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

