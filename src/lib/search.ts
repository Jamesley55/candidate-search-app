import db from "./db";
import type { Candidate, SearchFilters, CandidateSearchResult } from "@/types/candidate";

interface DBCandidate {
  id: number;
  name: string;
  email: string;
  country: string;
  years_of_experience: number;
  expected_salary: number;
  skills: string;
  resume: string;
}

// Parse natural language query to extract filters
export function parseNaturalLanguageQuery(query: string): SearchFilters {
  const filters: SearchFilters = { query };

  // Extract salary (e.g., "under 130k", "below 100000", "less than 150k")
  const salaryMatch = query.match(/(?:under|below|less than|<)\s*\$?(\d+)k?/i);
  if (salaryMatch) {
    const amount = parseInt(salaryMatch[1]);
    filters.maxSalary = amount > 1000 ? amount : amount * 1000;
  }

  // Extract minimum years of experience (e.g., "5+ years", "at least 3 years")
  const yearsMatch = query.match(/(\d+)\+?\s*years?/i);
  if (yearsMatch) {
    filters.minYearsOfExperience = parseInt(yearsMatch[1]);
  }

  // Extract country
  const countries = ["Canada", "United States", "USA", "India", "Japan", "Spain", "France", "Egypt", 
                     "Brazil", "Poland", "South Korea", "Mexico", "Australia", "United Kingdom", "UK", "Germany"];
  for (const country of countries) {
    if (query.toLowerCase().includes(country.toLowerCase())) {
      filters.country = country === "USA" ? "United States" : country === "UK" ? "United Kingdom" : country;
      break;
    }
  }

  return filters;
}

// Calculate relevance score based on query match
function calculateRelevanceScore(candidate: Candidate, filters: SearchFilters): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  const query = filters.query?.toLowerCase() || "";
  const resume = candidate.resume.toLowerCase();
  const skills = candidate.skills.map(s => s.toLowerCase());

  // Check for skill matches in query
  const queryWords = query.split(/\s+/);
  for (const word of queryWords) {
    if (word.length < 3) continue;
    
    // Exact skill match
    if (skills.some(skill => skill.includes(word) || word.includes(skill))) {
      score += 10;
      const matchedSkill = candidate.skills.find(s => s.toLowerCase().includes(word) || word.includes(s.toLowerCase()));
      if (matchedSkill && !reasons.some(r => r.includes(matchedSkill))) {
        reasons.push(`Has ${matchedSkill} skill`);
      }
    }
    
    // Resume keyword match
    if (resume.includes(word)) {
      score += 2;
    }
  }

  // Salary match
  if (filters.maxSalary && candidate.expectedSalary <= filters.maxSalary) {
    score += 5;
    reasons.push(`Salary $${candidate.expectedSalary.toLocaleString()} within budget`);
  }

  // Experience match
  if (filters.minYearsOfExperience && candidate.yearsOfExperience >= filters.minYearsOfExperience) {
    score += 5;
    reasons.push(`${candidate.yearsOfExperience} years of experience`);
  }

  // Country match
  if (filters.country && candidate.country.toLowerCase() === filters.country.toLowerCase()) {
    score += 8;
    reasons.push(`Located in ${candidate.country}`);
  }

  // Specific skill filters
  if (filters.skills && filters.skills.length > 0) {
    const matchedSkills = filters.skills.filter(filterSkill =>
      skills.some(candidateSkill => candidateSkill.includes(filterSkill.toLowerCase()))
    );
    if (matchedSkills.length > 0) {
      score += matchedSkills.length * 10;
      matchedSkills.forEach(skill => {
        if (!reasons.some(r => r.includes(skill))) {
          reasons.push(`Has ${skill} skill`);
        }
      });
    }
  }

  return { score, reasons };
}

export function searchCandidates(filters: SearchFilters): CandidateSearchResult[] {
  let query = "SELECT * FROM candidates WHERE 1=1";
  const params: any[] = [];

  // Apply structured filters
  if (filters.minSalary !== undefined) {
    query += " AND expected_salary >= ?";
    params.push(filters.minSalary);
  }

  if (filters.maxSalary !== undefined) {
    query += " AND expected_salary <= ?";
    params.push(filters.maxSalary);
  }

  if (filters.minYearsOfExperience !== undefined) {
    query += " AND years_of_experience >= ?";
    params.push(filters.minYearsOfExperience);
  }

  if (filters.maxYearsOfExperience !== undefined) {
    query += " AND years_of_experience <= ?";
    params.push(filters.maxYearsOfExperience);
  }

  if (filters.country) {
    query += " AND LOWER(country) = LOWER(?)";
    params.push(filters.country);
  }

  const stmt = db.prepare(query);
  const results = stmt.all(...params) as DBCandidate[];

  // Convert to Candidate type
  const candidates: Candidate[] = results.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    country: row.country,
    yearsOfExperience: row.years_of_experience,
    expectedSalary: row.expected_salary,
    skills: JSON.parse(row.skills),
    resume: row.resume,
  }));

  // Calculate relevance scores
  const scoredCandidates: CandidateSearchResult[] = candidates.map((candidate) => {
    const { score, reasons } = calculateRelevanceScore(candidate, filters);
    return {
      ...candidate,
      relevanceScore: score,
      matchReason: reasons.length > 0 ? reasons.join(", ") : "Matches search criteria",
    };
  });

  // Sort by relevance score and return top 10
  return scoredCandidates
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 10);
}

