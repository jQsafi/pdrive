const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

const app = express();
const port = 3000;
app.use(express.static('public'));
app.use(express.json());

// --- Conflict Resolution API ---

app.get('/api/conflicts', (req, res) => {
    const conflictDir = 'public/conflicts';
    if (!fs.existsSync(conflictDir)) return res.json([]);
    
    let conflicts = [];
    const categories = fs.readdirSync(conflictDir);
    categories.forEach(cat => {
        const catDir = path.join(conflictDir, cat);
        const files = fs.readdirSync(catDir).filter(f => f.endsWith('.conflict.json'));
        files.forEach(f => {
            const data = JSON.parse(fs.readFileSync(path.join(catDir, f), 'utf8'));
            conflicts.push(data);
        });
    });
    res.json(conflicts);
});

app.post('/api/resolve', (req, res) => {
    const { file, category, decision } = req.body;
    const conflictDir = `public/conflicts/${category}`;
    const targetRepo = path.join(process.env.HOME, category);
    
    if (decision === 'keep_new') {
        // Overwrite target with new file
        fs.copyFileSync(`${conflictDir}/new_${file}`, `${targetRepo}/${file}`);
        console.log(`Resolved ${file} by keeping new version in ${category}.`);
    } else if (decision === 'keep_old') {
        // Do nothing (keep old version in target)
        console.log(`Resolved ${file} by keeping old version in ${category}.`);
    }

    // Cleanup conflict files
    fs.unlinkSync(`${conflictDir}/new_${file}`);
    fs.unlinkSync(`${conflictDir}/old_${file}`);
    fs.unlinkSync(`${conflictDir}/${file}.conflict.json`);
    
    res.json({ status: 'success' });
});

// Existing Sync endpoints...
app.get('/api/sync', (req, res) => {
    exec('./sync.sh > sync.log 2>&1', (error) => {
        if (error) return res.status(500).json({ status: 'error', message: error.message });
        res.json({ status: 'success' });
    });
});

app.get('/api/logs', (req, res) => {
    const logPath = 'sync.log';
    res.send(fs.existsSync(logPath) ? fs.readFileSync(logPath, 'utf8') : 'No logs.');
});

app.listen(port, () => console.log(`🚀 Control Center listening on port ${port}`));
