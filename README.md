# 🔍 Candidate Search App

A modern, intelligent candidate search application built with Next.js, TypeScript, and SQLite. Features natural language query parsing, relevance-based ranking, and a beautiful UI.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![React](https://img.shields.io/badge/React-19.2.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8)

## ✨ Features

### 🎯 Core Functionality

- **Natural Language Search** - Parse queries like "Senior React engineer in Canada under 130k"
- **Intelligent Filtering** - Extract salary ranges, years of experience, countries, and skills from text
- **Relevance Scoring** - Smart algorithm ranks candidates by multiple factors
- **Top 10 Results** - Returns most relevant candidates with match explanations
- **Advanced Filters** - Structured filters for precise control

### 🎨 User Experience

- **Beautiful UI** - Modern, responsive design with Tailwind CSS
- **Match Explanations** - Clear reasons why each candidate matched
- **Skill Tags** - Visual skill representation for quick scanning
- **Real-time Search** - Instant results as you type

### 🛠️ Technical Highlights

- **TypeScript** - Full type safety across the stack
- **Next.js 16** - Latest App Router with server components
- **SQLite** - Lightweight, embedded database
- **REST API** - Clean API design with proper error handling
- **Production Ready** - Deploy to Vercel in seconds

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Database Setup

The database is already seeded with 16 diverse candidates. To re-seed:

```bash
npx tsx scripts/seed.ts
```

## 📖 Usage Examples

### Natural Language Queries

```
"Senior React engineer in Canada under 130k"
→ Finds React developers in Canada with salary ≤ $130,000

"Rust developer with 5+ years"
→ Finds Rust developers with ≥ 5 years experience

"Python machine learning engineer"
→ Finds candidates with Python and ML skills
```

### Advanced Filters

Use the "Advanced Filters" section to set:

- **Min/Max Salary** - Filter by salary range
- **Min Years Experience** - Filter by experience level
- **Country** - Filter by location

### API Usage

```bash
curl -X POST http://localhost:3000/api/search \
  -H "Content-Type: application/json" \
  -d '{"query": "React developer in Canada under 130k"}'
```

## 🏗️ Project Structure

```
bolto/
├── src/
│   ├── app/
│   │   ├── api/search/route.ts    # Search API endpoint
│   │   ├── page.tsx                # Main search UI
│   │   └── layout.tsx              # App layout
│   ├── lib/
│   │   ├── db.ts                   # Database connection
│   │   └── search.ts               # Search logic & NLP parser
│   └── types/
│       └── candidate.ts            # TypeScript interfaces
├── scripts/
│   └── seed.ts                     # Database seeding script
├── candidates.db                   # SQLite database
└── package.json                    # Dependencies
```

## 🎯 How It Works

### 1. Natural Language Processing

The app parses natural language queries to extract structured filters:

- **Salary:** "under 130k", "below 100000" → `maxSalary: 130000`
- **Experience:** "5+ years", "at least 3 years" → `minYearsOfExperience: 5`
- **Country:** "in Canada", "from India" → `country: "Canada"`
- **Skills:** "React", "Rust", "Python" → Matched against candidate skills

### 2. Relevance Scoring

Candidates are scored based on:

- **Skill matches:** +10 points per matching skill
- **Resume keywords:** +2 points per keyword match
- **Salary fit:** +5 points if within budget
- **Experience match:** +5 points if meets requirement
- **Country match:** +8 points for location match

### 3. Results Ranking

- Top 10 candidates by relevance score
- Each result includes match explanation
- Sorted by score (highest first)

## 🌐 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📚 Additional Documentation

- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Comprehensive project overview
- **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** - Demo scenarios and talking points
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment instructions

## 🔮 Future Enhancements

- [ ] **Semantic Search** - Add OpenAI embeddings for better matching
- [ ] **Candidate Profiles** - Detailed profile pages with resume highlights
- [ ] **Saved Searches** - Save and reuse common searches
- [ ] **Export Results** - Export to CSV/PDF
- [ ] **Query Suggestions** - Auto-suggest as user types

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.6
- **Language:** TypeScript 5.x
- **UI:** React 19.2.3
- **Styling:** Tailwind CSS 4.x
- **Database:** SQLite (better-sqlite3)
- **API:** Next.js API Routes
- **Deployment:** Vercel

---

Built with ❤️ for the Candidate Search Challenge
