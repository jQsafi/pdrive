const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

const app = express();
const port = 3000;

// Set up storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Serve static files from the public directory
app.use(express.static('public'));

// --- Control Center Endpoints ---

// 1. Run Sync Script
app.get('/api/sync', (req, res) => {
  console.log('🔄 Triggering sync.sh...');
  exec('./sync.sh > sync.log 2>&1', (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return res.status(500).json({ status: 'error', message: error.message });
    }
    res.json({ status: 'success', message: 'Sync process completed.' });
  });
});

// 2. Read Sync Logs
app.get('/api/logs', (req, res) => {
  const logPath = path.join(__dirname, 'sync.log');
  if (fs.existsSync(logPath)) {
    const logs = fs.readFileSync(logPath, 'utf8');
    res.send(logs);
  } else {
    res.send('No logs available yet.');
  }
});

// 3. List Public Files
app.get('/api/files', (req, res) => {
  const publicPath = path.join(__dirname, 'public');
  fs.readdir(publicPath, (err, files) => {
    if (err) return res.status(500).send(err);
    res.json(files.filter(f => !['index.html', 'script.js', 'style.css'].includes(f)));
  });
});

app.post('/upload', upload.single('photo'), (req, res) => {
  res.send('Photo uploaded and sync process triggered.');
});

app.listen(port, () => {
  console.log(`🚀 Termux Control Center running at http://localhost:${port}`);
});
