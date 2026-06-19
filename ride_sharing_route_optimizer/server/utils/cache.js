/**
 * In-memory route result cache with TTL.
 * Reduces repeated Dijkstra computations for identical queries.
 */

class RouteCache {
  constructor(ttlMs = 300000) {
    this.cache = new Map();
    this.ttlMs = ttlMs;
  }

  _key(pickup, destination, priority) {
    return `${pickup}:${destination}:${priority}`;
  }

  get(pickup, destination, priority) {
    const key = this._key(pickup, destination, priority);
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > this.ttlMs) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  set(pickup, destination, priority, data) {
    const key = this._key(pickup, destination, priority);
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  clear() {
    this.cache.clear();
  }

  get size() {
    return this.cache.size;
  }
}

module.exports = new RouteCache(Number(process.env.CACHE_TTL_MS) || 300000);
