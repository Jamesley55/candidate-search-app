# Demo Guide - Candidate Search App

## 🎬 How to Demo the App

The app is currently running at **http://localhost:3000**

### Demo Scenario 1: Natural Language Search

**Query:** `"Senior React engineer in Canada under 130k"`

**Expected Result:**
- **Sarah Chen** - Top match
  - 8 years experience
  - React, TypeScript, Node.js, GraphQL, AWS
  - $125,000 salary
  - Located in Canada
  - Match Reason: "Has React skill, Salary $125,000 within budget, Located in Canada"

**What to highlight:**
- Natural language parsing extracts:
  - Skill: "React"
  - Country: "Canada"
  - Max Salary: $130,000
- Relevance scoring ranks Sarah as #1 match
- Clear match explanation

---

### Demo Scenario 2: Specialized Skills

**Query:** `"Rust developer with 5+ years"`

**Expected Results:**
1. **Lisa Anderson** - Rust, WebAssembly, 6 years, Canada
2. **Marcus Johnson** - Rust, Python, ML, 6 years, USA

**What to highlight:**
- Finds candidates with specific technical skills
- Parses "5+ years" as minimum experience requirement
- Both candidates have 6 years (exceeds minimum)
- Match reasons show skill and experience matches

---

### Demo Scenario 3: Advanced Filters

**Steps:**
1. Click "Advanced Filters"
2. Set:
   - Min Years Experience: `8`
   - Max Salary: `130000`
3. Click "Search"

**Expected Results:**
- Sarah Chen (8 years, $125k)
- Elena Rodriguez (10 years, $95k)
- Ahmed Hassan (9 years, $95k)
- Carlos Silva (8 years, $90k)
- Raj Sharma (11 years, $100k)

**What to highlight:**
- Structured filtering works alongside natural language
- All results meet both criteria
- Sorted by relevance score

---

### Demo Scenario 4: Location-Based Search

**Query:** `"Python engineer in India"`

**What to highlight:**
- Country extraction from natural language
- Skill matching for "Python"
- Location-based filtering

---

### Demo Scenario 5: Experience Level

**Query:** `"developer with 10+ years experience"`

**Expected Results:**
- Candidates with 10+ years of experience
- Sorted by relevance

---

## 🎯 Key Features to Showcase

### 1. Natural Language Understanding
- Extracts salary ranges: "under 130k", "below 100000"
- Parses experience: "5+ years", "at least 3 years"
- Identifies countries: "in Canada", "from India"
- Recognizes skills: "React", "Rust", "Python"

### 2. Intelligent Relevance Scoring
- Skill matches get highest priority
- Salary fit adds points
- Experience match adds points
- Location match adds significant points
- Resume keyword matches add bonus points

### 3. Clear Match Explanations
Every result shows WHY it matched:
- "Has React skill, Salary $125,000 within budget, Located in Canada"
- "Has Rust skill, 6 years of experience"

### 4. Beautiful, Responsive UI
- Clean, modern design
- Easy-to-read candidate cards
- Skill tags for quick scanning
- Highlighted match reasons
- Mobile-friendly layout

### 5. Flexible Search Options
- Natural language OR structured filters
- Can combine both approaches
- Real-time search (press Enter)
- Top 10 most relevant results

---

## 📊 Database Contents

The database has **16 diverse candidates** with:
- **Countries:** Canada, USA, Spain, Japan, India, South Korea, France, Egypt, Brazil, Poland, Mexico, Australia, UK, Germany
- **Skills:** React, TypeScript, Rust, Python, Java, Go, PHP, JavaScript, C++, and more
- **Experience:** 5-12 years
- **Salaries:** $85k - $160k

---

## 🧪 Test Queries

Try these queries to showcase different features:

1. `"Senior React engineer in Canada under 130k"`
2. `"Rust developer with 5+ years"`
3. `"Python machine learning engineer"`
4. `"Full-stack JavaScript developer"`
5. `"Backend engineer with Kubernetes experience"`
6. `"Frontend developer in Europe"`

Or use Advanced Filters:
- Min Salary: 100000, Max Salary: 150000
- Min Years: 7
- Country: United States

---

## 💡 Talking Points

1. **Production-Ready:** Built with Next.js 16, TypeScript, and modern best practices
2. **Intelligent Search:** Goes beyond simple keyword matching
3. **User-Friendly:** Both technical recruiters and non-technical users can use it
4. **Scalable:** Easy to add more candidates, filters, or features
5. **Extensible:** Ready to add OpenAI embeddings for semantic search when needed
6. **Fast:** Instant results with relevance-based ranking

---

## 🚀 Next Steps After Demo

1. **Deploy to Vercel:** `vercel --prod`
2. **Add More Candidates:** Modify `scripts/seed.ts`
3. **Enable Embeddings:** Set up OpenAI billing and re-run seed script
4. **Add Features:** Profile pages, saved searches, export functionality

