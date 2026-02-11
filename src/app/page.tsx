"use client";

import { useState, useEffect } from "react";
import type { CandidateSearchResult, SearchFilters } from "@/types/candidate";
import ThemeToggle from "@/components/ThemeToggle";
import SearchModal from "@/components/SearchModal";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CandidateSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [expandedCandidateId, setExpandedCandidateId] = useState<number | null>(null);

  // Keyboard shortcut for search modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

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
    <div className="min-h-screen bg-white dark:bg-[#0a0a0a]">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 bg-white dark:bg-[#0a0a0a]">
        <div className="p-4">
          <div className="flex h-14 items-center justify-between gap-4">
            <h1 className="text-xl font-light text-gray-900 dark:text-white tracking-wide whitespace-nowrap">
              Candidate Search
            </h1>

            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="flex-1 max-w-2xl h-9 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#141414] px-3 text-left text-sm text-gray-400 dark:text-gray-500 hover:border-gray-400 dark:hover:border-gray-600 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Search candidates...</span>
              </div>
              <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-xs font-mono text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-700">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="px-4 pb-4">

        {/* Search Modal */}
        <SearchModal
          isOpen={isSearchModalOpen}
          onClose={() => setIsSearchModalOpen(false)}
          onSearch={async (searchQuery, searchFilters) => {
            setQuery(searchQuery);
            setFilters(searchFilters);

            // Perform search with new query and filters
            if (!searchQuery.trim()) return;

            setLoading(true);
            try {
              const searchPayload: SearchFilters = {
                ...searchFilters,
                query: searchQuery || undefined,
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
              console.error("Search error:", error);
              setResults([]);
            } finally {
              setLoading(false);
            }
          }}
        />

        {/* Results */}
        {results.length > 0 && (
          <div>
            {results.map((candidate, index) => (
              <div
                key={candidate.id}
                className="border-b border-gray-200 dark:border-gray-800"
              >
                <div className="py-3 hover:bg-gray-50 dark:hover:bg-[#141414] transition-colors">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <button
                          onClick={() => setExpandedCandidateId(
                            expandedCandidateId === candidate.id ? null : candidate.id
                          )}
                          className="text-sm font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                        >
                          {candidate.name}
                          <svg
                            className={`w-4 h-4 transition-transform ${
                              expandedCandidateId === candidate.id ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {candidate.country} · {candidate.yearsOfExperience}y
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {candidate.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-gray-600 dark:text-gray-400"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">
                        ${(candidate.expectedSalary / 1000).toFixed(0)}k
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expandable Resume Section */}
                {expandedCandidateId === candidate.id && (
                  <div className="px-4 py-4 bg-gray-50 dark:bg-[#0f0f0f] border-t border-gray-200 dark:border-gray-800">
                    <div className="mb-3">
                      <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Contact</h4>
                      <a
                        href={`mailto:${candidate.email}`}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        {candidate.email}
                      </a>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Resume</h4>
                      <div className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                        {candidate.resume}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && results.length === 0 && query && (
          <div className="py-12 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No results found
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
