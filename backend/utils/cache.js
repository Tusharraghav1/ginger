/**
 * High-performance In-Memory Cache with TTL & automatic Tag Invalidation
 * Ensures API response times are sub-5ms while maintaining data consistency.
 */

class FastCache {
  constructor() {
    this.store = new Map();
    this.tagMap = new Map(); // tag -> Set of keys
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiry) {
      this.delete(key);
      return null;
    }
    return entry.value;
  }

  set(key, value, ttlSeconds = 120, tags = []) {
    const expiry = Date.now() + ttlSeconds * 1000;
    this.store.set(key, { value, expiry, tags });

    tags.forEach(tag => {
      if (!this.tagMap.has(tag)) {
        this.tagMap.set(tag, new Set());
      }
      this.tagMap.get(tag).add(key);
    });
  }

  delete(key) {
    const entry = this.store.get(key);
    if (entry && entry.tags) {
      entry.tags.forEach(tag => {
        const set = this.tagMap.get(tag);
        if (set) {
          set.delete(key);
          if (set.size === 0) this.tagMap.delete(tag);
        }
      });
    }
    this.store.delete(key);
  }

  invalidateTags(...tags) {
    tags.forEach(tag => {
      const keys = this.tagMap.get(tag);
      if (keys) {
        keys.forEach(k => this.store.delete(k));
        this.tagMap.delete(tag);
      }
    });
  }

  clear() {
    this.store.clear();
    this.tagMap.clear();
  }
}

const fastCache = new FastCache();

/**
 * Express middleware for fast caching of GET requests
 */
const cacheMiddleware = (tag, ttlSeconds = 120) => {
  return (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') return next();

    const cacheKey = `${tag}:${req.originalUrl || req.url}`;
    const cachedData = fastCache.get(cacheKey);

    if (cachedData) {
      res.setHeader('X-Cache', 'HIT');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      return res.json(cachedData);
    }

    res.setHeader('X-Cache', 'MISS');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        fastCache.set(cacheKey, body, ttlSeconds, [tag]);
      }
      return originalJson(body);
    };

    next();
  };
};

module.exports = {
  fastCache,
  cacheMiddleware
};
