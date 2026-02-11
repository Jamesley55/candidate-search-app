export interface Candidate {
  id: number;
  name: string;
  email: string;
  country: string;
  yearsOfExperience: number;
  expectedSalary: number;
  skills: string[];
  resume: string;
}

export interface SearchFilters {
  minSalary?: number;
  maxSalary?: number;
  minYearsOfExperience?: number;
  maxYearsOfExperience?: number;
  skills?: string[];
  country?: string;
  query?: string;
}

export interface CandidateSearchResult extends Candidate {
  matchReason: string;
  relevanceScore: number;
}

