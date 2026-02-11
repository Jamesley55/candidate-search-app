# GitHub Setup Guide

## 🚀 Quick Push to GitHub

### Option 1: Using GitHub CLI (Recommended - Fastest)

```bash
# 1. Install GitHub CLI if you don't have it
# macOS:
brew install gh

# 2. Login to GitHub
gh auth login

# 3. Create repo and push (all in one command!)
gh repo create candidate-search-app --public --source=. --remote=origin --push

# Done! Your repo is live at: https://github.com/YOUR_USERNAME/candidate-search-app
```

### Option 2: Manual Setup (Traditional Way)

#### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `candidate-search-app`
3. Description: "Intelligent candidate search app with natural language processing"
4. Choose Public or Private
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"

#### Step 2: Push Your Code

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Candidate Search App with performance optimizations"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/candidate-search-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🔒 Important: Protect Your API Key

Before pushing, make sure your `.env` file is in `.gitignore`:

```bash
# Check if .env is ignored
git check-ignore .env

# Should output: .env
```

If you accidentally committed `.env`:

```bash
# Remove from git history
git rm --cached .env
git commit -m "Remove .env from tracking"

# Then push
git push
```

---

## 📝 Repository Settings (After Push)

### Add Topics (for discoverability)

Go to your repo → Click "⚙️ Settings" → Add topics:
- `nextjs`
- `typescript`
- `sqlite`
- `candidate-search`
- `natural-language-processing`
- `tailwindcss`
- `recruitment`

### Set Repository Description

```
🔍 Intelligent candidate search app with natural language query parsing, 
relevance-based ranking, and performance optimizations. Built with Next.js, 
TypeScript, and SQLite.
```

### Add Website (if deployed)

If you deploy to Vercel, add the URL in repo settings.

---

## 🌟 Make Your Repo Stand Out

### 1. Add a License

```bash
# Add MIT License
curl -o LICENSE https://raw.githubusercontent.com/licenses/license-templates/master/templates/mit.txt

# Edit LICENSE file to add your name and year
# Then commit
git add LICENSE
git commit -m "Add MIT License"
git push
```

### 2. Add GitHub Actions Badge (Optional)

Create `.github/workflows/ci.yml` for automated testing:

```yaml
name: CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
```

### 3. Add Screenshots

Create a `screenshots` folder and add images of your app, then reference in README.

---

## 🎯 Quick Commands Reference

```bash
# Check git status
git status

# See what will be committed
git diff --cached

# Commit with detailed message
git commit -m "feat: add performance optimizations" -m "- Added database indexes
- Implemented LRU cache
- Optimized search algorithm
- Added performance monitoring"

# Push changes
git push

# Create a new branch for features
git checkout -b feature/new-feature

# View commit history
git log --oneline --graph
```

---

## 🔗 After Pushing

Your repository will be available at:
```
https://github.com/YOUR_USERNAME/candidate-search-app
```

Share it:
- Add to your portfolio
- Share on LinkedIn
- Tweet about it
- Add to your resume

---

## 🚀 Deploy to Vercel from GitHub

Once pushed to GitHub:

```bash
# Option 1: Vercel CLI
vercel --prod

# Option 2: Vercel Dashboard
# 1. Go to https://vercel.com
# 2. Click "Import Project"
# 3. Select your GitHub repo
# 4. Click "Deploy"
```

Vercel will automatically:
- Detect Next.js
- Build your app
- Deploy to production
- Give you a URL

---

## 📊 Repository Stats

After pushing, your repo will show:
- ✅ 16 commits (or more)
- ✅ TypeScript (primary language)
- ✅ Professional README
- ✅ Complete documentation
- ✅ Production-ready code

---

## 💡 Pro Tips

1. **Use Conventional Commits:**
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `perf:` for performance improvements

2. **Write Good Commit Messages:**
   ```bash
   git commit -m "feat: add semantic search with OpenAI embeddings"
   ```

3. **Keep Commits Atomic:**
   - One logical change per commit
   - Makes history easier to understand

4. **Use Branches for Features:**
   ```bash
   git checkout -b feature/candidate-profiles
   # Make changes
   git commit -m "feat: add candidate profile pages"
   git push -u origin feature/candidate-profiles
   # Create PR on GitHub
   ```

---

## 🆘 Troubleshooting

**Problem: "remote: Repository not found"**
```bash
# Check remote URL
git remote -v

# Update remote URL
git remote set-url origin https://github.com/YOUR_USERNAME/candidate-search-app.git
```

**Problem: "failed to push some refs"**
```bash
# Pull first, then push
git pull origin main --rebase
git push
```

**Problem: "Large files detected"**
```bash
# Remove large files from git
git rm --cached large-file.db
echo "large-file.db" >> .gitignore
git commit -m "Remove large file"
```

---

Ready to push? Run the commands above! 🚀

