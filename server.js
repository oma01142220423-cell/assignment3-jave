// server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const USERS_FILE = path.join(__dirname, 'users.json');

function readUsers() {
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (err) { reject(err); }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, http://${req.headers.host});
  const pathParts = url.pathname.split('/').filter(Boolean); // ['user'] or ['user','1']

  // CORS & basic headers (so Postman/browser can call)
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  try {
    // POST /user  -> add new user
    if (req.method === 'POST' && pathParts[0] === 'user' && pathParts.length === 1) {
      const body = await parseBody(req);
      const users = readUsers();

      // basic validation
      if (!body.name || !body.email) {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: 'Name and email required.' }));
      }

      // ensure email unique
      if (users.some(u => u.email === body.email)) {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: 'Email already exists.' }));
      }

      const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
      const newUser = { id: newId, name: body.name, age: body.age ?? null, email: body.email };
      users.push(newUser);
      writeUsers(users);

      res.writeHead(201);
      return res.end(JSON.stringify({ message: 'User added successfully.', user: newUser }));
    }

    // PATCH /user/:id -> update name/age/email
    if (req.method === 'PATCH' && pathParts[0] === 'user' && pathParts[1]) {
      const id = Number(pathParts[1]);
      const body = await parseBody(req);
      const users = readUsers();
      const idx = users.findIndex(u => u.id === id);

      if (idx === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: 'User ID not found.' }));
      }

      // If updating email, ensure new email not used by others
      if (body.email && users.some(u => u.email === body.email && u.id !== id)) {
        res.writeHead(400);
        return res.end(JSON.stringify({ message: 'Email already exists.' }));
      }

      users[idx] = { ...users[idx], ...body, id }; // merge
      writeUsers(users);
      res.writeHead(200);
      return res.end(JSON.stringify({ message: 'User updated successfully.', user: users[idx] }));
    }

    // DELETE /user/:id -> delete
    if (req.method === 'DELETE' && pathParts[0] === 'user' && pathParts[1]) {
      const id = Number(pathParts[1]);
      const users = readUsers();
      const idx = users.findIndex(u => u.id === id);
      if (idx === -1) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: 'User ID not found.' }));
      }
      users.splice(idx, 1);
      writeUsers(users);
      res.writeHead(200);
      return res.end(JSON.stringify({ message: 'User deleted successfully.' }));
    }

    // GET /user -> all users
    if (req.method === 'GET' && pathParts[0] === 'user' && pathParts.length === 1) {
      const users = readUsers();
      res.writeHead(200);
      return res.end(JSON.stringify(users));
    }

    // GET /user/:id -> single user
    if (req.method === 'GET' && pathParts[0] === 'user' && pathParts[1]) {
      const id = Number(pathParts[1]);
      const users = readUsers();
      const user = users.find(u => u.id === id);
      if (!user) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: 'User not found.' }));
      }
      res.writeHead(200);
      return res.end(JSON.stringify(user));
    }

    // Unknown route
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Not found.' }));
  } catch (err) {
    console.error(err);
    res.writeHead(500);
    res.end(JSON.stringify({ message: 'Server error', error: err.message }));
  }
});

const PORT = 3000;
server.listen(PORT, () => console.log(Server running on http://localhost:${PORT}));