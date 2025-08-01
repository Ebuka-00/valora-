import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

const users = []; // Temporary in-memory user store

// Multer setup for photo uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

// === GET /auth/login ===
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/login.html'));
});

// === GET /auth/signup ===
router.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/signup.html'));
});

// === POST /auth/signup ===
router.post('/signup', upload.single('photo'), (req, res) => {
  const { firstname, lastname, email, password } = req.body;
  const photo = req.file ? req.file.filename : '';

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.send('User already exists. <a href="/auth/login">Login</a>');
  }

  const newUser = { firstname, lastname, email, password, photo };
  users.push(newUser);
  req.session.user = newUser;

  res.redirect('/jobs');
});

// === POST /auth/login ===
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user || user.password !== password) {
    return res.send(`
      <div style="text-align: center; margin-top: 100px;">
        <h3 style="color: red;">Invalid email or password.</h3>
        <a href="/auth/login">Try again</a>
      </div>
    `);
  }

  req.session.user = user;
  res.redirect('/jobs');
});

// === GET /auth/logout ===
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.send('Error logging out.');
    }
    res.redirect('/');
  });
});

export default router;
