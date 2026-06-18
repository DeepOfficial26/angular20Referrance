const jsonServer = require('json-server');
const fs = require('fs');
const path = require('path');
const customMiddleware = require('./middleware');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();
const db = JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf-8'));

server.use(middlewares);
server.use(jsonServer.bodyParser);
server.use(customMiddleware);

// Simulated JWT auth
server.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = db.users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const { password: _, ...safeUser } = user;
  res.json({
    user: safeUser,
    tokens: {
      accessToken: `mock-access-${user.id}-${Date.now()}`,
      refreshToken: `mock-refresh-${user.id}`,
      expiresIn: 3600,
    },
  });
});

server.post('/auth/refresh', (req, res) => {
  res.json({
    accessToken: `mock-access-refreshed-${Date.now()}`,
    refreshToken: req.body.refreshToken,
    expiresIn: 3600,
  });
});

server.use((req, res, next) => {
  if (req.path.startsWith('/auth')) return next();
  const auth = req.headers.authorization;
  if (!auth && req.method !== 'GET') {
    // Allow read without auth in dev
  }
  next();
});

server.use(router);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`EWMP Mock API running at http://localhost:${PORT}`);
  console.log('Login: admin / password123');
});
