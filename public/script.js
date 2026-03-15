document.addEventListener('DOMContentLoaded', () => {
    const syncBtn = document.getElementById('sync-btn');
    const refreshLogsBtn = document.getElementById('refresh-logs-btn');
    const logViewer = document.getElementById('log-viewer');
    const conflictsContainer = document.getElementById('conflicts-container');

    const fetchConflicts = async () => {
        const response = await fetch('/api/conflicts');
        const conflicts = await response.json();
        
        conflictsContainer.innerHTML = '';
        if (conflicts.length === 0) {
            conflictsContainer.innerText = 'No conflicts found.';
            return;
        }

        conflicts.forEach(c => {
            const div = document.createElement('div');
            div.className = 'conflict-item';
            div.innerHTML = `
                <div class="conflict-info">
                    <strong>File:</strong> ${c.file} <br>
                    <strong>Category:</strong> ${c.category} <br>
                </div>
                <div class="conflict-actions">
                    <button class="btn btn-primary" onclick="resolveConflict('${c.file}', '${c.category}', 'keep_new')">Keep New</button>
                    <button class="btn btn-secondary" onclick="resolveConflict('${c.file}', '${c.category}', 'keep_old')">Keep Target</button>
                </div>
            `;
            conflictsContainer.appendChild(div);
        });
    };

    window.resolveConflict = async (file, category, decision) => {
        const response = await fetch('/api/resolve', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ file, category, decision })
        });
        const data = await response.json();
        if (data.status === 'success') {
            alert('Conflict resolved!');
            fetchConflicts();
        }
    };

    const fetchLogs = async () => {
        const response = await fetch('/api/logs');
        logViewer.innerText = await response.text();
    };

    const triggerSync = async () => {
        syncBtn.innerText = '🔄 Syncing...';
        syncBtn.disabled = true;
        await fetch('/api/sync');
        syncBtn.innerText = '🚀 Trigger Sync';
        syncBtn.disabled = false;
        fetchLogs();
        fetchConflicts();
    };

    syncBtn.addEventListener('click', triggerSync);
    refreshLogsBtn.addEventListener('click', fetchLogs);

    // Initial load
    fetchLogs();
    fetchConflicts();
});
