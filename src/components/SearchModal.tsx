"use client";

import { useState, useEffect } from "react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (query: string, filters: any) => void;
}

export default function SearchModal({ isOpen, onClose, onSearch }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    minSalary: undefined as number | undefined,
    maxSalary: undefined as number | undefined,
    minYearsOfExperience: undefined as number | undefined,
    country: undefined as string | undefined,
  });

  // Debounce timer for live search
  useEffect(() => {
    if (!query.trim()) return;

    const debounceTimer = setTimeout(() => {
      // Trigger search as user types
      onSearch(query, filters);
    }, 300); // Wait 300ms after user stops typing

    return () => clearTimeout(debounceTimer);
  }, [query, filters, onSearch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleSearch = () => {
    onSearch(query, filters);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/5"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#1a1a1a] rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800">
        {/* Search Input */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search candidates..."
              className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 outline-none text-base"
              autoFocus
            />
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* AI Search Instructions */}
          <div className="px-4 pt-4 text-sm text-gray-600 dark:text-gray-400">
            <p>Use natural language to search for candidates. Try:</p>
            <ul className="mt-2 space-y-1 ml-4 list-disc">
              <li>"Senior developers in Canada"</li>
              <li>"Python experts with 5+ years"</li>
              <li>"React developers under $120k"</li>
            </ul>
          </div>

          {/* Min Salary */}
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Minimum Salary
              </label>
              <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                {filters.minSalary ? `$${filters.minSalary.toLocaleString()}` : '$0'}
              </span>
            </div>

            {/* Slider */}
            <input
              type="range"
              min="0"
              max="300000"
              step="5000"
              value={filters.minSalary || 0}
              onChange={(e) => setFilters({ ...filters, minSalary: Number(e.target.value) || undefined })}
              className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />

            {/* Quick Presets */}
            <div className="flex gap-2 mt-3 flex-wrap">
              {[50000, 80000, 100000, 120000, 150000, 200000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setFilters({ ...filters, minSalary: preset })}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    filters.minSalary === preset
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  ${(preset / 1000)}k
                </button>
              ))}
              <button
                type="button"
                onClick={() => setFilters({ ...filters, minSalary: undefined })}
                className="px-3 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#141414] rounded-b-xl flex items-center justify-between">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Press <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 font-mono">⌘K</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 font-mono">ESC</kbd> to close
          </div>
          <button
            onClick={handleSearch}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
}

