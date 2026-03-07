const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const port = 3000;

// --- Static file server ---
// Serve files from the 'public' directory
app.use(express.static('public'));

// --- File Upload Handling ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './'); // Save files to the project root
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});
const upload = multer({ storage: storage });

app.post('/upload', upload.array('files'), (req, res) => {
  res.json({ message: 'Files uploaded successfully!' });
});

// --- Sync Endpoint ---
app.post('/sync', (req, res) => {
  exec('./sync.sh', (error, stdout, stderr) => {
    if (error) {
      console.error(`exec error: ${error}`);
      return res.status(500).json({ message: `Sync failed: ${stderr}` });
    }
    console.log(`stdout: ${stdout}`);
    console.error(`stderr: ${stderr}`);
    res.json({ message: `Sync successful: ${stdout}` });
  });
});

// --- Home Page ---
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
