/**
 * Simple in-memory LRU cache for search results
 * 
 * For production, consider:
 * - Redis for distributed caching
 * - Vercel KV for edge caching
 * - Next.js unstable_cache for automatic caching
 */

import type { CandidateSearchResult, SearchFilters } from "@/types/candidate";

interface CacheEntry {
  results: CandidateSearchResult[];
  timestamp: number;
}

class SearchCache {
  private cache: Map<string, CacheEntry>;
  private maxSize: number;
  private ttl: number; // Time to live in milliseconds

  constructor(maxSize: number = 500, ttlMinutes: number = 5) {
    this.cache = new Map();
    this.maxSize = maxSize;
    this.ttl = ttlMinutes * 60 * 1000;
  }

  /**
   * Generate cache key from search filters
   */
  private generateKey(filters: SearchFilters): string {
    // Sort keys for consistent cache keys
    const sorted = Object.keys(filters)
      .sort()
      .reduce((acc, key) => {
        acc[key] = filters[key as keyof SearchFilters];
        return acc;
      }, {} as any);
    
    return JSON.stringify(sorted);
  }

  /**
   * Get cached results if available and not expired
   */
  get(filters: SearchFilters): CandidateSearchResult[] | null {
    const key = this.generateKey(filters);
    const entry = this.cache.get(key);

    if (!entry) {
      return null;
    }

    // Check if expired
    const now = Date.now();
    if (now - entry.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    // Move to end (LRU)
    this.cache.delete(key);
    this.cache.set(key, entry);

    return entry.results;
  }

  /**
   * Set cache entry
   */
  set(filters: SearchFilters, results: CandidateSearchResult[]): void {
    const key = this.generateKey(filters);

    // Evict oldest entry if at max size
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) {
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(key, {
      results,
      timestamp: Date.now(),
    });
  }

  /**
   * Clear all cache entries
   */
  clear(): void {
    this.cache.clear();
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      ttl: this.ttl,
    };
  }

  /**
   * Remove expired entries
   */
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.cache.entries()) {
      if (now - entry.timestamp > this.ttl) {
        this.cache.delete(key);
      }
    }
  }
}

// Singleton instance
const searchCache = new SearchCache(500, 5);

// Cleanup expired entries every minute
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    searchCache.cleanup();
  }, 60 * 1000);
}

export default searchCache;

/**
 * Usage example:
 * 
 * import searchCache from './cache';
 * 
 * export function searchCandidates(filters: SearchFilters) {
 *   // Try cache first
 *   const cached = searchCache.get(filters);
 *   if (cached) {
 *     console.log('Cache hit!');
 *     return cached;
 *   }
 * 
 *   // Perform search
 *   const results = performSearch(filters);
 * 
 *   // Cache results
 *   searchCache.set(filters, results);
 * 
 *   return results;
 * }
 */

