# GEMINI.md - Project Mandates: Photo Sync GUI

This document defines the foundational mandates and engineering standards for the `photo-sync-gui` project. These instructions take precedence over general defaults.

## 1. Project Overview
A lightweight, web-based interface for uploading photos and videos to a local directory and synchronizing them with a remote Git repository using automated shell scripts and Git hooks.

## 2. Technical Stack
- **Backend:** Node.js with Express.
- **File Handling:** Multer for multipart/form-data.
- **Frontend:** Vanilla JavaScript, CSS3, and HTML5 (No frameworks like React/Vue unless explicitly requested).
- **Automation:** Bash scripts (`sync.sh`) and Git Hooks (`.git/hooks/post-commit`).

## 3. Core Mandates

### 3.1 Security & File Integrity
- **Upload Sanitization:** (CRITICAL) All uploaded files MUST be sanitized. Do not trust `file.originalname`.
- **Storage Location:** Files MUST be stored in a dedicated `uploads/` or `data/` directory, never the project root.
- **Resource Limits:** Implement file size limits (default 100MB) and restricted mime-types (images and videos only) in the Multer configuration.
- **Command Execution:** Ensure `exec` calls remain isolated from user-supplied strings to prevent shell injection.

### 3.2 Architectural Patterns
- **Sync Workflow:** The synchronization process is two-staged:
    1. `POST /upload`: Physical file transfer to the server.
    2. `POST /sync`: Execution of `sync.sh`, which triggers a commit, followed by the `post-commit` hook for tagging, branching, and pushing.
- **State Management:** Keep the frontend stateless regarding the backend's git status; rely on API responses for UI updates.

### 3.3 Engineering Standards
- **Simplicity:** Prioritize "Vanilla" implementations over adding new dependencies.
- **Error Handling:** Every API endpoint must have a try/catch block and return meaningful JSON error messages to the frontend.
- **Git LFS:** Always assume large files (images/videos) are handled via Git LFS. Ensure `.gitattributes` is respected.

## 4. Development Workflow
- **Linting:** Use standard ESLint rules for Node.js if a linter is added.
- **Testing:** New features should include basic integration tests for the Express routes.
- **Documentation:** Any changes to the sync logic or git hooks MUST be documented in this file or a dedicated `DOCS.md`.

## 5. Future Roadmap & Constraints
- Do not move away from the Git-based sync model.
- Maintain the "Single Page" nature of the GUI.
