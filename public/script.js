const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileList = document.getElementById('file-list');
const syncButton = document.getElementById('sync-button');
const statusDiv = document.getElementById('status');

let filesToUpload = [];

// --- Event Listeners ---
dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});
dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});
fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});
syncButton.addEventListener('click', syncFiles);

// --- File Handling ---
function handleFiles(files) {
    for (const file of files) {
        filesToUpload.push(file);
        const fileItem = document.createElement('div');
        fileItem.textContent = file.name;
        fileList.appendChild(fileItem);
    }
}

// --- API Calls ---
async function uploadFiles() {
    if (filesToUpload.length === 0) {
        return;
    }

    const formData = new FormData();
    for (const file of filesToUpload) {
        formData.append('files', file);
    }

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });
        if (!response.ok) {
            throw new Error('Upload failed');
        }
        statusDiv.textContent = 'Files uploaded successfully.';
        filesToUpload = [];
        fileList.innerHTML = '';
    } catch (error) {
        statusDiv.textContent = `Error uploading files: ${error.message}`;
        throw error; // Re-throw to stop the sync process
    }
}

async function syncFiles() {
    syncButton.disabled = true;
    statusDiv.textContent = 'Starting sync...';

    try {
        // First, upload any new files
        await uploadFiles();

        // Then, trigger the sync process
        statusDiv.textContent = 'Uploading complete. Now syncing repository...';
        const response = await fetch('/sync', {
            method: 'POST'
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Sync failed');
        }

        statusDiv.innerHTML = `Sync successful! <br><pre>${result.message}</pre>`;
    } catch (error) {
        statusDiv.textContent = `Sync process failed: ${error.message}`;
    } finally {
        syncButton.disabled = false;
    }
}
