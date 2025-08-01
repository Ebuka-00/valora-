import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

// Sample job data (you can replace with DB data later)
const jobs = [
  {
    title: 'Frontend Developer',
    company: 'Techify Inc.',
    location: 'Remote',
    description: 'Build responsive web interfaces using React.js.',
  },
  {
    title: 'Backend Developer',
    company: 'NodeCorp',
    location: 'Lagos, Nigeria',
    description: 'Design and maintain backend services using Node.js.',
  },
  {
    title: 'UI/UX Designer',
    company: 'Creative Studio',
    location: 'Remote',
    description: 'Create beautiful user interfaces and experiences.',
  }
];

// === GET /jobs ===
router.get('/', (req, res) => {
  const user = req.session?.user;

  if (!user) {
    return res.redirect('/auth/login');
  }

  let jobListHTML = jobs.map(job => `
    <li>
      <h4>${job.title} @ ${job.company}</h4>
      <p><strong>Location:</strong> ${job.location}</p>
      <p>${job.description}</p>
      <button>Apply Now</button>
    </li>
  `).join('');

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Welcome, ${user.firstname}</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="dashboard-header">
        <h2>Welcome, ${user.firstname}!</h2>
        <div class="profile-area" onclick="toggleProfile()">
          <img class="profile-photo" src="/uploads/${user.photo}" alt="Profile" />
        </div>
      </div>

      <div id="profileDropdown" class="profile-dropdown hidden">
        <p><strong>Name:</strong> ${user.firstname} ${user.lastname}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <a href="/auth/logout">Logout</a>
      </div>

      <div class="jobs-section">
        <h3>Available Jobs</h3>
        <ul class="job-list">
          ${jobListHTML}
        </ul>
      </div>

      <script>
        function toggleProfile() {
          const dropdown = document.getElementById('profileDropdown');
          dropdown.classList.toggle('hidden');
        }
      </script>
    </body>
    </html>
  `;

  res.send(html);
});

export default router;