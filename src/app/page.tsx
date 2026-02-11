"use client";

import { useState } from "react";
import type { CandidateSearchResult, SearchFilters } from "@/types/candidate";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CandidateSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});

  const handleSearch = async () => {
    setLoading(true);
    try {
      const searchPayload: SearchFilters = {
        ...filters,
        query: query || undefined,
      };

      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(searchPayload),
      });

      const data = await response.json();
      if (data.success) {
        setResults(data.results);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center">
          <h1 className="mb-3 text-5xl font-bold text-slate-900">🔍 Candidate Search</h1>
          <p className="text-lg text-slate-600">Find the perfect software engineering candidates</p>
        </header>

        {/* Search Section */}
        <div className="mb-8 rounded-2xl bg-white p-8 shadow-xl">
          <div className="mb-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Natural Language Search
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder='Try: "Senior React engineer in Canada under 130k" or "Rust developer with 5+ years"'
                className="flex-1 rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-transparent focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                disabled={loading}
                className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-slate-400"
              >
                {loading ? "Searching..." : "Search"}
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          <details className="mt-6">
            <summary className="cursor-pointer text-sm font-semibold text-slate-700 hover:text-slate-900">
              Advanced Filters
            </summary>
            <div className="mt-4 grid grid-cols-1 gap-4 border-t pt-4 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Min Salary ($)
                </label>
                <input
                  type="number"
                  value={filters.minSalary || ""}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minSalary: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g., 80000"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Max Salary ($)
                </label>
                <input
                  type="number"
                  value={filters.maxSalary || ""}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxSalary: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g., 150000"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Min Years Experience
                </label>
                <input
                  type="number"
                  value={filters.minYearsOfExperience || ""}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minYearsOfExperience: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g., 5"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Country</label>
                <input
                  type="text"
                  value={filters.country || ""}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      country: e.target.value || undefined,
                    })
                  }
                  placeholder="e.g., Canada"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </details>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div>
            <h2 className="mb-6 text-2xl font-bold text-slate-900">
              Top {results.length} Candidates
            </h2>
            <div className="grid gap-6">
              {results.map((candidate) => (
                <div
                  key={candidate.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-lg transition-shadow hover:shadow-xl"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{candidate.name}</h3>
                      <p className="text-slate-600">{candidate.email}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        ${candidate.expectedSalary.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-500">Expected Salary</div>
                    </div>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm font-medium text-slate-600">Location:</span>
                      <span className="ml-2 text-slate-900">{candidate.country}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-slate-600">Experience:</span>
                      <span className="ml-2 text-slate-900">
                        {candidate.yearsOfExperience} years
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="mb-2 text-sm font-medium text-slate-600">Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-green-600">✓</span>
                      <div>
                        <div className="mb-1 text-sm font-semibold text-green-900">
                          Match Reason:
                        </div>
                        <div className="text-sm text-green-800">{candidate.matchReason}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && results.length === 0 && query && (
          <div className="rounded-xl bg-white py-12 text-center shadow">
            <p className="text-lg text-slate-600">
              No candidates found. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
