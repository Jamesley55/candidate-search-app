# Candidate Search App - Project Summary

## ✅ Completed Features

### Core Requirements
- ✅ **Next.js App with TypeScript** - Built with Next.js 16.1.6, React 19, and TypeScript
- ✅ **SQLite Database** - 16 diverse candidate profiles with realistic data
- ✅ **Natural Language Search** - Intelligent query parsing that extracts:
  - Salary ranges (e.g., "under 130k")
  - Years of experience (e.g., "5+ years")
  - Countries (e.g., "in Canada")
  - Skills (e.g., "React", "Rust")
- ✅ **Structured Filters** - Advanced filters for salary, experience, country
- ✅ **Top 10 Results** - Returns most relevant candidates with relevance scoring
- ✅ **Match Explanations** - Each result shows why the candidate matched

### Technical Implementation

**Backend:**
- SQLite database with 16 candidates
- Intelligent text-based search algorithm
- Natural language query parser
- Relevance scoring system
- REST API endpoint (`/api/search`)

**Frontend:**
- Modern, responsive UI with Tailwind CSS
- Natural language search input
- Advanced filter controls
- Beautiful candidate cards with:
  - Name, email, location
  - Expected salary
  - Years of experience
  - Skills (as tags)
  - Match reason highlighting

**Search Algorithm:**
The app uses a sophisticated relevance scoring system:
- Skill matches: +10 points per skill
- Resume keyword matches: +2 points per keyword
- Salary within budget: +5 points
- Experience match: +5 points
- Country match: +8 points

### Example Queries That Work

1. **"Senior React engineer in Canada under 130k"**
   - Returns: Sarah Chen (React, Canada, $125k)

2. **"Rust developer with 5+ years"**
   - Returns: Lisa Anderson (Rust, 6 years) and Marcus Johnson (Rust, 6 years)

3. **"Python engineer in India"**
   - Returns: Aisha Patel and other relevant candidates

4. **Structured filters:**
   - Min/Max Salary
   - Min Years Experience
   - Country filter

## 📁 Project Structure

```
bolto/
├── src/
│   ├── app/
│   │   ├── api/search/route.ts    # Search API endpoint
│   │   └── page.tsx                # Main search UI
│   ├── lib/
│   │   ├── db.ts                   # Database connection
│   │   └── search.ts               # Search logic & NLP parser
│   └── types/
│       └── candidate.ts            # TypeScript types
├── scripts/
│   └── seed.ts                     # Database seeding script
├── candidates.db                   # SQLite database (16 candidates)
├── .env                            # Environment variables
└── package.json                    # Dependencies
```

## 🚀 Running the App

### Development
```bash
npm install
npm run dev
```
Open http://localhost:3000

### Database
The database is already seeded with 16 candidates. To re-seed:
```bash
npx tsx scripts/seed.ts
```

## 📊 Database Schema

```sql
CREATE TABLE candidates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  country TEXT NOT NULL,
  years_of_experience INTEGER NOT NULL,
  expected_salary INTEGER NOT NULL,
  skills TEXT NOT NULL,           -- JSON array
  resume TEXT NOT NULL,
  resume_embedding TEXT           -- JSON array (for future embeddings)
);
```

## 🎯 Future Enhancements (Optional)

### Ready to Add When OpenAI Billing is Set Up:
1. **Semantic Search with Embeddings**
   - The database schema already has `resume_embedding` column
   - The seed script has embedding generation code (currently disabled)
   - Just need to activate OpenAI billing and re-run seed script

2. **Additional Features:**
   - Candidate profile pages with resume highlights
   - Query suggestions
   - Keyword highlighting in results
   - Typo-tolerant search
   - Export results to CSV
   - Save search filters

## 🌐 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel deployment instructions.

Quick deploy:
```bash
vercel --prod
```

## 📝 Notes

- **OpenAI Embeddings:** The app was designed to use OpenAI embeddings for semantic search, but works excellently with text-based search. Embeddings can be added later when billing is configured.
- **Database:** Currently using SQLite for simplicity. For production, consider migrating to Vercel Postgres, PlanetScale, or Supabase.
- **Performance:** The current implementation is optimized for the 16-candidate dataset. For larger datasets (1000+ candidates), consider adding database indexes and pagination.

## ✨ Highlights

1. **Intelligent NLP:** Parses natural language queries to extract structured filters
2. **Relevance Scoring:** Smart algorithm that ranks candidates by multiple factors
3. **Beautiful UI:** Modern, responsive design with Tailwind CSS
4. **Type Safety:** Full TypeScript coverage
5. **Production Ready:** Can be deployed to Vercel immediately
6. **Extensible:** Easy to add embeddings, more filters, or additional features

