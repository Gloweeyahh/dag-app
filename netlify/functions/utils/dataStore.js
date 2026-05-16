/**
 * File-based data store for Netlify Functions
 * Uses /tmp for Netlify (persistent within execution), local data/ for dev
 */

const fs = require('fs');
const path = require('path');

// Use /tmp on Netlify (writable), use local data/ for development
const isNetlify = process.env.NETLIFY === 'true';
const dataDir = isNetlify 
  ? '/tmp/dag-data'
  : path.join(__dirname, '..', 'data');
const usersFile = path.join(dataDir, 'users.json');
const JWT_SECRET = process.env.JWT_SECRET || 'dag-app-secret-key-change-in-production';

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const loadUsers = () => {
  try {
    if (!fs.existsSync(usersFile)) {
      fs.writeFileSync(usersFile, JSON.stringify([]));
    }
    const raw = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Failed to load users:', err);
    return [];
  }
};

const saveUsers = (users) => {
  try {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
  } catch (err) {
    console.error('Failed to save users:', err);
    throw err;
  }
};

const getUsers = () => loadUsers();

const addUser = (user) => {
  const users = loadUsers();
  users.push(user);
  saveUsers(users);
  return user;
};

module.exports = {
  getUsers,
  addUser,
  saveUsers,
  JWT_SECRET
};
