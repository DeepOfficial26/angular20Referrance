/**
 * mock-api/middleware.js — JSON Server Custom Middleware
 *
 * Purpose:
 * Adds pagination, search, CORS headers, and request logging to mock API.
 *
 * Enterprise use case:
 * Simulates real backend pagination contract before API is ready.
 */
module.exports = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    return res.sendStatus(200);
  }

  res.header('Access-Control-Allow-Origin', '*');
  console.log(`[Mock API] ${req.method} ${req.path}`);

  if (req.method === 'GET' && req.query._page) {
    const page = parseInt(req.query._page, 10) || 1;
    const limit = parseInt(req.query._limit, 10) || 25;
    req.query._page = page;
    req.query._limit = limit;
  }

  next();
};
