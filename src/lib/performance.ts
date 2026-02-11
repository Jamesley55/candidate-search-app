/**
 * Performance monitoring utilities
 * 
 * Helps identify bottlenecks and track optimization improvements
 */

interface PerformanceMetric {
  name: string;
  duration: number;
  timestamp: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetric[] = [];
  private maxMetrics: number = 1000;

  /**
   * Measure execution time of a function
   */
  measure<T>(name: string, fn: () => T): T {
    const start = performance.now();
    try {
      const result = fn();
      const duration = performance.now() - start;
      
      this.recordMetric(name, duration);
      
      if (duration > 100) {
        console.warn(`[PERF WARNING] ${name} took ${duration.toFixed(2)}ms`);
      } else if (process.env.NODE_ENV === 'development') {
        console.log(`[PERF] ${name}: ${duration.toFixed(2)}ms`);
      }
      
      return result;
    } catch (error) {
      const duration = performance.now() - start;
      this.recordMetric(name, duration);
      throw error;
    }
  }

  /**
   * Measure async function execution time
   */
  async measureAsync<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const start = performance.now();
    try {
      const result = await fn();
      const duration = performance.now() - start;
      
      this.recordMetric(name, duration);
      
      if (duration > 100) {
        console.warn(`[PERF WARNING] ${name} took ${duration.toFixed(2)}ms`);
      } else if (process.env.NODE_ENV === 'development') {
        console.log(`[PERF] ${name}: ${duration.toFixed(2)}ms`);
      }
      
      return result;
    } catch (error) {
      const duration = performance.now() - start;
      this.recordMetric(name, duration);
      throw error;
    }
  }

  /**
   * Record a metric
   */
  private recordMetric(name: string, duration: number): void {
    this.metrics.push({
      name,
      duration,
      timestamp: Date.now(),
    });

    // Keep only recent metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics.shift();
    }
  }

  /**
   * Get statistics for a specific operation
   */
  getStats(name: string) {
    const filtered = this.metrics.filter(m => m.name === name);
    
    if (filtered.length === 0) {
      return null;
    }

    const durations = filtered.map(m => m.duration);
    const sum = durations.reduce((a, b) => a + b, 0);
    const avg = sum / durations.length;
    const min = Math.min(...durations);
    const max = Math.max(...durations);
    
    // Calculate percentiles
    const sorted = [...durations].sort((a, b) => a - b);
    const p50 = sorted[Math.floor(sorted.length * 0.5)];
    const p95 = sorted[Math.floor(sorted.length * 0.95)];
    const p99 = sorted[Math.floor(sorted.length * 0.99)];

    return {
      name,
      count: filtered.length,
      avg: parseFloat(avg.toFixed(2)),
      min: parseFloat(min.toFixed(2)),
      max: parseFloat(max.toFixed(2)),
      p50: parseFloat(p50.toFixed(2)),
      p95: parseFloat(p95.toFixed(2)),
      p99: parseFloat(p99.toFixed(2)),
    };
  }

  /**
   * Get all statistics
   */
  getAllStats() {
    const names = [...new Set(this.metrics.map(m => m.name))];
    return names.map(name => this.getStats(name)).filter(Boolean);
  }

  /**
   * Clear all metrics
   */
  clear(): void {
    this.metrics = [];
  }

  /**
   * Print performance report
   */
  printReport(): void {
    const stats = this.getAllStats();
    
    if (stats.length === 0) {
      console.log("No performance metrics recorded");
      return;
    }

    console.log("\n📊 Performance Report");
    console.log("=".repeat(80));
    console.log(
      "Operation".padEnd(30) +
      "Count".padEnd(8) +
      "Avg".padEnd(10) +
      "Min".padEnd(10) +
      "Max".padEnd(10) +
      "P95".padEnd(10)
    );
    console.log("-".repeat(80));

    stats.forEach(stat => {
      if (stat) {
        console.log(
          stat.name.padEnd(30) +
          stat.count.toString().padEnd(8) +
          `${stat.avg}ms`.padEnd(10) +
          `${stat.min}ms`.padEnd(10) +
          `${stat.max}ms`.padEnd(10) +
          `${stat.p95}ms`.padEnd(10)
        );
      }
    });
    console.log("=".repeat(80) + "\n");
  }
}

// Singleton instance
const perfMonitor = new PerformanceMonitor();

export default perfMonitor;

/**
 * Usage examples:
 * 
 * // Sync function
 * const results = perfMonitor.measure('searchCandidates', () => {
 *   return searchCandidates(filters);
 * });
 * 
 * // Async function
 * const data = await perfMonitor.measureAsync('fetchAPI', async () => {
 *   return await fetch('/api/search');
 * });
 * 
 * // Get stats
 * const stats = perfMonitor.getStats('searchCandidates');
 * console.log(`Average: ${stats.avg}ms, P95: ${stats.p95}ms`);
 * 
 * // Print report
 * perfMonitor.printReport();
 */

