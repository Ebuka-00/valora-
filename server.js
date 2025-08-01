import express from 'express';
import session from 'express-session';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import authRoutes from './routes/auth.js';
import jobRoutes from './routes/jobs.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// === Create uploads folder if not exist ===
const uploadsDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// === Middleware ===
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// === Session Setup ===
app.use(session({
  secret: 'valoura-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Change to true in production with HTTPS
}));

// === Static Files ===
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// === Routes ===
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/home.html'));
});

app.use('/auth', authRoutes);
app.use('/jobs', jobRoutes);

// === 404 Handler ===
app.use((req, res) => {
  res.status(404).send('<h2>404 - Page Not Found</h2><a href="/">Go Home</a>');
});

// === Start Server ===
app.listen(PORT, () => {
  console.log(`🚀 Valoura server running at http://localhost:${PORT}`);
});
