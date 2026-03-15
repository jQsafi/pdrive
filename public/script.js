document.addEventListener('DOMContentLoaded', () => {
    const syncBtn = document.getElementById('sync-btn');
    const refreshLogsBtn = document.getElementById('refresh-logs-btn');
    const logViewer = document.getElementById('log-viewer');
    const filesUl = document.getElementById('files-ul');

    const fetchLogs = async () => {
        try {
            const response = await fetch('/api/logs');
            const data = await response.text();
            logViewer.innerText = data;
        } catch (error) {
            logViewer.innerText = 'Error fetching logs: ' + error.message;
        }
    };

    const fetchFiles = async () => {
        try {
            const response = await fetch('/api/files');
            const data = await response.json();
            filesUl.innerHTML = '';
            data.forEach(file => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="/${file}" target="_blank">${file}</a>`;
                filesUl.appendChild(li);
            });
        } catch (error) {
            filesUl.innerText = 'Error fetching files: ' + error.message;
        }
    };

    const triggerSync = async () => {
        syncBtn.innerText = '🔄 Syncing...';
        syncBtn.disabled = true;
        try {
            const response = await fetch('/api/sync');
            const data = await response.json();
            alert(data.message);
            fetchLogs();
            fetchFiles();
        } catch (error) {
            alert('Error triggering sync: ' + error.message);
        } finally {
            syncBtn.innerText = '🚀 Trigger Sync';
            syncBtn.disabled = false;
        }
    };

    syncBtn.addEventListener('click', triggerSync);
    refreshLogsBtn.addEventListener('click', fetchLogs);

    // Initial load
    fetchLogs();
    fetchFiles();
});
